import {
  __toESM,
  __commonJS,
  __esm,
  __exportCjs,
  __preload,
  __chunks,
  require_react,
  Subscribable,
  focusManager,
  timeoutManager,
  noop,
  functionalUpdate,
  isValidTimeout,
  timeUntilStale,
  resolveStaleTime,
  resolveQueryBoolean,
  matchQuery,
  matchMutation,
  hashQueryKeyByOptions,
  hashKey,
  partialMatchKey,
  shallowEqualObjects,
  replaceData,
  addToEnd,
  addToStart,
  skipToken,
  ensureQueryFn,
  shouldThrowError,
  addConsumeAwareSignal,
  environmentManager,
  pendingThenable,
  notifyManager,
  onlineManager,
  canFetch,
  CancelledError,
  createRetryer,
  Removable,
  Mutation,
  require_jsx_runtime,
  useQueryClient,
  QueryClientProvider,
  useMutation,
  createLucideIcon,
  Undo2,
  Upload,
  X,
  todayLocalISO,
  isISODate,
  clampDay,
  monthKey,
  endOfMonthISO,
  shiftMonthKey,
  formatDateBR,
  formatMonthBR,
  formatMonthShortBR,
  daysBetweenISO,
  invoiceCycleFor,
  invoiceCycleForMonth,
  MAX_ATTACHMENT_BYTES,
  buildBackupFile,
  analyzeImport,
  api,
  EmptyText,
  FIELDS,
  formatBRL,
  parseBRLToCents,
  centsToInput,
  cashDate,
  accountRealBalance,
  accountForecastBalanceUntil,
  accountForecastBalance,
  unattributedInvoiceRemainingUntil,
  invoiceMonthOf,
  transactionMonth,
  transactionDisplayDate,
  cardInvoiceDueDate,
  monthSummary,
  pendingTransactions,
  invoiceSummary,
  cardInvoices,
  invoiceObligations,
  cardUsedLimit,
  cardPurchaseSchedule,
  financingSchedule,
  anticipatableInstallments,
  distributeAnticipationDiscount,
  groupSummary
} from "./chunk-0x0vzz5e.js";
__chunks(import.meta.url,["aakvxsf6","7aktjscn","0x0vzz5e"],[["./app.js",2],["./chunk-7aktjscn.js",2],["./chunk-0x0vzz5e.js"]],0);

// ../../../../ts-spaces/financas-v2/node_modules/scheduler/cjs/scheduler.production.js
var exports_scheduler_production = {};
__exportCjs(exports_scheduler_production, {
  unstable_now: () => $unstable_now,
  unstable_IdlePriority: () => $unstable_IdlePriority,
  unstable_ImmediatePriority: () => $unstable_ImmediatePriority,
  unstable_LowPriority: () => $unstable_LowPriority,
  unstable_NormalPriority: () => $unstable_NormalPriority,
  unstable_Profiling: () => $unstable_Profiling,
  unstable_UserBlockingPriority: () => $unstable_UserBlockingPriority,
  unstable_cancelCallback: () => $unstable_cancelCallback,
  unstable_forceFrameRate: () => $unstable_forceFrameRate,
  unstable_getCurrentPriorityLevel: () => $unstable_getCurrentPriorityLevel,
  unstable_next: () => $unstable_next,
  unstable_requestPaint: () => $unstable_requestPaint,
  unstable_runWithPriority: () => $unstable_runWithPriority,
  unstable_scheduleCallback: () => $unstable_scheduleCallback,
  unstable_shouldYield: () => $unstable_shouldYield,
  unstable_wrapCallback: () => $unstable_wrapCallback
}, {
  unstable_now: (value) => $unstable_now = value,
  unstable_IdlePriority: (value) => $unstable_IdlePriority = value,
  unstable_ImmediatePriority: (value) => $unstable_ImmediatePriority = value,
  unstable_LowPriority: (value) => $unstable_LowPriority = value,
  unstable_NormalPriority: (value) => $unstable_NormalPriority = value,
  unstable_Profiling: (value) => $unstable_Profiling = value,
  unstable_UserBlockingPriority: (value) => $unstable_UserBlockingPriority = value,
  unstable_cancelCallback: (value) => $unstable_cancelCallback = value,
  unstable_forceFrameRate: (value) => $unstable_forceFrameRate = value,
  unstable_getCurrentPriorityLevel: (value) => $unstable_getCurrentPriorityLevel = value,
  unstable_next: (value) => $unstable_next = value,
  unstable_requestPaint: (value) => $unstable_requestPaint = value,
  unstable_runWithPriority: (value) => $unstable_runWithPriority = value,
  unstable_scheduleCallback: (value) => $unstable_scheduleCallback = value,
  unstable_shouldYield: (value) => $unstable_shouldYield = value,
  unstable_wrapCallback: (value) => $unstable_wrapCallback = value
});
function push(heap, node) {
  var index = heap.length;
  heap.push(node);
  a:
    for (;0 < index; ) {
      var parentIndex = index - 1 >>> 1, parent = heap[parentIndex];
      if (0 < compare(parent, node))
        heap[parentIndex] = node, heap[index] = parent, index = parentIndex;
      else
        break a;
    }
}
function peek(heap) {
  return heap.length === 0 ? null : heap[0];
}
function pop(heap) {
  if (heap.length === 0)
    return null;
  var first = heap[0], last = heap.pop();
  if (last !== first) {
    heap[0] = last;
    a:
      for (var index = 0, length = heap.length, halfLength = length >>> 1;index < halfLength; ) {
        var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
        if (0 > compare(left, last))
          rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
        else if (rightIndex < length && 0 > compare(right, last))
          heap[index] = right, heap[rightIndex] = last, index = rightIndex;
        else
          break a;
      }
  }
  return first;
}
function compare(a, b) {
  var diff = a.sortIndex - b.sortIndex;
  return diff !== 0 ? diff : a.id - b.id;
}
function advanceTimers(currentTime) {
  for (var timer = peek(timerQueue);timer !== null; ) {
    if (timer.callback === null)
      pop(timerQueue);
    else if (timer.startTime <= currentTime)
      pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
    else
      break;
    timer = peek(timerQueue);
  }
}
function handleTimeout(currentTime) {
  isHostTimeoutScheduled = false;
  advanceTimers(currentTime);
  if (!isHostCallbackScheduled)
    if (peek(taskQueue) !== null)
      isHostCallbackScheduled = true, isMessageLoopRunning || (isMessageLoopRunning = true, schedulePerformWorkUntilDeadline());
    else {
      var firstTimer = peek(timerQueue);
      firstTimer !== null && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
    }
}
function shouldYieldToHost() {
  return needsPaint ? true : exports_scheduler_production.unstable_now() - startTime < frameInterval ? false : true;
}
function performWorkUntilDeadline() {
  needsPaint = false;
  if (isMessageLoopRunning) {
    var currentTime = exports_scheduler_production.unstable_now();
    startTime = currentTime;
    var hasMoreWork = true;
    try {
      a: {
        isHostCallbackScheduled = false;
        isHostTimeoutScheduled && (isHostTimeoutScheduled = false, localClearTimeout(taskTimeoutID), taskTimeoutID = -1);
        isPerformingWork = true;
        var previousPriorityLevel = currentPriorityLevel;
        try {
          b: {
            advanceTimers(currentTime);
            for (currentTask = peek(taskQueue);currentTask !== null && !(currentTask.expirationTime > currentTime && shouldYieldToHost()); ) {
              var callback = currentTask.callback;
              if (typeof callback === "function") {
                currentTask.callback = null;
                currentPriorityLevel = currentTask.priorityLevel;
                var continuationCallback = callback(currentTask.expirationTime <= currentTime);
                currentTime = exports_scheduler_production.unstable_now();
                if (typeof continuationCallback === "function") {
                  currentTask.callback = continuationCallback;
                  advanceTimers(currentTime);
                  hasMoreWork = true;
                  break b;
                }
                currentTask === peek(taskQueue) && pop(taskQueue);
                advanceTimers(currentTime);
              } else
                pop(taskQueue);
              currentTask = peek(taskQueue);
            }
            if (currentTask !== null)
              hasMoreWork = true;
            else {
              var firstTimer = peek(timerQueue);
              firstTimer !== null && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
              hasMoreWork = false;
            }
          }
          break a;
        } finally {
          currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = false;
        }
        hasMoreWork = undefined;
      }
    } finally {
      hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = false;
    }
  }
}
function requestHostTimeout(callback, ms) {
  taskTimeoutID = localSetTimeout(function() {
    callback(exports_scheduler_production.unstable_now());
  }, ms);
}
var $unstable_now = undefined, localPerformance, localDate, initialTime, taskQueue, timerQueue, taskIdCounter = 1, currentTask = null, currentPriorityLevel = 3, isPerformingWork = false, isHostCallbackScheduled = false, isHostTimeoutScheduled = false, needsPaint = false, localSetTimeout, localClearTimeout, localSetImmediate, isMessageLoopRunning = false, taskTimeoutID = -1, frameInterval = 5, startTime = -1, schedulePerformWorkUntilDeadline, channel, port, $unstable_IdlePriority = 5, $unstable_ImmediatePriority = 1, $unstable_LowPriority = 4, $unstable_NormalPriority = 3, $unstable_Profiling = null, $unstable_UserBlockingPriority = 2, $unstable_cancelCallback = function(task) {
  task.callback = null;
}, $unstable_forceFrameRate = function(fps) {
  0 > fps || 125 < fps ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : frameInterval = 0 < fps ? Math.floor(1000 / fps) : 5;
}, $unstable_getCurrentPriorityLevel = function() {
  return currentPriorityLevel;
}, $unstable_next = function(eventHandler) {
  switch (currentPriorityLevel) {
    case 1:
    case 2:
    case 3:
      var priorityLevel = 3;
      break;
    default:
      priorityLevel = currentPriorityLevel;
  }
  var previousPriorityLevel = currentPriorityLevel;
  currentPriorityLevel = priorityLevel;
  try {
    return eventHandler();
  } finally {
    currentPriorityLevel = previousPriorityLevel;
  }
}, $unstable_requestPaint = function() {
  needsPaint = true;
}, $unstable_runWithPriority = function(priorityLevel, eventHandler) {
  switch (priorityLevel) {
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
      break;
    default:
      priorityLevel = 3;
  }
  var previousPriorityLevel = currentPriorityLevel;
  currentPriorityLevel = priorityLevel;
  try {
    return eventHandler();
  } finally {
    currentPriorityLevel = previousPriorityLevel;
  }
}, $unstable_scheduleCallback = function(priorityLevel, callback, options) {
  var currentTime = exports_scheduler_production.unstable_now();
  typeof options === "object" && options !== null ? (options = options.delay, options = typeof options === "number" && 0 < options ? currentTime + options : currentTime) : options = currentTime;
  switch (priorityLevel) {
    case 1:
      var timeout = -1;
      break;
    case 2:
      timeout = 250;
      break;
    case 5:
      timeout = 1073741823;
      break;
    case 4:
      timeout = 1e4;
      break;
    default:
      timeout = 5000;
  }
  timeout = options + timeout;
  priorityLevel = {
    id: taskIdCounter++,
    callback,
    priorityLevel,
    startTime: options,
    expirationTime: timeout,
    sortIndex: -1
  };
  options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), peek(taskQueue) === null && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = true, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = true, isMessageLoopRunning || (isMessageLoopRunning = true, schedulePerformWorkUntilDeadline())));
  return priorityLevel;
}, $unstable_shouldYield, $unstable_wrapCallback = function(callback) {
  var parentPriorityLevel = currentPriorityLevel;
  return function() {
    var previousPriorityLevel = currentPriorityLevel;
    currentPriorityLevel = parentPriorityLevel;
    try {
      return callback.apply(this, arguments);
    } finally {
      currentPriorityLevel = previousPriorityLevel;
    }
  };
};
var init_scheduler_production = __esm(() => {
  if (typeof performance === "object" && typeof performance.now === "function") {
    localPerformance = performance;
    $unstable_now = function() {
      return localPerformance.now();
    };
  } else {
    localDate = Date, initialTime = localDate.now();
    $unstable_now = function() {
      return localDate.now() - initialTime;
    };
  }
  taskQueue = [];
  timerQueue = [];
  localSetTimeout = typeof setTimeout === "function" ? setTimeout : null;
  localClearTimeout = typeof clearTimeout === "function" ? clearTimeout : null;
  localSetImmediate = typeof setImmediate !== "undefined" ? setImmediate : null;
  if (typeof localSetImmediate === "function")
    schedulePerformWorkUntilDeadline = function() {
      localSetImmediate(performWorkUntilDeadline);
    };
  else if (typeof MessageChannel !== "undefined") {
    channel = new MessageChannel, port = channel.port2;
    channel.port1.onmessage = performWorkUntilDeadline;
    schedulePerformWorkUntilDeadline = function() {
      port.postMessage(null);
    };
  } else
    schedulePerformWorkUntilDeadline = function() {
      localSetTimeout(performWorkUntilDeadline, 0);
    };
  $unstable_shouldYield = shouldYieldToHost;
});

// ../../../../ts-spaces/financas-v2/node_modules/scheduler/index.js
var require_scheduler = __commonJS(function(exports, module) {
  init_scheduler_production();
  if (true) {
    module.exports = exports_scheduler_production;
  }
});

// ../../../../ts-spaces/financas-v2/node_modules/react-dom/cjs/react-dom.production.js
var exports_react_dom_production = {};
__exportCjs(exports_react_dom_production, {
  __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE: () => $__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
  createPortal: () => $createPortal,
  flushSync: () => $flushSync,
  preconnect: () => $preconnect,
  prefetchDNS: () => $prefetchDNS,
  preinit: () => $preinit,
  preinitModule: () => $preinitModule,
  preload: () => $preload,
  preloadModule: () => $preloadModule,
  requestFormReset: () => $requestFormReset,
  unstable_batchedUpdates: () => $unstable_batchedUpdates,
  useFormState: () => $useFormState,
  useFormStatus: () => $useFormStatus,
  version: () => $version
}, {
  __DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE: (value2) => $__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = value2,
  createPortal: (value2) => $createPortal = value2,
  flushSync: (value2) => $flushSync = value2,
  preconnect: (value2) => $preconnect = value2,
  prefetchDNS: (value2) => $prefetchDNS = value2,
  preinit: (value2) => $preinit = value2,
  preinitModule: (value2) => $preinitModule = value2,
  preload: (value2) => $preload = value2,
  preloadModule: (value2) => $preloadModule = value2,
  requestFormReset: (value2) => $requestFormReset = value2,
  unstable_batchedUpdates: (value2) => $unstable_batchedUpdates = value2,
  useFormState: (value2) => $useFormState = value2,
  useFormStatus: (value2) => $useFormStatus = value2,
  version: (value2) => $version = value2
});
function formatProdErrorMessage(code) {
  var url = "https://react.dev/errors/" + code;
  if (1 < arguments.length) {
    url += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var i = 2;i < arguments.length; i++)
      url += "&args[]=" + encodeURIComponent(arguments[i]);
  }
  return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function noop2() {}
function createPortal$1(children, containerInfo, implementation) {
  var key = 3 < arguments.length && arguments[3] !== undefined ? arguments[3] : null;
  return {
    $$typeof: REACT_PORTAL_TYPE,
    key: key == null ? null : "" + key,
    children,
    containerInfo,
    implementation
  };
}
function getCrossOriginStringAs(as, input) {
  if (as === "font")
    return "";
  if (typeof input === "string")
    return input === "use-credentials" ? input : "";
}
var React, Internals, REACT_PORTAL_TYPE, ReactSharedInternals, $__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, $createPortal = function(children, container) {
  var key = 2 < arguments.length && arguments[2] !== undefined ? arguments[2] : null;
  if (!container || container.nodeType !== 1 && container.nodeType !== 9 && container.nodeType !== 11)
    throw Error(formatProdErrorMessage(299));
  return createPortal$1(children, container, null, key);
}, $flushSync = function(fn) {
  var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
  try {
    if (ReactSharedInternals.T = null, Internals.p = 2, fn)
      return fn();
  } finally {
    ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f();
  }
}, $preconnect = function(href, options) {
  typeof href === "string" && (options ? (options = options.crossOrigin, options = typeof options === "string" ? options === "use-credentials" ? options : "" : undefined) : options = null, Internals.d.C(href, options));
}, $prefetchDNS = function(href) {
  typeof href === "string" && Internals.d.D(href);
}, $preinit = function(href, options) {
  if (typeof href === "string" && options && typeof options.as === "string") {
    var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = typeof options.integrity === "string" ? options.integrity : undefined, fetchPriority = typeof options.fetchPriority === "string" ? options.fetchPriority : undefined;
    as === "style" ? Internals.d.S(href, typeof options.precedence === "string" ? options.precedence : undefined, {
      crossOrigin,
      integrity,
      fetchPriority
    }) : as === "script" && Internals.d.X(href, {
      crossOrigin,
      integrity,
      fetchPriority,
      nonce: typeof options.nonce === "string" ? options.nonce : undefined
    });
  }
}, $preinitModule = function(href, options) {
  if (typeof href === "string")
    if (typeof options === "object" && options !== null) {
      if (options.as == null || options.as === "script") {
        var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
        Internals.d.M(href, {
          crossOrigin,
          integrity: typeof options.integrity === "string" ? options.integrity : undefined,
          nonce: typeof options.nonce === "string" ? options.nonce : undefined
        });
      }
    } else
      options == null && Internals.d.M(href);
}, $preload = function(href, options) {
  if (typeof href === "string" && typeof options === "object" && options !== null && typeof options.as === "string") {
    var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
    Internals.d.L(href, as, {
      crossOrigin,
      integrity: typeof options.integrity === "string" ? options.integrity : undefined,
      nonce: typeof options.nonce === "string" ? options.nonce : undefined,
      type: typeof options.type === "string" ? options.type : undefined,
      fetchPriority: typeof options.fetchPriority === "string" ? options.fetchPriority : undefined,
      referrerPolicy: typeof options.referrerPolicy === "string" ? options.referrerPolicy : undefined,
      imageSrcSet: typeof options.imageSrcSet === "string" ? options.imageSrcSet : undefined,
      imageSizes: typeof options.imageSizes === "string" ? options.imageSizes : undefined,
      media: typeof options.media === "string" ? options.media : undefined
    });
  }
}, $preloadModule = function(href, options) {
  if (typeof href === "string")
    if (options) {
      var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
      Internals.d.m(href, {
        as: typeof options.as === "string" && options.as !== "script" ? options.as : undefined,
        crossOrigin,
        integrity: typeof options.integrity === "string" ? options.integrity : undefined
      });
    } else
      Internals.d.m(href);
}, $requestFormReset = function(form) {
  Internals.d.r(form);
}, $unstable_batchedUpdates = function(fn, a) {
  return fn(a);
}, $useFormState = function(action, initialState, permalink) {
  return ReactSharedInternals.H.useFormState(action, initialState, permalink);
}, $useFormStatus = function() {
  return ReactSharedInternals.H.useHostTransitionStatus();
}, $version = "19.2.5";
var init_react_dom_production = __esm(() => {
  React = __toESM(require_react());
  Internals = {
    d: {
      f: noop2,
      r: function() {
        throw Error(formatProdErrorMessage(522));
      },
      D: noop2,
      C: noop2,
      L: noop2,
      m: noop2,
      X: noop2,
      S: noop2,
      M: noop2
    },
    p: 0,
    findDOMNode: null
  };
  REACT_PORTAL_TYPE = Symbol.for("react.portal");
  ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  $__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
});

// ../../../../ts-spaces/financas-v2/node_modules/react-dom/index.js
var require_react_dom = __commonJS(function(exports, module) {
  init_react_dom_production();
  function checkDCE() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
      return;
    }
    if (false) {}
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
    } catch (err) {
      console.error(err);
    }
  }
  if (true) {
    checkDCE();
    module.exports = exports_react_dom_production;
  }
});

// ../../../../ts-spaces/financas-v2/node_modules/react-dom/cjs/react-dom-client.production.js
var exports_react_dom_client_production = {};
__exportCjs(exports_react_dom_client_production, {
  createRoot: () => $createRoot,
  hydrateRoot: () => $hydrateRoot,
  version: () => $version2
}, {
  createRoot: (value3) => $createRoot = value3,
  hydrateRoot: (value3) => $hydrateRoot = value3,
  version: (value3) => $version2 = value3
});
function formatProdErrorMessage2(code) {
  var url = "https://react.dev/errors/" + code;
  if (1 < arguments.length) {
    url += "?args[]=" + encodeURIComponent(arguments[1]);
    for (var i = 2;i < arguments.length; i++)
      url += "&args[]=" + encodeURIComponent(arguments[i]);
  }
  return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
}
function isValidContainer(node) {
  return !(!node || node.nodeType !== 1 && node.nodeType !== 9 && node.nodeType !== 11);
}
function getNearestMountedFiber(fiber) {
  var node = fiber, nearestMounted = fiber;
  if (fiber.alternate)
    for (;node.return; )
      node = node.return;
  else {
    fiber = node;
    do
      node = fiber, (node.flags & 4098) !== 0 && (nearestMounted = node.return), fiber = node.return;
    while (fiber);
  }
  return node.tag === 3 ? nearestMounted : null;
}
function getSuspenseInstanceFromFiber(fiber) {
  if (fiber.tag === 13) {
    var suspenseState = fiber.memoizedState;
    suspenseState === null && (fiber = fiber.alternate, fiber !== null && (suspenseState = fiber.memoizedState));
    if (suspenseState !== null)
      return suspenseState.dehydrated;
  }
  return null;
}
function getActivityInstanceFromFiber(fiber) {
  if (fiber.tag === 31) {
    var activityState = fiber.memoizedState;
    activityState === null && (fiber = fiber.alternate, fiber !== null && (activityState = fiber.memoizedState));
    if (activityState !== null)
      return activityState.dehydrated;
  }
  return null;
}
function assertIsMounted(fiber) {
  if (getNearestMountedFiber(fiber) !== fiber)
    throw Error(formatProdErrorMessage2(188));
}
function findCurrentFiberUsingSlowPath(fiber) {
  var alternate = fiber.alternate;
  if (!alternate) {
    alternate = getNearestMountedFiber(fiber);
    if (alternate === null)
      throw Error(formatProdErrorMessage2(188));
    return alternate !== fiber ? null : fiber;
  }
  for (var a = fiber, b = alternate;; ) {
    var parentA = a.return;
    if (parentA === null)
      break;
    var parentB = parentA.alternate;
    if (parentB === null) {
      b = parentA.return;
      if (b !== null) {
        a = b;
        continue;
      }
      break;
    }
    if (parentA.child === parentB.child) {
      for (parentB = parentA.child;parentB; ) {
        if (parentB === a)
          return assertIsMounted(parentA), fiber;
        if (parentB === b)
          return assertIsMounted(parentA), alternate;
        parentB = parentB.sibling;
      }
      throw Error(formatProdErrorMessage2(188));
    }
    if (a.return !== b.return)
      a = parentA, b = parentB;
    else {
      for (var didFindChild = false, child$0 = parentA.child;child$0; ) {
        if (child$0 === a) {
          didFindChild = true;
          a = parentA;
          b = parentB;
          break;
        }
        if (child$0 === b) {
          didFindChild = true;
          b = parentA;
          a = parentB;
          break;
        }
        child$0 = child$0.sibling;
      }
      if (!didFindChild) {
        for (child$0 = parentB.child;child$0; ) {
          if (child$0 === a) {
            didFindChild = true;
            a = parentB;
            b = parentA;
            break;
          }
          if (child$0 === b) {
            didFindChild = true;
            b = parentB;
            a = parentA;
            break;
          }
          child$0 = child$0.sibling;
        }
        if (!didFindChild)
          throw Error(formatProdErrorMessage2(189));
      }
    }
    if (a.alternate !== b)
      throw Error(formatProdErrorMessage2(190));
  }
  if (a.tag !== 3)
    throw Error(formatProdErrorMessage2(188));
  return a.stateNode.current === a ? fiber : alternate;
}
function findCurrentHostFiberImpl(node) {
  var tag = node.tag;
  if (tag === 5 || tag === 26 || tag === 27 || tag === 6)
    return node;
  for (node = node.child;node !== null; ) {
    tag = findCurrentHostFiberImpl(node);
    if (tag !== null)
      return tag;
    node = node.sibling;
  }
  return null;
}
function getIteratorFn(maybeIterable) {
  if (maybeIterable === null || typeof maybeIterable !== "object")
    return null;
  maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"];
  return typeof maybeIterable === "function" ? maybeIterable : null;
}
function getComponentNameFromType(type) {
  if (type == null)
    return null;
  if (typeof type === "function")
    return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
  if (typeof type === "string")
    return type;
  switch (type) {
    case REACT_FRAGMENT_TYPE:
      return "Fragment";
    case REACT_PROFILER_TYPE:
      return "Profiler";
    case REACT_STRICT_MODE_TYPE:
      return "StrictMode";
    case REACT_SUSPENSE_TYPE:
      return "Suspense";
    case REACT_SUSPENSE_LIST_TYPE:
      return "SuspenseList";
    case REACT_ACTIVITY_TYPE:
      return "Activity";
  }
  if (typeof type === "object")
    switch (type.$$typeof) {
      case REACT_PORTAL_TYPE2:
        return "Portal";
      case REACT_CONTEXT_TYPE:
        return type.displayName || "Context";
      case REACT_CONSUMER_TYPE:
        return (type._context.displayName || "Context") + ".Consumer";
      case REACT_FORWARD_REF_TYPE:
        var innerType = type.render;
        type = type.displayName;
        type || (type = innerType.displayName || innerType.name || "", type = type !== "" ? "ForwardRef(" + type + ")" : "ForwardRef");
        return type;
      case REACT_MEMO_TYPE:
        return innerType = type.displayName || null, innerType !== null ? innerType : getComponentNameFromType(type.type) || "Memo";
      case REACT_LAZY_TYPE:
        innerType = type._payload;
        type = type._init;
        try {
          return getComponentNameFromType(type(innerType));
        } catch (x) {}
    }
  return null;
}
function createCursor(defaultValue) {
  return { current: defaultValue };
}
function pop2(cursor) {
  0 > index || (cursor.current = valueStack[index], valueStack[index] = null, index--);
}
function push2(cursor, value) {
  index++;
  valueStack[index] = cursor.current;
  cursor.current = value;
}
function pushHostContainer(fiber, nextRootInstance) {
  push2(rootInstanceStackCursor, nextRootInstance);
  push2(contextFiberStackCursor, fiber);
  push2(contextStackCursor, null);
  switch (nextRootInstance.nodeType) {
    case 9:
    case 11:
      fiber = (fiber = nextRootInstance.documentElement) ? (fiber = fiber.namespaceURI) ? getOwnHostContext(fiber) : 0 : 0;
      break;
    default:
      if (fiber = nextRootInstance.tagName, nextRootInstance = nextRootInstance.namespaceURI)
        nextRootInstance = getOwnHostContext(nextRootInstance), fiber = getChildHostContextProd(nextRootInstance, fiber);
      else
        switch (fiber) {
          case "svg":
            fiber = 1;
            break;
          case "math":
            fiber = 2;
            break;
          default:
            fiber = 0;
        }
  }
  pop2(contextStackCursor);
  push2(contextStackCursor, fiber);
}
function popHostContainer() {
  pop2(contextStackCursor);
  pop2(contextFiberStackCursor);
  pop2(rootInstanceStackCursor);
}
function pushHostContext(fiber) {
  fiber.memoizedState !== null && push2(hostTransitionProviderCursor, fiber);
  var context = contextStackCursor.current;
  var JSCompiler_inline_result = getChildHostContextProd(context, fiber.type);
  context !== JSCompiler_inline_result && (push2(contextFiberStackCursor, fiber), push2(contextStackCursor, JSCompiler_inline_result));
}
function popHostContext(fiber) {
  contextFiberStackCursor.current === fiber && (pop2(contextStackCursor), pop2(contextFiberStackCursor));
  hostTransitionProviderCursor.current === fiber && (pop2(hostTransitionProviderCursor), HostTransitionContext._currentValue = sharedNotPendingObject);
}
function describeBuiltInComponentFrame(name) {
  if (prefix === undefined)
    try {
      throw Error();
    } catch (x) {
      var match = x.stack.trim().match(/\n( *(at )?)/);
      prefix = match && match[1] || "";
      suffix = -1 < x.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < x.stack.indexOf("@") ? "@unknown:0:0" : "";
    }
  return `
` + prefix + name + suffix;
}
function describeNativeComponentFrame(fn, construct) {
  if (!fn || reentry)
    return "";
  reentry = true;
  var previousPrepareStackTrace = Error.prepareStackTrace;
  Error.prepareStackTrace = undefined;
  try {
    var RunInRootFrame = {
      DetermineComponentFrameRoot: function() {
        try {
          if (construct) {
            var Fake = function() {
              throw Error();
            };
            Object.defineProperty(Fake.prototype, "props", {
              set: function() {
                throw Error();
              }
            });
            if (typeof Reflect === "object" && Reflect.construct) {
              try {
                Reflect.construct(Fake, []);
              } catch (x) {
                var control = x;
              }
              Reflect.construct(fn, [], Fake);
            } else {
              try {
                Fake.call();
              } catch (x$1) {
                control = x$1;
              }
              fn.call(Fake.prototype);
            }
          } else {
            try {
              throw Error();
            } catch (x$2) {
              control = x$2;
            }
            (Fake = fn()) && typeof Fake.catch === "function" && Fake.catch(function() {});
          }
        } catch (sample) {
          if (sample && control && typeof sample.stack === "string")
            return [sample.stack, control.stack];
        }
        return [null, null];
      }
    };
    RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
    var namePropDescriptor = Object.getOwnPropertyDescriptor(RunInRootFrame.DetermineComponentFrameRoot, "name");
    namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(RunInRootFrame.DetermineComponentFrameRoot, "name", { value: "DetermineComponentFrameRoot" });
    var _RunInRootFrame$Deter = RunInRootFrame.DetermineComponentFrameRoot(), sampleStack = _RunInRootFrame$Deter[0], controlStack = _RunInRootFrame$Deter[1];
    if (sampleStack && controlStack) {
      var sampleLines = sampleStack.split(`
`), controlLines = controlStack.split(`
`);
      for (namePropDescriptor = RunInRootFrame = 0;RunInRootFrame < sampleLines.length && !sampleLines[RunInRootFrame].includes("DetermineComponentFrameRoot"); )
        RunInRootFrame++;
      for (;namePropDescriptor < controlLines.length && !controlLines[namePropDescriptor].includes("DetermineComponentFrameRoot"); )
        namePropDescriptor++;
      if (RunInRootFrame === sampleLines.length || namePropDescriptor === controlLines.length)
        for (RunInRootFrame = sampleLines.length - 1, namePropDescriptor = controlLines.length - 1;1 <= RunInRootFrame && 0 <= namePropDescriptor && sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]; )
          namePropDescriptor--;
      for (;1 <= RunInRootFrame && 0 <= namePropDescriptor; RunInRootFrame--, namePropDescriptor--)
        if (sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
          if (RunInRootFrame !== 1 || namePropDescriptor !== 1) {
            do
              if (RunInRootFrame--, namePropDescriptor--, 0 > namePropDescriptor || sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
                var frame = `
` + sampleLines[RunInRootFrame].replace(" at new ", " at ");
                fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName));
                return frame;
              }
            while (1 <= RunInRootFrame && 0 <= namePropDescriptor);
          }
          break;
        }
    }
  } finally {
    reentry = false, Error.prepareStackTrace = previousPrepareStackTrace;
  }
  return (previousPrepareStackTrace = fn ? fn.displayName || fn.name : "") ? describeBuiltInComponentFrame(previousPrepareStackTrace) : "";
}
function describeFiber(fiber, childFiber) {
  switch (fiber.tag) {
    case 26:
    case 27:
    case 5:
      return describeBuiltInComponentFrame(fiber.type);
    case 16:
      return describeBuiltInComponentFrame("Lazy");
    case 13:
      return fiber.child !== childFiber && childFiber !== null ? describeBuiltInComponentFrame("Suspense Fallback") : describeBuiltInComponentFrame("Suspense");
    case 19:
      return describeBuiltInComponentFrame("SuspenseList");
    case 0:
    case 15:
      return describeNativeComponentFrame(fiber.type, false);
    case 11:
      return describeNativeComponentFrame(fiber.type.render, false);
    case 1:
      return describeNativeComponentFrame(fiber.type, true);
    case 31:
      return describeBuiltInComponentFrame("Activity");
    default:
      return "";
  }
}
function getStackByFiberInDevAndProd(workInProgress) {
  try {
    var info = "", previous = null;
    do
      info += describeFiber(workInProgress, previous), previous = workInProgress, workInProgress = workInProgress.return;
    while (workInProgress);
    return info;
  } catch (x) {
    return `
Error generating stack: ` + x.message + `
` + x.stack;
  }
}
function setIsStrictModeForDevtools(newIsStrictMode) {
  typeof log$1 === "function" && unstable_setDisableYieldValue2(newIsStrictMode);
  if (injectedHook && typeof injectedHook.setStrictMode === "function")
    try {
      injectedHook.setStrictMode(rendererID, newIsStrictMode);
    } catch (err) {}
}
function clz32Fallback(x) {
  x >>>= 0;
  return x === 0 ? 32 : 31 - (log2(x) / LN2 | 0) | 0;
}
function getHighestPriorityLanes(lanes) {
  var pendingSyncLanes = lanes & 42;
  if (pendingSyncLanes !== 0)
    return pendingSyncLanes;
  switch (lanes & -lanes) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
      return 64;
    case 128:
      return 128;
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
      return lanes & 261888;
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return lanes & 3932160;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
      return lanes & 62914560;
    case 67108864:
      return 67108864;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 0;
    default:
      return lanes;
  }
}
function getNextLanes(root, wipLanes, rootHasPendingCommit) {
  var pendingLanes = root.pendingLanes;
  if (pendingLanes === 0)
    return 0;
  var nextLanes = 0, suspendedLanes = root.suspendedLanes, pingedLanes = root.pingedLanes;
  root = root.warmLanes;
  var nonIdlePendingLanes = pendingLanes & 134217727;
  nonIdlePendingLanes !== 0 ? (pendingLanes = nonIdlePendingLanes & ~suspendedLanes, pendingLanes !== 0 ? nextLanes = getHighestPriorityLanes(pendingLanes) : (pingedLanes &= nonIdlePendingLanes, pingedLanes !== 0 ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = nonIdlePendingLanes & ~root, rootHasPendingCommit !== 0 && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))))) : (nonIdlePendingLanes = pendingLanes & ~suspendedLanes, nonIdlePendingLanes !== 0 ? nextLanes = getHighestPriorityLanes(nonIdlePendingLanes) : pingedLanes !== 0 ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = pendingLanes & ~root, rootHasPendingCommit !== 0 && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))));
  return nextLanes === 0 ? 0 : wipLanes !== 0 && wipLanes !== nextLanes && (wipLanes & suspendedLanes) === 0 && (suspendedLanes = nextLanes & -nextLanes, rootHasPendingCommit = wipLanes & -wipLanes, suspendedLanes >= rootHasPendingCommit || suspendedLanes === 32 && (rootHasPendingCommit & 4194048) !== 0) ? wipLanes : nextLanes;
}
function checkIfRootIsPrerendering(root, renderLanes) {
  return (root.pendingLanes & ~(root.suspendedLanes & ~root.pingedLanes) & renderLanes) === 0;
}
function computeExpirationTime(lane, currentTime) {
  switch (lane) {
    case 1:
    case 2:
    case 4:
    case 8:
    case 64:
      return currentTime + 250;
    case 16:
    case 32:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return currentTime + 5000;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
      return -1;
    case 67108864:
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function claimNextRetryLane() {
  var lane = nextRetryLane;
  nextRetryLane <<= 1;
  (nextRetryLane & 62914560) === 0 && (nextRetryLane = 4194304);
  return lane;
}
function createLaneMap(initial) {
  for (var laneMap = [], i = 0;31 > i; i++)
    laneMap.push(initial);
  return laneMap;
}
function markRootUpdated$1(root, updateLane) {
  root.pendingLanes |= updateLane;
  updateLane !== 268435456 && (root.suspendedLanes = 0, root.pingedLanes = 0, root.warmLanes = 0);
}
function markRootFinished(root, finishedLanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes) {
  var previouslyPendingLanes = root.pendingLanes;
  root.pendingLanes = remainingLanes;
  root.suspendedLanes = 0;
  root.pingedLanes = 0;
  root.warmLanes = 0;
  root.expiredLanes &= remainingLanes;
  root.entangledLanes &= remainingLanes;
  root.errorRecoveryDisabledLanes &= remainingLanes;
  root.shellSuspendCounter = 0;
  var { entanglements, expirationTimes, hiddenUpdates } = root;
  for (remainingLanes = previouslyPendingLanes & ~remainingLanes;0 < remainingLanes; ) {
    var index$7 = 31 - clz32(remainingLanes), lane = 1 << index$7;
    entanglements[index$7] = 0;
    expirationTimes[index$7] = -1;
    var hiddenUpdatesForLane = hiddenUpdates[index$7];
    if (hiddenUpdatesForLane !== null)
      for (hiddenUpdates[index$7] = null, index$7 = 0;index$7 < hiddenUpdatesForLane.length; index$7++) {
        var update = hiddenUpdatesForLane[index$7];
        update !== null && (update.lane &= -536870913);
      }
    remainingLanes &= ~lane;
  }
  spawnedLane !== 0 && markSpawnedDeferredLane(root, spawnedLane, 0);
  suspendedRetryLanes !== 0 && updatedLanes === 0 && root.tag !== 0 && (root.suspendedLanes |= suspendedRetryLanes & ~(previouslyPendingLanes & ~finishedLanes));
}
function markSpawnedDeferredLane(root, spawnedLane, entangledLanes) {
  root.pendingLanes |= spawnedLane;
  root.suspendedLanes &= ~spawnedLane;
  var spawnedLaneIndex = 31 - clz32(spawnedLane);
  root.entangledLanes |= spawnedLane;
  root.entanglements[spawnedLaneIndex] = root.entanglements[spawnedLaneIndex] | 1073741824 | entangledLanes & 261930;
}
function markRootEntangled(root, entangledLanes) {
  var rootEntangledLanes = root.entangledLanes |= entangledLanes;
  for (root = root.entanglements;rootEntangledLanes; ) {
    var index$8 = 31 - clz32(rootEntangledLanes), lane = 1 << index$8;
    lane & entangledLanes | root[index$8] & entangledLanes && (root[index$8] |= entangledLanes);
    rootEntangledLanes &= ~lane;
  }
}
function getBumpedLaneForHydration(root, renderLanes) {
  var renderLane = renderLanes & -renderLanes;
  renderLane = (renderLane & 42) !== 0 ? 1 : getBumpedLaneForHydrationByLane(renderLane);
  return (renderLane & (root.suspendedLanes | renderLanes)) !== 0 ? 0 : renderLane;
}
function getBumpedLaneForHydrationByLane(lane) {
  switch (lane) {
    case 2:
      lane = 1;
      break;
    case 8:
      lane = 4;
      break;
    case 32:
      lane = 16;
      break;
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
      lane = 128;
      break;
    case 268435456:
      lane = 134217728;
      break;
    default:
      lane = 0;
  }
  return lane;
}
function lanesToEventPriority(lanes) {
  lanes &= -lanes;
  return 2 < lanes ? 8 < lanes ? (lanes & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
}
function resolveUpdatePriority() {
  var updatePriority = ReactDOMSharedInternals.p;
  if (updatePriority !== 0)
    return updatePriority;
  updatePriority = window.event;
  return updatePriority === undefined ? 32 : getEventPriority(updatePriority.type);
}
function runWithPriority(priority, fn) {
  var previousPriority = ReactDOMSharedInternals.p;
  try {
    return ReactDOMSharedInternals.p = priority, fn();
  } finally {
    ReactDOMSharedInternals.p = previousPriority;
  }
}
function detachDeletedInstance(node) {
  delete node[internalInstanceKey];
  delete node[internalPropsKey];
  delete node[internalEventHandlersKey];
  delete node[internalEventHandlerListenersKey];
  delete node[internalEventHandlesSetKey];
}
function getClosestInstanceFromNode(targetNode) {
  var targetInst = targetNode[internalInstanceKey];
  if (targetInst)
    return targetInst;
  for (var parentNode = targetNode.parentNode;parentNode; ) {
    if (targetInst = parentNode[internalContainerInstanceKey] || parentNode[internalInstanceKey]) {
      parentNode = targetInst.alternate;
      if (targetInst.child !== null || parentNode !== null && parentNode.child !== null)
        for (targetNode = getParentHydrationBoundary(targetNode);targetNode !== null; ) {
          if (parentNode = targetNode[internalInstanceKey])
            return parentNode;
          targetNode = getParentHydrationBoundary(targetNode);
        }
      return targetInst;
    }
    targetNode = parentNode;
    parentNode = targetNode.parentNode;
  }
  return null;
}
function getInstanceFromNode(node) {
  if (node = node[internalInstanceKey] || node[internalContainerInstanceKey]) {
    var tag = node.tag;
    if (tag === 5 || tag === 6 || tag === 13 || tag === 31 || tag === 26 || tag === 27 || tag === 3)
      return node;
  }
  return null;
}
function getNodeFromInstance(inst) {
  var tag = inst.tag;
  if (tag === 5 || tag === 26 || tag === 27 || tag === 6)
    return inst.stateNode;
  throw Error(formatProdErrorMessage2(33));
}
function getResourcesFromRoot(root) {
  var resources = root[internalRootNodeResourcesKey];
  resources || (resources = root[internalRootNodeResourcesKey] = { hoistableStyles: new Map, hoistableScripts: new Map });
  return resources;
}
function markNodeAsHoistable(node) {
  node[internalHoistableMarker] = true;
}
function registerTwoPhaseEvent(registrationName, dependencies) {
  registerDirectEvent(registrationName, dependencies);
  registerDirectEvent(registrationName + "Capture", dependencies);
}
function registerDirectEvent(registrationName, dependencies) {
  registrationNameDependencies[registrationName] = dependencies;
  for (registrationName = 0;registrationName < dependencies.length; registrationName++)
    allNativeEvents.add(dependencies[registrationName]);
}
function isAttributeNameSafe(attributeName) {
  if (hasOwnProperty.call(validatedAttributeNameCache, attributeName))
    return true;
  if (hasOwnProperty.call(illegalAttributeNameCache, attributeName))
    return false;
  if (VALID_ATTRIBUTE_NAME_REGEX.test(attributeName))
    return validatedAttributeNameCache[attributeName] = true;
  illegalAttributeNameCache[attributeName] = true;
  return false;
}
function setValueForAttribute(node, name, value) {
  if (isAttributeNameSafe(name))
    if (value === null)
      node.removeAttribute(name);
    else {
      switch (typeof value) {
        case "undefined":
        case "function":
        case "symbol":
          node.removeAttribute(name);
          return;
        case "boolean":
          var prefix$10 = name.toLowerCase().slice(0, 5);
          if (prefix$10 !== "data-" && prefix$10 !== "aria-") {
            node.removeAttribute(name);
            return;
          }
      }
      node.setAttribute(name, "" + value);
    }
}
function setValueForKnownAttribute(node, name, value) {
  if (value === null)
    node.removeAttribute(name);
  else {
    switch (typeof value) {
      case "undefined":
      case "function":
      case "symbol":
      case "boolean":
        node.removeAttribute(name);
        return;
    }
    node.setAttribute(name, "" + value);
  }
}
function setValueForNamespacedAttribute(node, namespace, name, value) {
  if (value === null)
    node.removeAttribute(name);
  else {
    switch (typeof value) {
      case "undefined":
      case "function":
      case "symbol":
      case "boolean":
        node.removeAttribute(name);
        return;
    }
    node.setAttributeNS(namespace, name, "" + value);
  }
}
function getToStringValue(value) {
  switch (typeof value) {
    case "bigint":
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return value;
    case "object":
      return value;
    default:
      return "";
  }
}
function isCheckable(elem) {
  var type = elem.type;
  return (elem = elem.nodeName) && elem.toLowerCase() === "input" && (type === "checkbox" || type === "radio");
}
function trackValueOnNode(node, valueField, currentValue) {
  var descriptor = Object.getOwnPropertyDescriptor(node.constructor.prototype, valueField);
  if (!node.hasOwnProperty(valueField) && typeof descriptor !== "undefined" && typeof descriptor.get === "function" && typeof descriptor.set === "function") {
    var { get, set } = descriptor;
    Object.defineProperty(node, valueField, {
      configurable: true,
      get: function() {
        return get.call(this);
      },
      set: function(value) {
        currentValue = "" + value;
        set.call(this, value);
      }
    });
    Object.defineProperty(node, valueField, {
      enumerable: descriptor.enumerable
    });
    return {
      getValue: function() {
        return currentValue;
      },
      setValue: function(value) {
        currentValue = "" + value;
      },
      stopTracking: function() {
        node._valueTracker = null;
        delete node[valueField];
      }
    };
  }
}
function track(node) {
  if (!node._valueTracker) {
    var valueField = isCheckable(node) ? "checked" : "value";
    node._valueTracker = trackValueOnNode(node, valueField, "" + node[valueField]);
  }
}
function updateValueIfChanged(node) {
  if (!node)
    return false;
  var tracker = node._valueTracker;
  if (!tracker)
    return true;
  var lastValue = tracker.getValue();
  var value = "";
  node && (value = isCheckable(node) ? node.checked ? "true" : "false" : node.value);
  node = value;
  return node !== lastValue ? (tracker.setValue(node), true) : false;
}
function getActiveElement(doc) {
  doc = doc || (typeof document !== "undefined" ? document : undefined);
  if (typeof doc === "undefined")
    return null;
  try {
    return doc.activeElement || doc.body;
  } catch (e) {
    return doc.body;
  }
}
function escapeSelectorAttributeValueInsideDoubleQuotes(value) {
  return value.replace(escapeSelectorAttributeValueInsideDoubleQuotesRegex, function(ch) {
    return "\\" + ch.charCodeAt(0).toString(16) + " ";
  });
}
function updateInput(element, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name) {
  element.name = "";
  type != null && typeof type !== "function" && typeof type !== "symbol" && typeof type !== "boolean" ? element.type = type : element.removeAttribute("type");
  if (value != null)
    if (type === "number") {
      if (value === 0 && element.value === "" || element.value != value)
        element.value = "" + getToStringValue(value);
    } else
      element.value !== "" + getToStringValue(value) && (element.value = "" + getToStringValue(value));
  else
    type !== "submit" && type !== "reset" || element.removeAttribute("value");
  value != null ? setDefaultValue(element, type, getToStringValue(value)) : defaultValue != null ? setDefaultValue(element, type, getToStringValue(defaultValue)) : lastDefaultValue != null && element.removeAttribute("value");
  checked == null && defaultChecked != null && (element.defaultChecked = !!defaultChecked);
  checked != null && (element.checked = checked && typeof checked !== "function" && typeof checked !== "symbol");
  name != null && typeof name !== "function" && typeof name !== "symbol" && typeof name !== "boolean" ? element.name = "" + getToStringValue(name) : element.removeAttribute("name");
}
function initInput(element, value, defaultValue, checked, defaultChecked, type, name, isHydrating) {
  type != null && typeof type !== "function" && typeof type !== "symbol" && typeof type !== "boolean" && (element.type = type);
  if (value != null || defaultValue != null) {
    if (!(type !== "submit" && type !== "reset" || value !== undefined && value !== null)) {
      track(element);
      return;
    }
    defaultValue = defaultValue != null ? "" + getToStringValue(defaultValue) : "";
    value = value != null ? "" + getToStringValue(value) : defaultValue;
    isHydrating || value === element.value || (element.value = value);
    element.defaultValue = value;
  }
  checked = checked != null ? checked : defaultChecked;
  checked = typeof checked !== "function" && typeof checked !== "symbol" && !!checked;
  element.checked = isHydrating ? element.checked : !!checked;
  element.defaultChecked = !!checked;
  name != null && typeof name !== "function" && typeof name !== "symbol" && typeof name !== "boolean" && (element.name = name);
  track(element);
}
function setDefaultValue(node, type, value) {
  type === "number" && getActiveElement(node.ownerDocument) === node || node.defaultValue === "" + value || (node.defaultValue = "" + value);
}
function updateOptions(node, multiple, propValue, setDefaultSelected) {
  node = node.options;
  if (multiple) {
    multiple = {};
    for (var i = 0;i < propValue.length; i++)
      multiple["$" + propValue[i]] = true;
    for (propValue = 0;propValue < node.length; propValue++)
      i = multiple.hasOwnProperty("$" + node[propValue].value), node[propValue].selected !== i && (node[propValue].selected = i), i && setDefaultSelected && (node[propValue].defaultSelected = true);
  } else {
    propValue = "" + getToStringValue(propValue);
    multiple = null;
    for (i = 0;i < node.length; i++) {
      if (node[i].value === propValue) {
        node[i].selected = true;
        setDefaultSelected && (node[i].defaultSelected = true);
        return;
      }
      multiple !== null || node[i].disabled || (multiple = node[i]);
    }
    multiple !== null && (multiple.selected = true);
  }
}
function updateTextarea(element, value, defaultValue) {
  if (value != null && (value = "" + getToStringValue(value), value !== element.value && (element.value = value), defaultValue == null)) {
    element.defaultValue !== value && (element.defaultValue = value);
    return;
  }
  element.defaultValue = defaultValue != null ? "" + getToStringValue(defaultValue) : "";
}
function initTextarea(element, value, defaultValue, children) {
  if (value == null) {
    if (children != null) {
      if (defaultValue != null)
        throw Error(formatProdErrorMessage2(92));
      if (isArrayImpl(children)) {
        if (1 < children.length)
          throw Error(formatProdErrorMessage2(93));
        children = children[0];
      }
      defaultValue = children;
    }
    defaultValue == null && (defaultValue = "");
    value = defaultValue;
  }
  defaultValue = getToStringValue(value);
  element.defaultValue = defaultValue;
  children = element.textContent;
  children === defaultValue && children !== "" && children !== null && (element.value = children);
  track(element);
}
function setTextContent(node, text) {
  if (text) {
    var firstChild = node.firstChild;
    if (firstChild && firstChild === node.lastChild && firstChild.nodeType === 3) {
      firstChild.nodeValue = text;
      return;
    }
  }
  node.textContent = text;
}
function setValueForStyle(style, styleName, value) {
  var isCustomProperty = styleName.indexOf("--") === 0;
  value == null || typeof value === "boolean" || value === "" ? isCustomProperty ? style.setProperty(styleName, "") : styleName === "float" ? style.cssFloat = "" : style[styleName] = "" : isCustomProperty ? style.setProperty(styleName, value) : typeof value !== "number" || value === 0 || unitlessNumbers.has(styleName) ? styleName === "float" ? style.cssFloat = value : style[styleName] = ("" + value).trim() : style[styleName] = value + "px";
}
function setValueForStyles(node, styles, prevStyles) {
  if (styles != null && typeof styles !== "object")
    throw Error(formatProdErrorMessage2(62));
  node = node.style;
  if (prevStyles != null) {
    for (var styleName in prevStyles)
      !prevStyles.hasOwnProperty(styleName) || styles != null && styles.hasOwnProperty(styleName) || (styleName.indexOf("--") === 0 ? node.setProperty(styleName, "") : styleName === "float" ? node.cssFloat = "" : node[styleName] = "");
    for (var styleName$16 in styles)
      styleName = styles[styleName$16], styles.hasOwnProperty(styleName$16) && prevStyles[styleName$16] !== styleName && setValueForStyle(node, styleName$16, styleName);
  } else
    for (var styleName$17 in styles)
      styles.hasOwnProperty(styleName$17) && setValueForStyle(node, styleName$17, styles[styleName$17]);
}
function isCustomElement(tagName) {
  if (tagName.indexOf("-") === -1)
    return false;
  switch (tagName) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return false;
    default:
      return true;
  }
}
function sanitizeURL(url) {
  return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
}
function noop$1() {}
function getEventTarget(nativeEvent) {
  nativeEvent = nativeEvent.target || nativeEvent.srcElement || window;
  nativeEvent.correspondingUseElement && (nativeEvent = nativeEvent.correspondingUseElement);
  return nativeEvent.nodeType === 3 ? nativeEvent.parentNode : nativeEvent;
}
function restoreStateOfTarget(target) {
  var internalInstance = getInstanceFromNode(target);
  if (internalInstance && (target = internalInstance.stateNode)) {
    var props = target[internalPropsKey] || null;
    a:
      switch (target = internalInstance.stateNode, internalInstance.type) {
        case "input":
          updateInput(target, props.value, props.defaultValue, props.defaultValue, props.checked, props.defaultChecked, props.type, props.name);
          internalInstance = props.name;
          if (props.type === "radio" && internalInstance != null) {
            for (props = target;props.parentNode; )
              props = props.parentNode;
            props = props.querySelectorAll('input[name="' + escapeSelectorAttributeValueInsideDoubleQuotes("" + internalInstance) + '"][type="radio"]');
            for (internalInstance = 0;internalInstance < props.length; internalInstance++) {
              var otherNode = props[internalInstance];
              if (otherNode !== target && otherNode.form === target.form) {
                var otherProps = otherNode[internalPropsKey] || null;
                if (!otherProps)
                  throw Error(formatProdErrorMessage2(90));
                updateInput(otherNode, otherProps.value, otherProps.defaultValue, otherProps.defaultValue, otherProps.checked, otherProps.defaultChecked, otherProps.type, otherProps.name);
              }
            }
            for (internalInstance = 0;internalInstance < props.length; internalInstance++)
              otherNode = props[internalInstance], otherNode.form === target.form && updateValueIfChanged(otherNode);
          }
          break a;
        case "textarea":
          updateTextarea(target, props.value, props.defaultValue);
          break a;
        case "select":
          internalInstance = props.value, internalInstance != null && updateOptions(target, !!props.multiple, internalInstance, false);
      }
  }
}
function batchedUpdates$1(fn, a, b) {
  if (isInsideEventHandler)
    return fn(a, b);
  isInsideEventHandler = true;
  try {
    var JSCompiler_inline_result = fn(a);
    return JSCompiler_inline_result;
  } finally {
    if (isInsideEventHandler = false, restoreTarget !== null || restoreQueue !== null) {
      if (flushSyncWork$1(), restoreTarget && (a = restoreTarget, fn = restoreQueue, restoreQueue = restoreTarget = null, restoreStateOfTarget(a), fn))
        for (a = 0;a < fn.length; a++)
          restoreStateOfTarget(fn[a]);
    }
  }
}
function getListener(inst, registrationName) {
  var stateNode = inst.stateNode;
  if (stateNode === null)
    return null;
  var props = stateNode[internalPropsKey] || null;
  if (props === null)
    return null;
  stateNode = props[registrationName];
  a:
    switch (registrationName) {
      case "onClick":
      case "onClickCapture":
      case "onDoubleClick":
      case "onDoubleClickCapture":
      case "onMouseDown":
      case "onMouseDownCapture":
      case "onMouseMove":
      case "onMouseMoveCapture":
      case "onMouseUp":
      case "onMouseUpCapture":
      case "onMouseEnter":
        (props = !props.disabled) || (inst = inst.type, props = !(inst === "button" || inst === "input" || inst === "select" || inst === "textarea"));
        inst = !props;
        break a;
      default:
        inst = false;
    }
  if (inst)
    return null;
  if (stateNode && typeof stateNode !== "function")
    throw Error(formatProdErrorMessage2(231, registrationName, typeof stateNode));
  return stateNode;
}
function getData() {
  if (fallbackText)
    return fallbackText;
  var start, startValue = startText, startLength = startValue.length, end, endValue = "value" in root ? root.value : root.textContent, endLength = endValue.length;
  for (start = 0;start < startLength && startValue[start] === endValue[start]; start++)
    ;
  var minEnd = startLength - start;
  for (end = 1;end <= minEnd && startValue[startLength - end] === endValue[endLength - end]; end++)
    ;
  return fallbackText = endValue.slice(start, 1 < end ? 1 - end : undefined);
}
function getEventCharCode(nativeEvent) {
  var keyCode = nativeEvent.keyCode;
  "charCode" in nativeEvent ? (nativeEvent = nativeEvent.charCode, nativeEvent === 0 && keyCode === 13 && (nativeEvent = 13)) : nativeEvent = keyCode;
  nativeEvent === 10 && (nativeEvent = 13);
  return 32 <= nativeEvent || nativeEvent === 13 ? nativeEvent : 0;
}
function functionThatReturnsTrue() {
  return true;
}
function functionThatReturnsFalse() {
  return false;
}
function createSyntheticEvent(Interface) {
  function SyntheticBaseEvent(reactName, reactEventType, targetInst, nativeEvent, nativeEventTarget) {
    this._reactName = reactName;
    this._targetInst = targetInst;
    this.type = reactEventType;
    this.nativeEvent = nativeEvent;
    this.target = nativeEventTarget;
    this.currentTarget = null;
    for (var propName in Interface)
      Interface.hasOwnProperty(propName) && (reactName = Interface[propName], this[propName] = reactName ? reactName(nativeEvent) : nativeEvent[propName]);
    this.isDefaultPrevented = (nativeEvent.defaultPrevented != null ? nativeEvent.defaultPrevented : nativeEvent.returnValue === false) ? functionThatReturnsTrue : functionThatReturnsFalse;
    this.isPropagationStopped = functionThatReturnsFalse;
    return this;
  }
  assign(SyntheticBaseEvent.prototype, {
    preventDefault: function() {
      this.defaultPrevented = true;
      var event = this.nativeEvent;
      event && (event.preventDefault ? event.preventDefault() : typeof event.returnValue !== "unknown" && (event.returnValue = false), this.isDefaultPrevented = functionThatReturnsTrue);
    },
    stopPropagation: function() {
      var event = this.nativeEvent;
      event && (event.stopPropagation ? event.stopPropagation() : typeof event.cancelBubble !== "unknown" && (event.cancelBubble = true), this.isPropagationStopped = functionThatReturnsTrue);
    },
    persist: function() {},
    isPersistent: functionThatReturnsTrue
  });
  return SyntheticBaseEvent;
}
function modifierStateGetter(keyArg) {
  var nativeEvent = this.nativeEvent;
  return nativeEvent.getModifierState ? nativeEvent.getModifierState(keyArg) : (keyArg = modifierKeyToProp[keyArg]) ? !!nativeEvent[keyArg] : false;
}
function getEventModifierState() {
  return modifierStateGetter;
}
function isFallbackCompositionEnd(domEventName, nativeEvent) {
  switch (domEventName) {
    case "keyup":
      return END_KEYCODES.indexOf(nativeEvent.keyCode) !== -1;
    case "keydown":
      return nativeEvent.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return true;
    default:
      return false;
  }
}
function getDataFromCustomEvent(nativeEvent) {
  nativeEvent = nativeEvent.detail;
  return typeof nativeEvent === "object" && "data" in nativeEvent ? nativeEvent.data : null;
}
function getNativeBeforeInputChars(domEventName, nativeEvent) {
  switch (domEventName) {
    case "compositionend":
      return getDataFromCustomEvent(nativeEvent);
    case "keypress":
      if (nativeEvent.which !== 32)
        return null;
      hasSpaceKeypress = true;
      return SPACEBAR_CHAR;
    case "textInput":
      return domEventName = nativeEvent.data, domEventName === SPACEBAR_CHAR && hasSpaceKeypress ? null : domEventName;
    default:
      return null;
  }
}
function getFallbackBeforeInputChars(domEventName, nativeEvent) {
  if (isComposing)
    return domEventName === "compositionend" || !canUseCompositionEvent && isFallbackCompositionEnd(domEventName, nativeEvent) ? (domEventName = getData(), fallbackText = startText = root = null, isComposing = false, domEventName) : null;
  switch (domEventName) {
    case "paste":
      return null;
    case "keypress":
      if (!(nativeEvent.ctrlKey || nativeEvent.altKey || nativeEvent.metaKey) || nativeEvent.ctrlKey && nativeEvent.altKey) {
        if (nativeEvent.char && 1 < nativeEvent.char.length)
          return nativeEvent.char;
        if (nativeEvent.which)
          return String.fromCharCode(nativeEvent.which);
      }
      return null;
    case "compositionend":
      return useFallbackCompositionData && nativeEvent.locale !== "ko" ? null : nativeEvent.data;
    default:
      return null;
  }
}
function isTextInputElement(elem) {
  var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
  return nodeName === "input" ? !!supportedInputTypes[elem.type] : nodeName === "textarea" ? true : false;
}
function createAndAccumulateChangeEvent(dispatchQueue, inst, nativeEvent, target) {
  restoreTarget ? restoreQueue ? restoreQueue.push(target) : restoreQueue = [target] : restoreTarget = target;
  inst = accumulateTwoPhaseListeners(inst, "onChange");
  0 < inst.length && (nativeEvent = new SyntheticEvent("onChange", "change", null, nativeEvent, target), dispatchQueue.push({ event: nativeEvent, listeners: inst }));
}
function runEventInBatch(dispatchQueue) {
  processDispatchQueue(dispatchQueue, 0);
}
function getInstIfValueChanged(targetInst) {
  var targetNode = getNodeFromInstance(targetInst);
  if (updateValueIfChanged(targetNode))
    return targetInst;
}
function getTargetInstForChangeEvent(domEventName, targetInst) {
  if (domEventName === "change")
    return targetInst;
}
function stopWatchingForValueChange() {
  activeElement$1 && (activeElement$1.detachEvent("onpropertychange", handlePropertyChange), activeElementInst$1 = activeElement$1 = null);
}
function handlePropertyChange(nativeEvent) {
  if (nativeEvent.propertyName === "value" && getInstIfValueChanged(activeElementInst$1)) {
    var dispatchQueue = [];
    createAndAccumulateChangeEvent(dispatchQueue, activeElementInst$1, nativeEvent, getEventTarget(nativeEvent));
    batchedUpdates$1(runEventInBatch, dispatchQueue);
  }
}
function handleEventsForInputEventPolyfill(domEventName, target, targetInst) {
  domEventName === "focusin" ? (stopWatchingForValueChange(), activeElement$1 = target, activeElementInst$1 = targetInst, activeElement$1.attachEvent("onpropertychange", handlePropertyChange)) : domEventName === "focusout" && stopWatchingForValueChange();
}
function getTargetInstForInputEventPolyfill(domEventName) {
  if (domEventName === "selectionchange" || domEventName === "keyup" || domEventName === "keydown")
    return getInstIfValueChanged(activeElementInst$1);
}
function getTargetInstForClickEvent(domEventName, targetInst) {
  if (domEventName === "click")
    return getInstIfValueChanged(targetInst);
}
function getTargetInstForInputOrChangeEvent(domEventName, targetInst) {
  if (domEventName === "input" || domEventName === "change")
    return getInstIfValueChanged(targetInst);
}
function is(x, y) {
  return x === y && (x !== 0 || 1 / x === 1 / y) || x !== x && y !== y;
}
function shallowEqual(objA, objB) {
  if (objectIs(objA, objB))
    return true;
  if (typeof objA !== "object" || objA === null || typeof objB !== "object" || objB === null)
    return false;
  var keysA = Object.keys(objA), keysB = Object.keys(objB);
  if (keysA.length !== keysB.length)
    return false;
  for (keysB = 0;keysB < keysA.length; keysB++) {
    var currentKey = keysA[keysB];
    if (!hasOwnProperty.call(objB, currentKey) || !objectIs(objA[currentKey], objB[currentKey]))
      return false;
  }
  return true;
}
function getLeafNode(node) {
  for (;node && node.firstChild; )
    node = node.firstChild;
  return node;
}
function getNodeForCharacterOffset(root, offset) {
  var node = getLeafNode(root);
  root = 0;
  for (var nodeEnd;node; ) {
    if (node.nodeType === 3) {
      nodeEnd = root + node.textContent.length;
      if (root <= offset && nodeEnd >= offset)
        return { node, offset: offset - root };
      root = nodeEnd;
    }
    a: {
      for (;node; ) {
        if (node.nextSibling) {
          node = node.nextSibling;
          break a;
        }
        node = node.parentNode;
      }
      node = undefined;
    }
    node = getLeafNode(node);
  }
}
function containsNode(outerNode, innerNode) {
  return outerNode && innerNode ? outerNode === innerNode ? true : outerNode && outerNode.nodeType === 3 ? false : innerNode && innerNode.nodeType === 3 ? containsNode(outerNode, innerNode.parentNode) : ("contains" in outerNode) ? outerNode.contains(innerNode) : outerNode.compareDocumentPosition ? !!(outerNode.compareDocumentPosition(innerNode) & 16) : false : false;
}
function getActiveElementDeep(containerInfo) {
  containerInfo = containerInfo != null && containerInfo.ownerDocument != null && containerInfo.ownerDocument.defaultView != null ? containerInfo.ownerDocument.defaultView : window;
  for (var element = getActiveElement(containerInfo.document);element instanceof containerInfo.HTMLIFrameElement; ) {
    try {
      var JSCompiler_inline_result = typeof element.contentWindow.location.href === "string";
    } catch (err) {
      JSCompiler_inline_result = false;
    }
    if (JSCompiler_inline_result)
      containerInfo = element.contentWindow;
    else
      break;
    element = getActiveElement(containerInfo.document);
  }
  return element;
}
function hasSelectionCapabilities(elem) {
  var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
  return nodeName && (nodeName === "input" && (elem.type === "text" || elem.type === "search" || elem.type === "tel" || elem.type === "url" || elem.type === "password") || nodeName === "textarea" || elem.contentEditable === "true");
}
function constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget) {
  var doc = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget.document : nativeEventTarget.nodeType === 9 ? nativeEventTarget : nativeEventTarget.ownerDocument;
  mouseDown || activeElement == null || activeElement !== getActiveElement(doc) || (doc = activeElement, ("selectionStart" in doc) && hasSelectionCapabilities(doc) ? doc = { start: doc.selectionStart, end: doc.selectionEnd } : (doc = (doc.ownerDocument && doc.ownerDocument.defaultView || window).getSelection(), doc = {
    anchorNode: doc.anchorNode,
    anchorOffset: doc.anchorOffset,
    focusNode: doc.focusNode,
    focusOffset: doc.focusOffset
  }), lastSelection && shallowEqual(lastSelection, doc) || (lastSelection = doc, doc = accumulateTwoPhaseListeners(activeElementInst, "onSelect"), 0 < doc.length && (nativeEvent = new SyntheticEvent("onSelect", "select", null, nativeEvent, nativeEventTarget), dispatchQueue.push({ event: nativeEvent, listeners: doc }), nativeEvent.target = activeElement)));
}
function makePrefixMap(styleProp, eventName) {
  var prefixes = {};
  prefixes[styleProp.toLowerCase()] = eventName.toLowerCase();
  prefixes["Webkit" + styleProp] = "webkit" + eventName;
  prefixes["Moz" + styleProp] = "moz" + eventName;
  return prefixes;
}
function getVendorPrefixedEventName(eventName) {
  if (prefixedEventNames[eventName])
    return prefixedEventNames[eventName];
  if (!vendorPrefixes[eventName])
    return eventName;
  var prefixMap = vendorPrefixes[eventName], styleProp;
  for (styleProp in prefixMap)
    if (prefixMap.hasOwnProperty(styleProp) && styleProp in style)
      return prefixedEventNames[eventName] = prefixMap[styleProp];
  return eventName;
}
function registerSimpleEvent(domEventName, reactName) {
  topLevelEventsToReactNames.set(domEventName, reactName);
  registerTwoPhaseEvent(reactName, [domEventName]);
}
function finishQueueingConcurrentUpdates() {
  for (var endIndex = concurrentQueuesIndex, i = concurrentlyUpdatedLanes = concurrentQueuesIndex = 0;i < endIndex; ) {
    var fiber = concurrentQueues[i];
    concurrentQueues[i++] = null;
    var queue = concurrentQueues[i];
    concurrentQueues[i++] = null;
    var update = concurrentQueues[i];
    concurrentQueues[i++] = null;
    var lane = concurrentQueues[i];
    concurrentQueues[i++] = null;
    if (queue !== null && update !== null) {
      var pending = queue.pending;
      pending === null ? update.next = update : (update.next = pending.next, pending.next = update);
      queue.pending = update;
    }
    lane !== 0 && markUpdateLaneFromFiberToRoot(fiber, update, lane);
  }
}
function enqueueUpdate$1(fiber, queue, update, lane) {
  concurrentQueues[concurrentQueuesIndex++] = fiber;
  concurrentQueues[concurrentQueuesIndex++] = queue;
  concurrentQueues[concurrentQueuesIndex++] = update;
  concurrentQueues[concurrentQueuesIndex++] = lane;
  concurrentlyUpdatedLanes |= lane;
  fiber.lanes |= lane;
  fiber = fiber.alternate;
  fiber !== null && (fiber.lanes |= lane);
}
function enqueueConcurrentHookUpdate(fiber, queue, update, lane) {
  enqueueUpdate$1(fiber, queue, update, lane);
  return getRootForUpdatedFiber(fiber);
}
function enqueueConcurrentRenderForLane(fiber, lane) {
  enqueueUpdate$1(fiber, null, null, lane);
  return getRootForUpdatedFiber(fiber);
}
function markUpdateLaneFromFiberToRoot(sourceFiber, update, lane) {
  sourceFiber.lanes |= lane;
  var alternate = sourceFiber.alternate;
  alternate !== null && (alternate.lanes |= lane);
  for (var isHidden = false, parent = sourceFiber.return;parent !== null; )
    parent.childLanes |= lane, alternate = parent.alternate, alternate !== null && (alternate.childLanes |= lane), parent.tag === 22 && (sourceFiber = parent.stateNode, sourceFiber === null || sourceFiber._visibility & 1 || (isHidden = true)), sourceFiber = parent, parent = parent.return;
  return sourceFiber.tag === 3 ? (parent = sourceFiber.stateNode, isHidden && update !== null && (isHidden = 31 - clz32(lane), sourceFiber = parent.hiddenUpdates, alternate = sourceFiber[isHidden], alternate === null ? sourceFiber[isHidden] = [update] : alternate.push(update), update.lane = lane | 536870912), parent) : null;
}
function getRootForUpdatedFiber(sourceFiber) {
  if (50 < nestedUpdateCount)
    throw nestedUpdateCount = 0, rootWithNestedUpdates = null, Error(formatProdErrorMessage2(185));
  for (var parent = sourceFiber.return;parent !== null; )
    sourceFiber = parent, parent = sourceFiber.return;
  return sourceFiber.tag === 3 ? sourceFiber.stateNode : null;
}
function FiberNode(tag, pendingProps, key, mode) {
  this.tag = tag;
  this.key = key;
  this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
  this.index = 0;
  this.refCleanup = this.ref = null;
  this.pendingProps = pendingProps;
  this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
  this.mode = mode;
  this.subtreeFlags = this.flags = 0;
  this.deletions = null;
  this.childLanes = this.lanes = 0;
  this.alternate = null;
}
function createFiberImplClass(tag, pendingProps, key, mode) {
  return new FiberNode(tag, pendingProps, key, mode);
}
function shouldConstruct(Component) {
  Component = Component.prototype;
  return !(!Component || !Component.isReactComponent);
}
function createWorkInProgress(current, pendingProps) {
  var workInProgress = current.alternate;
  workInProgress === null ? (workInProgress = createFiberImplClass(current.tag, pendingProps, current.key, current.mode), workInProgress.elementType = current.elementType, workInProgress.type = current.type, workInProgress.stateNode = current.stateNode, workInProgress.alternate = current, current.alternate = workInProgress) : (workInProgress.pendingProps = pendingProps, workInProgress.type = current.type, workInProgress.flags = 0, workInProgress.subtreeFlags = 0, workInProgress.deletions = null);
  workInProgress.flags = current.flags & 65011712;
  workInProgress.childLanes = current.childLanes;
  workInProgress.lanes = current.lanes;
  workInProgress.child = current.child;
  workInProgress.memoizedProps = current.memoizedProps;
  workInProgress.memoizedState = current.memoizedState;
  workInProgress.updateQueue = current.updateQueue;
  pendingProps = current.dependencies;
  workInProgress.dependencies = pendingProps === null ? null : { lanes: pendingProps.lanes, firstContext: pendingProps.firstContext };
  workInProgress.sibling = current.sibling;
  workInProgress.index = current.index;
  workInProgress.ref = current.ref;
  workInProgress.refCleanup = current.refCleanup;
  return workInProgress;
}
function resetWorkInProgress(workInProgress, renderLanes) {
  workInProgress.flags &= 65011714;
  var current = workInProgress.alternate;
  current === null ? (workInProgress.childLanes = 0, workInProgress.lanes = renderLanes, workInProgress.child = null, workInProgress.subtreeFlags = 0, workInProgress.memoizedProps = null, workInProgress.memoizedState = null, workInProgress.updateQueue = null, workInProgress.dependencies = null, workInProgress.stateNode = null) : (workInProgress.childLanes = current.childLanes, workInProgress.lanes = current.lanes, workInProgress.child = current.child, workInProgress.subtreeFlags = 0, workInProgress.deletions = null, workInProgress.memoizedProps = current.memoizedProps, workInProgress.memoizedState = current.memoizedState, workInProgress.updateQueue = current.updateQueue, workInProgress.type = current.type, renderLanes = current.dependencies, workInProgress.dependencies = renderLanes === null ? null : {
    lanes: renderLanes.lanes,
    firstContext: renderLanes.firstContext
  });
  return workInProgress;
}
function createFiberFromTypeAndProps(type, key, pendingProps, owner, mode, lanes) {
  var fiberTag = 0;
  owner = type;
  if (typeof type === "function")
    shouldConstruct(type) && (fiberTag = 1);
  else if (typeof type === "string")
    fiberTag = isHostHoistableType(type, pendingProps, contextStackCursor.current) ? 26 : type === "html" || type === "head" || type === "body" ? 27 : 5;
  else
    a:
      switch (type) {
        case REACT_ACTIVITY_TYPE:
          return type = createFiberImplClass(31, pendingProps, key, mode), type.elementType = REACT_ACTIVITY_TYPE, type.lanes = lanes, type;
        case REACT_FRAGMENT_TYPE:
          return createFiberFromFragment(pendingProps.children, mode, lanes, key);
        case REACT_STRICT_MODE_TYPE:
          fiberTag = 8;
          mode |= 24;
          break;
        case REACT_PROFILER_TYPE:
          return type = createFiberImplClass(12, pendingProps, key, mode | 2), type.elementType = REACT_PROFILER_TYPE, type.lanes = lanes, type;
        case REACT_SUSPENSE_TYPE:
          return type = createFiberImplClass(13, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_TYPE, type.lanes = lanes, type;
        case REACT_SUSPENSE_LIST_TYPE:
          return type = createFiberImplClass(19, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_LIST_TYPE, type.lanes = lanes, type;
        default:
          if (typeof type === "object" && type !== null)
            switch (type.$$typeof) {
              case REACT_CONTEXT_TYPE:
                fiberTag = 10;
                break a;
              case REACT_CONSUMER_TYPE:
                fiberTag = 9;
                break a;
              case REACT_FORWARD_REF_TYPE:
                fiberTag = 11;
                break a;
              case REACT_MEMO_TYPE:
                fiberTag = 14;
                break a;
              case REACT_LAZY_TYPE:
                fiberTag = 16;
                owner = null;
                break a;
            }
          fiberTag = 29;
          pendingProps = Error(formatProdErrorMessage2(130, type === null ? "null" : typeof type, ""));
          owner = null;
      }
  key = createFiberImplClass(fiberTag, pendingProps, key, mode);
  key.elementType = type;
  key.type = owner;
  key.lanes = lanes;
  return key;
}
function createFiberFromFragment(elements, mode, lanes, key) {
  elements = createFiberImplClass(7, elements, key, mode);
  elements.lanes = lanes;
  return elements;
}
function createFiberFromText(content, mode, lanes) {
  content = createFiberImplClass(6, content, null, mode);
  content.lanes = lanes;
  return content;
}
function createFiberFromDehydratedFragment(dehydratedNode) {
  var fiber = createFiberImplClass(18, null, null, 0);
  fiber.stateNode = dehydratedNode;
  return fiber;
}
function createFiberFromPortal(portal, mode, lanes) {
  mode = createFiberImplClass(4, portal.children !== null ? portal.children : [], portal.key, mode);
  mode.lanes = lanes;
  mode.stateNode = {
    containerInfo: portal.containerInfo,
    pendingChildren: null,
    implementation: portal.implementation
  };
  return mode;
}
function createCapturedValueAtFiber(value, source) {
  if (typeof value === "object" && value !== null) {
    var existing = CapturedStacks.get(value);
    if (existing !== undefined)
      return existing;
    source = {
      value,
      source,
      stack: getStackByFiberInDevAndProd(source)
    };
    CapturedStacks.set(value, source);
    return source;
  }
  return {
    value,
    source,
    stack: getStackByFiberInDevAndProd(source)
  };
}
function pushTreeFork(workInProgress, totalChildren) {
  forkStack[forkStackIndex++] = treeForkCount;
  forkStack[forkStackIndex++] = treeForkProvider;
  treeForkProvider = workInProgress;
  treeForkCount = totalChildren;
}
function pushTreeId(workInProgress, totalChildren, index) {
  idStack[idStackIndex++] = treeContextId;
  idStack[idStackIndex++] = treeContextOverflow;
  idStack[idStackIndex++] = treeContextProvider;
  treeContextProvider = workInProgress;
  var baseIdWithLeadingBit = treeContextId;
  workInProgress = treeContextOverflow;
  var baseLength = 32 - clz32(baseIdWithLeadingBit) - 1;
  baseIdWithLeadingBit &= ~(1 << baseLength);
  index += 1;
  var length = 32 - clz32(totalChildren) + baseLength;
  if (30 < length) {
    var numberOfOverflowBits = baseLength - baseLength % 5;
    length = (baseIdWithLeadingBit & (1 << numberOfOverflowBits) - 1).toString(32);
    baseIdWithLeadingBit >>= numberOfOverflowBits;
    baseLength -= numberOfOverflowBits;
    treeContextId = 1 << 32 - clz32(totalChildren) + baseLength | index << baseLength | baseIdWithLeadingBit;
    treeContextOverflow = length + workInProgress;
  } else
    treeContextId = 1 << length | index << baseLength | baseIdWithLeadingBit, treeContextOverflow = workInProgress;
}
function pushMaterializedTreeId(workInProgress) {
  workInProgress.return !== null && (pushTreeFork(workInProgress, 1), pushTreeId(workInProgress, 1, 0));
}
function popTreeContext(workInProgress) {
  for (;workInProgress === treeForkProvider; )
    treeForkProvider = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null, treeForkCount = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null;
  for (;workInProgress === treeContextProvider; )
    treeContextProvider = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextOverflow = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextId = idStack[--idStackIndex], idStack[idStackIndex] = null;
}
function restoreSuspendedTreeContext(workInProgress, suspendedContext) {
  idStack[idStackIndex++] = treeContextId;
  idStack[idStackIndex++] = treeContextOverflow;
  idStack[idStackIndex++] = treeContextProvider;
  treeContextId = suspendedContext.id;
  treeContextOverflow = suspendedContext.overflow;
  treeContextProvider = workInProgress;
}
function throwOnHydrationMismatch(fiber) {
  var error = Error(formatProdErrorMessage2(418, 1 < arguments.length && arguments[1] !== undefined && arguments[1] ? "text" : "HTML", ""));
  queueHydrationError(createCapturedValueAtFiber(error, fiber));
  throw HydrationMismatchException;
}
function prepareToHydrateHostInstance(fiber) {
  var { stateNode: instance, type, memoizedProps: props } = fiber;
  instance[internalInstanceKey] = fiber;
  instance[internalPropsKey] = props;
  switch (type) {
    case "dialog":
      listenToNonDelegatedEvent("cancel", instance);
      listenToNonDelegatedEvent("close", instance);
      break;
    case "iframe":
    case "object":
    case "embed":
      listenToNonDelegatedEvent("load", instance);
      break;
    case "video":
    case "audio":
      for (type = 0;type < mediaEventTypes.length; type++)
        listenToNonDelegatedEvent(mediaEventTypes[type], instance);
      break;
    case "source":
      listenToNonDelegatedEvent("error", instance);
      break;
    case "img":
    case "image":
    case "link":
      listenToNonDelegatedEvent("error", instance);
      listenToNonDelegatedEvent("load", instance);
      break;
    case "details":
      listenToNonDelegatedEvent("toggle", instance);
      break;
    case "input":
      listenToNonDelegatedEvent("invalid", instance);
      initInput(instance, props.value, props.defaultValue, props.checked, props.defaultChecked, props.type, props.name, true);
      break;
    case "select":
      listenToNonDelegatedEvent("invalid", instance);
      break;
    case "textarea":
      listenToNonDelegatedEvent("invalid", instance), initTextarea(instance, props.value, props.defaultValue, props.children);
  }
  type = props.children;
  typeof type !== "string" && typeof type !== "number" && typeof type !== "bigint" || instance.textContent === "" + type || props.suppressHydrationWarning === true || checkForUnmatchedText(instance.textContent, type) ? (props.popover != null && (listenToNonDelegatedEvent("beforetoggle", instance), listenToNonDelegatedEvent("toggle", instance)), props.onScroll != null && listenToNonDelegatedEvent("scroll", instance), props.onScrollEnd != null && listenToNonDelegatedEvent("scrollend", instance), props.onClick != null && (instance.onclick = noop$1), instance = true) : instance = false;
  instance || throwOnHydrationMismatch(fiber, true);
}
function popToNextHostParent(fiber) {
  for (hydrationParentFiber = fiber.return;hydrationParentFiber; )
    switch (hydrationParentFiber.tag) {
      case 5:
      case 31:
      case 13:
        rootOrSingletonContext = false;
        return;
      case 27:
      case 3:
        rootOrSingletonContext = true;
        return;
      default:
        hydrationParentFiber = hydrationParentFiber.return;
    }
}
function popHydrationState(fiber) {
  if (fiber !== hydrationParentFiber)
    return false;
  if (!isHydrating)
    return popToNextHostParent(fiber), isHydrating = true, false;
  var tag = fiber.tag, JSCompiler_temp;
  if (JSCompiler_temp = tag !== 3 && tag !== 27) {
    if (JSCompiler_temp = tag === 5)
      JSCompiler_temp = fiber.type, JSCompiler_temp = !(JSCompiler_temp !== "form" && JSCompiler_temp !== "button") || shouldSetTextContent(fiber.type, fiber.memoizedProps);
    JSCompiler_temp = !JSCompiler_temp;
  }
  JSCompiler_temp && nextHydratableInstance && throwOnHydrationMismatch(fiber);
  popToNextHostParent(fiber);
  if (tag === 13) {
    fiber = fiber.memoizedState;
    fiber = fiber !== null ? fiber.dehydrated : null;
    if (!fiber)
      throw Error(formatProdErrorMessage2(317));
    nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
  } else if (tag === 31) {
    fiber = fiber.memoizedState;
    fiber = fiber !== null ? fiber.dehydrated : null;
    if (!fiber)
      throw Error(formatProdErrorMessage2(317));
    nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
  } else
    tag === 27 ? (tag = nextHydratableInstance, isSingletonScope(fiber.type) ? (fiber = previousHydratableOnEnteringScopedSingleton, previousHydratableOnEnteringScopedSingleton = null, nextHydratableInstance = fiber) : nextHydratableInstance = tag) : nextHydratableInstance = hydrationParentFiber ? getNextHydratable(fiber.stateNode.nextSibling) : null;
  return true;
}
function resetHydrationState() {
  nextHydratableInstance = hydrationParentFiber = null;
  isHydrating = false;
}
function upgradeHydrationErrorsToRecoverable() {
  var queuedErrors = hydrationErrors;
  queuedErrors !== null && (workInProgressRootRecoverableErrors === null ? workInProgressRootRecoverableErrors = queuedErrors : workInProgressRootRecoverableErrors.push.apply(workInProgressRootRecoverableErrors, queuedErrors), hydrationErrors = null);
  return queuedErrors;
}
function queueHydrationError(error) {
  hydrationErrors === null ? hydrationErrors = [error] : hydrationErrors.push(error);
}
function pushProvider(providerFiber, context, nextValue) {
  push2(valueCursor, context._currentValue);
  context._currentValue = nextValue;
}
function popProvider(context) {
  context._currentValue = valueCursor.current;
  pop2(valueCursor);
}
function scheduleContextWorkOnParentPath(parent, renderLanes, propagationRoot) {
  for (;parent !== null; ) {
    var alternate = parent.alternate;
    (parent.childLanes & renderLanes) !== renderLanes ? (parent.childLanes |= renderLanes, alternate !== null && (alternate.childLanes |= renderLanes)) : alternate !== null && (alternate.childLanes & renderLanes) !== renderLanes && (alternate.childLanes |= renderLanes);
    if (parent === propagationRoot)
      break;
    parent = parent.return;
  }
}
function propagateContextChanges(workInProgress, contexts, renderLanes, forcePropagateEntireTree) {
  var fiber = workInProgress.child;
  fiber !== null && (fiber.return = workInProgress);
  for (;fiber !== null; ) {
    var list = fiber.dependencies;
    if (list !== null) {
      var nextFiber = fiber.child;
      list = list.firstContext;
      a:
        for (;list !== null; ) {
          var dependency = list;
          list = fiber;
          for (var i = 0;i < contexts.length; i++)
            if (dependency.context === contexts[i]) {
              list.lanes |= renderLanes;
              dependency = list.alternate;
              dependency !== null && (dependency.lanes |= renderLanes);
              scheduleContextWorkOnParentPath(list.return, renderLanes, workInProgress);
              forcePropagateEntireTree || (nextFiber = null);
              break a;
            }
          list = dependency.next;
        }
    } else if (fiber.tag === 18) {
      nextFiber = fiber.return;
      if (nextFiber === null)
        throw Error(formatProdErrorMessage2(341));
      nextFiber.lanes |= renderLanes;
      list = nextFiber.alternate;
      list !== null && (list.lanes |= renderLanes);
      scheduleContextWorkOnParentPath(nextFiber, renderLanes, workInProgress);
      nextFiber = null;
    } else
      nextFiber = fiber.child;
    if (nextFiber !== null)
      nextFiber.return = fiber;
    else
      for (nextFiber = fiber;nextFiber !== null; ) {
        if (nextFiber === workInProgress) {
          nextFiber = null;
          break;
        }
        fiber = nextFiber.sibling;
        if (fiber !== null) {
          fiber.return = nextFiber.return;
          nextFiber = fiber;
          break;
        }
        nextFiber = nextFiber.return;
      }
    fiber = nextFiber;
  }
}
function propagateParentContextChanges(current, workInProgress, renderLanes, forcePropagateEntireTree) {
  current = null;
  for (var parent = workInProgress, isInsidePropagationBailout = false;parent !== null; ) {
    if (!isInsidePropagationBailout) {
      if ((parent.flags & 524288) !== 0)
        isInsidePropagationBailout = true;
      else if ((parent.flags & 262144) !== 0)
        break;
    }
    if (parent.tag === 10) {
      var currentParent = parent.alternate;
      if (currentParent === null)
        throw Error(formatProdErrorMessage2(387));
      currentParent = currentParent.memoizedProps;
      if (currentParent !== null) {
        var context = parent.type;
        objectIs(parent.pendingProps.value, currentParent.value) || (current !== null ? current.push(context) : current = [context]);
      }
    } else if (parent === hostTransitionProviderCursor.current) {
      currentParent = parent.alternate;
      if (currentParent === null)
        throw Error(formatProdErrorMessage2(387));
      currentParent.memoizedState.memoizedState !== parent.memoizedState.memoizedState && (current !== null ? current.push(HostTransitionContext) : current = [HostTransitionContext]);
    }
    parent = parent.return;
  }
  current !== null && propagateContextChanges(workInProgress, current, renderLanes, forcePropagateEntireTree);
  workInProgress.flags |= 262144;
}
function checkIfContextChanged(currentDependencies) {
  for (currentDependencies = currentDependencies.firstContext;currentDependencies !== null; ) {
    if (!objectIs(currentDependencies.context._currentValue, currentDependencies.memoizedValue))
      return true;
    currentDependencies = currentDependencies.next;
  }
  return false;
}
function prepareToReadContext(workInProgress) {
  currentlyRenderingFiber$1 = workInProgress;
  lastContextDependency = null;
  workInProgress = workInProgress.dependencies;
  workInProgress !== null && (workInProgress.firstContext = null);
}
function readContext(context) {
  return readContextForConsumer(currentlyRenderingFiber$1, context);
}
function readContextDuringReconciliation(consumer, context) {
  currentlyRenderingFiber$1 === null && prepareToReadContext(consumer);
  return readContextForConsumer(consumer, context);
}
function readContextForConsumer(consumer, context) {
  var value = context._currentValue;
  context = { context, memoizedValue: value, next: null };
  if (lastContextDependency === null) {
    if (consumer === null)
      throw Error(formatProdErrorMessage2(308));
    lastContextDependency = context;
    consumer.dependencies = { lanes: 0, firstContext: context };
    consumer.flags |= 524288;
  } else
    lastContextDependency = lastContextDependency.next = context;
  return value;
}
function createCache() {
  return {
    controller: new AbortControllerLocal,
    data: new Map,
    refCount: 0
  };
}
function releaseCache(cache) {
  cache.refCount--;
  cache.refCount === 0 && scheduleCallback$2(NormalPriority, function() {
    cache.controller.abort();
  });
}
function entangleAsyncAction(transition, thenable) {
  if (currentEntangledListeners === null) {
    var entangledListeners = currentEntangledListeners = [];
    currentEntangledPendingCount = 0;
    currentEntangledLane = requestTransitionLane();
    currentEntangledActionThenable = {
      status: "pending",
      value: undefined,
      then: function(resolve) {
        entangledListeners.push(resolve);
      }
    };
  }
  currentEntangledPendingCount++;
  thenable.then(pingEngtangledActionScope, pingEngtangledActionScope);
  return thenable;
}
function pingEngtangledActionScope() {
  if (--currentEntangledPendingCount === 0 && currentEntangledListeners !== null) {
    currentEntangledActionThenable !== null && (currentEntangledActionThenable.status = "fulfilled");
    var listeners = currentEntangledListeners;
    currentEntangledListeners = null;
    currentEntangledLane = 0;
    currentEntangledActionThenable = null;
    for (var i = 0;i < listeners.length; i++)
      (0, listeners[i])();
  }
}
function chainThenableValue(thenable, result) {
  var listeners = [], thenableWithOverride = {
    status: "pending",
    value: null,
    reason: null,
    then: function(resolve) {
      listeners.push(resolve);
    }
  };
  thenable.then(function() {
    thenableWithOverride.status = "fulfilled";
    thenableWithOverride.value = result;
    for (var i = 0;i < listeners.length; i++)
      (0, listeners[i])(result);
  }, function(error) {
    thenableWithOverride.status = "rejected";
    thenableWithOverride.reason = error;
    for (error = 0;error < listeners.length; error++)
      (0, listeners[error])(undefined);
  });
  return thenableWithOverride;
}
function peekCacheFromPool() {
  var cacheResumedFromPreviousRender = resumedCache.current;
  return cacheResumedFromPreviousRender !== null ? cacheResumedFromPreviousRender : workInProgressRoot.pooledCache;
}
function pushTransition(offscreenWorkInProgress, prevCachePool) {
  prevCachePool === null ? push2(resumedCache, resumedCache.current) : push2(resumedCache, prevCachePool.pool);
}
function getSuspendedCache() {
  var cacheFromPool = peekCacheFromPool();
  return cacheFromPool === null ? null : { parent: CacheContext._currentValue, pool: cacheFromPool };
}
function isThenableResolved(thenable) {
  thenable = thenable.status;
  return thenable === "fulfilled" || thenable === "rejected";
}
function trackUsedThenable(thenableState, thenable, index) {
  index = thenableState[index];
  index === undefined ? thenableState.push(thenable) : index !== thenable && (thenable.then(noop$1, noop$1), thenable = index);
  switch (thenable.status) {
    case "fulfilled":
      return thenable.value;
    case "rejected":
      throw thenableState = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState), thenableState;
    default:
      if (typeof thenable.status === "string")
        thenable.then(noop$1, noop$1);
      else {
        thenableState = workInProgressRoot;
        if (thenableState !== null && 100 < thenableState.shellSuspendCounter)
          throw Error(formatProdErrorMessage2(482));
        thenableState = thenable;
        thenableState.status = "pending";
        thenableState.then(function(fulfilledValue) {
          if (thenable.status === "pending") {
            var fulfilledThenable = thenable;
            fulfilledThenable.status = "fulfilled";
            fulfilledThenable.value = fulfilledValue;
          }
        }, function(error) {
          if (thenable.status === "pending") {
            var rejectedThenable = thenable;
            rejectedThenable.status = "rejected";
            rejectedThenable.reason = error;
          }
        });
      }
      switch (thenable.status) {
        case "fulfilled":
          return thenable.value;
        case "rejected":
          throw thenableState = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState), thenableState;
      }
      suspendedThenable = thenable;
      throw SuspenseException;
  }
}
function resolveLazy(lazyType) {
  try {
    var init = lazyType._init;
    return init(lazyType._payload);
  } catch (x) {
    if (x !== null && typeof x === "object" && typeof x.then === "function")
      throw suspendedThenable = x, SuspenseException;
    throw x;
  }
}
function getSuspendedThenable() {
  if (suspendedThenable === null)
    throw Error(formatProdErrorMessage2(459));
  var thenable = suspendedThenable;
  suspendedThenable = null;
  return thenable;
}
function checkIfUseWrappedInAsyncCatch(rejectedReason) {
  if (rejectedReason === SuspenseException || rejectedReason === SuspenseActionException)
    throw Error(formatProdErrorMessage2(483));
}
function unwrapThenable(thenable) {
  var index = thenableIndexCounter$1;
  thenableIndexCounter$1 += 1;
  thenableState$1 === null && (thenableState$1 = []);
  return trackUsedThenable(thenableState$1, thenable, index);
}
function coerceRef(workInProgress, element) {
  element = element.props.ref;
  workInProgress.ref = element !== undefined ? element : null;
}
function throwOnInvalidObjectTypeImpl(returnFiber, newChild) {
  if (newChild.$$typeof === REACT_LEGACY_ELEMENT_TYPE)
    throw Error(formatProdErrorMessage2(525));
  returnFiber = Object.prototype.toString.call(newChild);
  throw Error(formatProdErrorMessage2(31, returnFiber === "[object Object]" ? "object with keys {" + Object.keys(newChild).join(", ") + "}" : returnFiber));
}
function createChildReconciler(shouldTrackSideEffects) {
  function deleteChild(returnFiber, childToDelete) {
    if (shouldTrackSideEffects) {
      var deletions = returnFiber.deletions;
      deletions === null ? (returnFiber.deletions = [childToDelete], returnFiber.flags |= 16) : deletions.push(childToDelete);
    }
  }
  function deleteRemainingChildren(returnFiber, currentFirstChild) {
    if (!shouldTrackSideEffects)
      return null;
    for (;currentFirstChild !== null; )
      deleteChild(returnFiber, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
    return null;
  }
  function mapRemainingChildren(currentFirstChild) {
    for (var existingChildren = new Map;currentFirstChild !== null; )
      currentFirstChild.key !== null ? existingChildren.set(currentFirstChild.key, currentFirstChild) : existingChildren.set(currentFirstChild.index, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
    return existingChildren;
  }
  function useFiber(fiber, pendingProps) {
    fiber = createWorkInProgress(fiber, pendingProps);
    fiber.index = 0;
    fiber.sibling = null;
    return fiber;
  }
  function placeChild(newFiber, lastPlacedIndex, newIndex) {
    newFiber.index = newIndex;
    if (!shouldTrackSideEffects)
      return newFiber.flags |= 1048576, lastPlacedIndex;
    newIndex = newFiber.alternate;
    if (newIndex !== null)
      return newIndex = newIndex.index, newIndex < lastPlacedIndex ? (newFiber.flags |= 67108866, lastPlacedIndex) : newIndex;
    newFiber.flags |= 67108866;
    return lastPlacedIndex;
  }
  function placeSingleChild(newFiber) {
    shouldTrackSideEffects && newFiber.alternate === null && (newFiber.flags |= 67108866);
    return newFiber;
  }
  function updateTextNode(returnFiber, current, textContent, lanes) {
    if (current === null || current.tag !== 6)
      return current = createFiberFromText(textContent, returnFiber.mode, lanes), current.return = returnFiber, current;
    current = useFiber(current, textContent);
    current.return = returnFiber;
    return current;
  }
  function updateElement(returnFiber, current, element, lanes) {
    var elementType = element.type;
    if (elementType === REACT_FRAGMENT_TYPE)
      return updateFragment(returnFiber, current, element.props.children, lanes, element.key);
    if (current !== null && (current.elementType === elementType || typeof elementType === "object" && elementType !== null && elementType.$$typeof === REACT_LAZY_TYPE && resolveLazy(elementType) === current.type))
      return current = useFiber(current, element.props), coerceRef(current, element), current.return = returnFiber, current;
    current = createFiberFromTypeAndProps(element.type, element.key, element.props, null, returnFiber.mode, lanes);
    coerceRef(current, element);
    current.return = returnFiber;
    return current;
  }
  function updatePortal(returnFiber, current, portal, lanes) {
    if (current === null || current.tag !== 4 || current.stateNode.containerInfo !== portal.containerInfo || current.stateNode.implementation !== portal.implementation)
      return current = createFiberFromPortal(portal, returnFiber.mode, lanes), current.return = returnFiber, current;
    current = useFiber(current, portal.children || []);
    current.return = returnFiber;
    return current;
  }
  function updateFragment(returnFiber, current, fragment, lanes, key) {
    if (current === null || current.tag !== 7)
      return current = createFiberFromFragment(fragment, returnFiber.mode, lanes, key), current.return = returnFiber, current;
    current = useFiber(current, fragment);
    current.return = returnFiber;
    return current;
  }
  function createChild(returnFiber, newChild, lanes) {
    if (typeof newChild === "string" && newChild !== "" || typeof newChild === "number" || typeof newChild === "bigint")
      return newChild = createFiberFromText("" + newChild, returnFiber.mode, lanes), newChild.return = returnFiber, newChild;
    if (typeof newChild === "object" && newChild !== null) {
      switch (newChild.$$typeof) {
        case REACT_ELEMENT_TYPE:
          return lanes = createFiberFromTypeAndProps(newChild.type, newChild.key, newChild.props, null, returnFiber.mode, lanes), coerceRef(lanes, newChild), lanes.return = returnFiber, lanes;
        case REACT_PORTAL_TYPE2:
          return newChild = createFiberFromPortal(newChild, returnFiber.mode, lanes), newChild.return = returnFiber, newChild;
        case REACT_LAZY_TYPE:
          return newChild = resolveLazy(newChild), createChild(returnFiber, newChild, lanes);
      }
      if (isArrayImpl(newChild) || getIteratorFn(newChild))
        return newChild = createFiberFromFragment(newChild, returnFiber.mode, lanes, null), newChild.return = returnFiber, newChild;
      if (typeof newChild.then === "function")
        return createChild(returnFiber, unwrapThenable(newChild), lanes);
      if (newChild.$$typeof === REACT_CONTEXT_TYPE)
        return createChild(returnFiber, readContextDuringReconciliation(returnFiber, newChild), lanes);
      throwOnInvalidObjectTypeImpl(returnFiber, newChild);
    }
    return null;
  }
  function updateSlot(returnFiber, oldFiber, newChild, lanes) {
    var key = oldFiber !== null ? oldFiber.key : null;
    if (typeof newChild === "string" && newChild !== "" || typeof newChild === "number" || typeof newChild === "bigint")
      return key !== null ? null : updateTextNode(returnFiber, oldFiber, "" + newChild, lanes);
    if (typeof newChild === "object" && newChild !== null) {
      switch (newChild.$$typeof) {
        case REACT_ELEMENT_TYPE:
          return newChild.key === key ? updateElement(returnFiber, oldFiber, newChild, lanes) : null;
        case REACT_PORTAL_TYPE2:
          return newChild.key === key ? updatePortal(returnFiber, oldFiber, newChild, lanes) : null;
        case REACT_LAZY_TYPE:
          return newChild = resolveLazy(newChild), updateSlot(returnFiber, oldFiber, newChild, lanes);
      }
      if (isArrayImpl(newChild) || getIteratorFn(newChild))
        return key !== null ? null : updateFragment(returnFiber, oldFiber, newChild, lanes, null);
      if (typeof newChild.then === "function")
        return updateSlot(returnFiber, oldFiber, unwrapThenable(newChild), lanes);
      if (newChild.$$typeof === REACT_CONTEXT_TYPE)
        return updateSlot(returnFiber, oldFiber, readContextDuringReconciliation(returnFiber, newChild), lanes);
      throwOnInvalidObjectTypeImpl(returnFiber, newChild);
    }
    return null;
  }
  function updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes) {
    if (typeof newChild === "string" && newChild !== "" || typeof newChild === "number" || typeof newChild === "bigint")
      return existingChildren = existingChildren.get(newIdx) || null, updateTextNode(returnFiber, existingChildren, "" + newChild, lanes);
    if (typeof newChild === "object" && newChild !== null) {
      switch (newChild.$$typeof) {
        case REACT_ELEMENT_TYPE:
          return existingChildren = existingChildren.get(newChild.key === null ? newIdx : newChild.key) || null, updateElement(returnFiber, existingChildren, newChild, lanes);
        case REACT_PORTAL_TYPE2:
          return existingChildren = existingChildren.get(newChild.key === null ? newIdx : newChild.key) || null, updatePortal(returnFiber, existingChildren, newChild, lanes);
        case REACT_LAZY_TYPE:
          return newChild = resolveLazy(newChild), updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes);
      }
      if (isArrayImpl(newChild) || getIteratorFn(newChild))
        return existingChildren = existingChildren.get(newIdx) || null, updateFragment(returnFiber, existingChildren, newChild, lanes, null);
      if (typeof newChild.then === "function")
        return updateFromMap(existingChildren, returnFiber, newIdx, unwrapThenable(newChild), lanes);
      if (newChild.$$typeof === REACT_CONTEXT_TYPE)
        return updateFromMap(existingChildren, returnFiber, newIdx, readContextDuringReconciliation(returnFiber, newChild), lanes);
      throwOnInvalidObjectTypeImpl(returnFiber, newChild);
    }
    return null;
  }
  function reconcileChildrenArray(returnFiber, currentFirstChild, newChildren, lanes) {
    for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null;oldFiber !== null && newIdx < newChildren.length; newIdx++) {
      oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
      var newFiber = updateSlot(returnFiber, oldFiber, newChildren[newIdx], lanes);
      if (newFiber === null) {
        oldFiber === null && (oldFiber = nextOldFiber);
        break;
      }
      shouldTrackSideEffects && oldFiber && newFiber.alternate === null && deleteChild(returnFiber, oldFiber);
      currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
      previousNewFiber === null ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
      previousNewFiber = newFiber;
      oldFiber = nextOldFiber;
    }
    if (newIdx === newChildren.length)
      return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
    if (oldFiber === null) {
      for (;newIdx < newChildren.length; newIdx++)
        oldFiber = createChild(returnFiber, newChildren[newIdx], lanes), oldFiber !== null && (currentFirstChild = placeChild(oldFiber, currentFirstChild, newIdx), previousNewFiber === null ? resultingFirstChild = oldFiber : previousNewFiber.sibling = oldFiber, previousNewFiber = oldFiber);
      isHydrating && pushTreeFork(returnFiber, newIdx);
      return resultingFirstChild;
    }
    for (oldFiber = mapRemainingChildren(oldFiber);newIdx < newChildren.length; newIdx++)
      nextOldFiber = updateFromMap(oldFiber, returnFiber, newIdx, newChildren[newIdx], lanes), nextOldFiber !== null && (shouldTrackSideEffects && nextOldFiber.alternate !== null && oldFiber.delete(nextOldFiber.key === null ? newIdx : nextOldFiber.key), currentFirstChild = placeChild(nextOldFiber, currentFirstChild, newIdx), previousNewFiber === null ? resultingFirstChild = nextOldFiber : previousNewFiber.sibling = nextOldFiber, previousNewFiber = nextOldFiber);
    shouldTrackSideEffects && oldFiber.forEach(function(child) {
      return deleteChild(returnFiber, child);
    });
    isHydrating && pushTreeFork(returnFiber, newIdx);
    return resultingFirstChild;
  }
  function reconcileChildrenIterator(returnFiber, currentFirstChild, newChildren, lanes) {
    if (newChildren == null)
      throw Error(formatProdErrorMessage2(151));
    for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null, step = newChildren.next();oldFiber !== null && !step.done; newIdx++, step = newChildren.next()) {
      oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
      var newFiber = updateSlot(returnFiber, oldFiber, step.value, lanes);
      if (newFiber === null) {
        oldFiber === null && (oldFiber = nextOldFiber);
        break;
      }
      shouldTrackSideEffects && oldFiber && newFiber.alternate === null && deleteChild(returnFiber, oldFiber);
      currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx);
      previousNewFiber === null ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber;
      previousNewFiber = newFiber;
      oldFiber = nextOldFiber;
    }
    if (step.done)
      return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
    if (oldFiber === null) {
      for (;!step.done; newIdx++, step = newChildren.next())
        step = createChild(returnFiber, step.value, lanes), step !== null && (currentFirstChild = placeChild(step, currentFirstChild, newIdx), previousNewFiber === null ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
      isHydrating && pushTreeFork(returnFiber, newIdx);
      return resultingFirstChild;
    }
    for (oldFiber = mapRemainingChildren(oldFiber);!step.done; newIdx++, step = newChildren.next())
      step = updateFromMap(oldFiber, returnFiber, newIdx, step.value, lanes), step !== null && (shouldTrackSideEffects && step.alternate !== null && oldFiber.delete(step.key === null ? newIdx : step.key), currentFirstChild = placeChild(step, currentFirstChild, newIdx), previousNewFiber === null ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
    shouldTrackSideEffects && oldFiber.forEach(function(child) {
      return deleteChild(returnFiber, child);
    });
    isHydrating && pushTreeFork(returnFiber, newIdx);
    return resultingFirstChild;
  }
  function reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes) {
    typeof newChild === "object" && newChild !== null && newChild.type === REACT_FRAGMENT_TYPE && newChild.key === null && (newChild = newChild.props.children);
    if (typeof newChild === "object" && newChild !== null) {
      switch (newChild.$$typeof) {
        case REACT_ELEMENT_TYPE:
          a: {
            for (var key = newChild.key;currentFirstChild !== null; ) {
              if (currentFirstChild.key === key) {
                key = newChild.type;
                if (key === REACT_FRAGMENT_TYPE) {
                  if (currentFirstChild.tag === 7) {
                    deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
                    lanes = useFiber(currentFirstChild, newChild.props.children);
                    lanes.return = returnFiber;
                    returnFiber = lanes;
                    break a;
                  }
                } else if (currentFirstChild.elementType === key || typeof key === "object" && key !== null && key.$$typeof === REACT_LAZY_TYPE && resolveLazy(key) === currentFirstChild.type) {
                  deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
                  lanes = useFiber(currentFirstChild, newChild.props);
                  coerceRef(lanes, newChild);
                  lanes.return = returnFiber;
                  returnFiber = lanes;
                  break a;
                }
                deleteRemainingChildren(returnFiber, currentFirstChild);
                break;
              } else
                deleteChild(returnFiber, currentFirstChild);
              currentFirstChild = currentFirstChild.sibling;
            }
            newChild.type === REACT_FRAGMENT_TYPE ? (lanes = createFiberFromFragment(newChild.props.children, returnFiber.mode, lanes, newChild.key), lanes.return = returnFiber, returnFiber = lanes) : (lanes = createFiberFromTypeAndProps(newChild.type, newChild.key, newChild.props, null, returnFiber.mode, lanes), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes);
          }
          return placeSingleChild(returnFiber);
        case REACT_PORTAL_TYPE2:
          a: {
            for (key = newChild.key;currentFirstChild !== null; ) {
              if (currentFirstChild.key === key)
                if (currentFirstChild.tag === 4 && currentFirstChild.stateNode.containerInfo === newChild.containerInfo && currentFirstChild.stateNode.implementation === newChild.implementation) {
                  deleteRemainingChildren(returnFiber, currentFirstChild.sibling);
                  lanes = useFiber(currentFirstChild, newChild.children || []);
                  lanes.return = returnFiber;
                  returnFiber = lanes;
                  break a;
                } else {
                  deleteRemainingChildren(returnFiber, currentFirstChild);
                  break;
                }
              else
                deleteChild(returnFiber, currentFirstChild);
              currentFirstChild = currentFirstChild.sibling;
            }
            lanes = createFiberFromPortal(newChild, returnFiber.mode, lanes);
            lanes.return = returnFiber;
            returnFiber = lanes;
          }
          return placeSingleChild(returnFiber);
        case REACT_LAZY_TYPE:
          return newChild = resolveLazy(newChild), reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes);
      }
      if (isArrayImpl(newChild))
        return reconcileChildrenArray(returnFiber, currentFirstChild, newChild, lanes);
      if (getIteratorFn(newChild)) {
        key = getIteratorFn(newChild);
        if (typeof key !== "function")
          throw Error(formatProdErrorMessage2(150));
        newChild = key.call(newChild);
        return reconcileChildrenIterator(returnFiber, currentFirstChild, newChild, lanes);
      }
      if (typeof newChild.then === "function")
        return reconcileChildFibersImpl(returnFiber, currentFirstChild, unwrapThenable(newChild), lanes);
      if (newChild.$$typeof === REACT_CONTEXT_TYPE)
        return reconcileChildFibersImpl(returnFiber, currentFirstChild, readContextDuringReconciliation(returnFiber, newChild), lanes);
      throwOnInvalidObjectTypeImpl(returnFiber, newChild);
    }
    return typeof newChild === "string" && newChild !== "" || typeof newChild === "number" || typeof newChild === "bigint" ? (newChild = "" + newChild, currentFirstChild !== null && currentFirstChild.tag === 6 ? (deleteRemainingChildren(returnFiber, currentFirstChild.sibling), lanes = useFiber(currentFirstChild, newChild), lanes.return = returnFiber, returnFiber = lanes) : (deleteRemainingChildren(returnFiber, currentFirstChild), lanes = createFiberFromText(newChild, returnFiber.mode, lanes), lanes.return = returnFiber, returnFiber = lanes), placeSingleChild(returnFiber)) : deleteRemainingChildren(returnFiber, currentFirstChild);
  }
  return function(returnFiber, currentFirstChild, newChild, lanes) {
    try {
      thenableIndexCounter$1 = 0;
      var firstChildFiber = reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes);
      thenableState$1 = null;
      return firstChildFiber;
    } catch (x) {
      if (x === SuspenseException || x === SuspenseActionException)
        throw x;
      var fiber = createFiberImplClass(29, x, null, returnFiber.mode);
      fiber.lanes = lanes;
      fiber.return = returnFiber;
      return fiber;
    } finally {}
  };
}
function initializeUpdateQueue(fiber) {
  fiber.updateQueue = {
    baseState: fiber.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, lanes: 0, hiddenCallbacks: null },
    callbacks: null
  };
}
function cloneUpdateQueue(current, workInProgress) {
  current = current.updateQueue;
  workInProgress.updateQueue === current && (workInProgress.updateQueue = {
    baseState: current.baseState,
    firstBaseUpdate: current.firstBaseUpdate,
    lastBaseUpdate: current.lastBaseUpdate,
    shared: current.shared,
    callbacks: null
  });
}
function createUpdate(lane) {
  return { lane, tag: 0, payload: null, callback: null, next: null };
}
function enqueueUpdate(fiber, update, lane) {
  var updateQueue = fiber.updateQueue;
  if (updateQueue === null)
    return null;
  updateQueue = updateQueue.shared;
  if ((executionContext & 2) !== 0) {
    var pending = updateQueue.pending;
    pending === null ? update.next = update : (update.next = pending.next, pending.next = update);
    updateQueue.pending = update;
    update = getRootForUpdatedFiber(fiber);
    markUpdateLaneFromFiberToRoot(fiber, null, lane);
    return update;
  }
  enqueueUpdate$1(fiber, updateQueue, update, lane);
  return getRootForUpdatedFiber(fiber);
}
function entangleTransitions(root, fiber, lane) {
  fiber = fiber.updateQueue;
  if (fiber !== null && (fiber = fiber.shared, (lane & 4194048) !== 0)) {
    var queueLanes = fiber.lanes;
    queueLanes &= root.pendingLanes;
    lane |= queueLanes;
    fiber.lanes = lane;
    markRootEntangled(root, lane);
  }
}
function enqueueCapturedUpdate(workInProgress, capturedUpdate) {
  var queue = workInProgress.updateQueue, current = workInProgress.alternate;
  if (current !== null && (current = current.updateQueue, queue === current)) {
    var newFirst = null, newLast = null;
    queue = queue.firstBaseUpdate;
    if (queue !== null) {
      do {
        var clone = {
          lane: queue.lane,
          tag: queue.tag,
          payload: queue.payload,
          callback: null,
          next: null
        };
        newLast === null ? newFirst = newLast = clone : newLast = newLast.next = clone;
        queue = queue.next;
      } while (queue !== null);
      newLast === null ? newFirst = newLast = capturedUpdate : newLast = newLast.next = capturedUpdate;
    } else
      newFirst = newLast = capturedUpdate;
    queue = {
      baseState: current.baseState,
      firstBaseUpdate: newFirst,
      lastBaseUpdate: newLast,
      shared: current.shared,
      callbacks: current.callbacks
    };
    workInProgress.updateQueue = queue;
    return;
  }
  workInProgress = queue.lastBaseUpdate;
  workInProgress === null ? queue.firstBaseUpdate = capturedUpdate : workInProgress.next = capturedUpdate;
  queue.lastBaseUpdate = capturedUpdate;
}
function suspendIfUpdateReadFromEntangledAsyncAction() {
  if (didReadFromEntangledAsyncAction) {
    var entangledActionThenable = currentEntangledActionThenable;
    if (entangledActionThenable !== null)
      throw entangledActionThenable;
  }
}
function processUpdateQueue(workInProgress$jscomp$0, props, instance$jscomp$0, renderLanes) {
  didReadFromEntangledAsyncAction = false;
  var queue = workInProgress$jscomp$0.updateQueue;
  hasForceUpdate = false;
  var { firstBaseUpdate, lastBaseUpdate } = queue, pendingQueue = queue.shared.pending;
  if (pendingQueue !== null) {
    queue.shared.pending = null;
    var lastPendingUpdate = pendingQueue, firstPendingUpdate = lastPendingUpdate.next;
    lastPendingUpdate.next = null;
    lastBaseUpdate === null ? firstBaseUpdate = firstPendingUpdate : lastBaseUpdate.next = firstPendingUpdate;
    lastBaseUpdate = lastPendingUpdate;
    var current = workInProgress$jscomp$0.alternate;
    current !== null && (current = current.updateQueue, pendingQueue = current.lastBaseUpdate, pendingQueue !== lastBaseUpdate && (pendingQueue === null ? current.firstBaseUpdate = firstPendingUpdate : pendingQueue.next = firstPendingUpdate, current.lastBaseUpdate = lastPendingUpdate));
  }
  if (firstBaseUpdate !== null) {
    var newState = queue.baseState;
    lastBaseUpdate = 0;
    current = firstPendingUpdate = lastPendingUpdate = null;
    pendingQueue = firstBaseUpdate;
    do {
      var updateLane = pendingQueue.lane & -536870913, isHiddenUpdate = updateLane !== pendingQueue.lane;
      if (isHiddenUpdate ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
        updateLane !== 0 && updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction = true);
        current !== null && (current = current.next = {
          lane: 0,
          tag: pendingQueue.tag,
          payload: pendingQueue.payload,
          callback: null,
          next: null
        });
        a: {
          var workInProgress = workInProgress$jscomp$0, update = pendingQueue;
          updateLane = props;
          var instance = instance$jscomp$0;
          switch (update.tag) {
            case 1:
              workInProgress = update.payload;
              if (typeof workInProgress === "function") {
                newState = workInProgress.call(instance, newState, updateLane);
                break a;
              }
              newState = workInProgress;
              break a;
            case 3:
              workInProgress.flags = workInProgress.flags & -65537 | 128;
            case 0:
              workInProgress = update.payload;
              updateLane = typeof workInProgress === "function" ? workInProgress.call(instance, newState, updateLane) : workInProgress;
              if (updateLane === null || updateLane === undefined)
                break a;
              newState = assign({}, newState, updateLane);
              break a;
            case 2:
              hasForceUpdate = true;
          }
        }
        updateLane = pendingQueue.callback;
        updateLane !== null && (workInProgress$jscomp$0.flags |= 64, isHiddenUpdate && (workInProgress$jscomp$0.flags |= 8192), isHiddenUpdate = queue.callbacks, isHiddenUpdate === null ? queue.callbacks = [updateLane] : isHiddenUpdate.push(updateLane));
      } else
        isHiddenUpdate = {
          lane: updateLane,
          tag: pendingQueue.tag,
          payload: pendingQueue.payload,
          callback: pendingQueue.callback,
          next: null
        }, current === null ? (firstPendingUpdate = current = isHiddenUpdate, lastPendingUpdate = newState) : current = current.next = isHiddenUpdate, lastBaseUpdate |= updateLane;
      pendingQueue = pendingQueue.next;
      if (pendingQueue === null)
        if (pendingQueue = queue.shared.pending, pendingQueue === null)
          break;
        else
          isHiddenUpdate = pendingQueue, pendingQueue = isHiddenUpdate.next, isHiddenUpdate.next = null, queue.lastBaseUpdate = isHiddenUpdate, queue.shared.pending = null;
    } while (1);
    current === null && (lastPendingUpdate = newState);
    queue.baseState = lastPendingUpdate;
    queue.firstBaseUpdate = firstPendingUpdate;
    queue.lastBaseUpdate = current;
    firstBaseUpdate === null && (queue.shared.lanes = 0);
    workInProgressRootSkippedLanes |= lastBaseUpdate;
    workInProgress$jscomp$0.lanes = lastBaseUpdate;
    workInProgress$jscomp$0.memoizedState = newState;
  }
}
function callCallback(callback, context) {
  if (typeof callback !== "function")
    throw Error(formatProdErrorMessage2(191, callback));
  callback.call(context);
}
function commitCallbacks(updateQueue, context) {
  var callbacks = updateQueue.callbacks;
  if (callbacks !== null)
    for (updateQueue.callbacks = null, updateQueue = 0;updateQueue < callbacks.length; updateQueue++)
      callCallback(callbacks[updateQueue], context);
}
function pushHiddenContext(fiber, context) {
  fiber = entangledRenderLanes;
  push2(prevEntangledRenderLanesCursor, fiber);
  push2(currentTreeHiddenStackCursor, context);
  entangledRenderLanes = fiber | context.baseLanes;
}
function reuseHiddenContextOnStack() {
  push2(prevEntangledRenderLanesCursor, entangledRenderLanes);
  push2(currentTreeHiddenStackCursor, currentTreeHiddenStackCursor.current);
}
function popHiddenContext() {
  entangledRenderLanes = prevEntangledRenderLanesCursor.current;
  pop2(currentTreeHiddenStackCursor);
  pop2(prevEntangledRenderLanesCursor);
}
function pushPrimaryTreeSuspenseHandler(handler) {
  var current = handler.alternate;
  push2(suspenseStackCursor, suspenseStackCursor.current & 1);
  push2(suspenseHandlerStackCursor, handler);
  shellBoundary === null && (current === null || currentTreeHiddenStackCursor.current !== null ? shellBoundary = handler : current.memoizedState !== null && (shellBoundary = handler));
}
function pushDehydratedActivitySuspenseHandler(fiber) {
  push2(suspenseStackCursor, suspenseStackCursor.current);
  push2(suspenseHandlerStackCursor, fiber);
  shellBoundary === null && (shellBoundary = fiber);
}
function pushOffscreenSuspenseHandler(fiber) {
  fiber.tag === 22 ? (push2(suspenseStackCursor, suspenseStackCursor.current), push2(suspenseHandlerStackCursor, fiber), shellBoundary === null && (shellBoundary = fiber)) : reuseSuspenseHandlerOnStack(fiber);
}
function reuseSuspenseHandlerOnStack() {
  push2(suspenseStackCursor, suspenseStackCursor.current);
  push2(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
}
function popSuspenseHandler(fiber) {
  pop2(suspenseHandlerStackCursor);
  shellBoundary === fiber && (shellBoundary = null);
  pop2(suspenseStackCursor);
}
function findFirstSuspended(row) {
  for (var node = row;node !== null; ) {
    if (node.tag === 13) {
      var state = node.memoizedState;
      if (state !== null && (state = state.dehydrated, state === null || isSuspenseInstancePending(state) || isSuspenseInstanceFallback(state)))
        return node;
    } else if (node.tag === 19 && (node.memoizedProps.revealOrder === "forwards" || node.memoizedProps.revealOrder === "backwards" || node.memoizedProps.revealOrder === "unstable_legacy-backwards" || node.memoizedProps.revealOrder === "together")) {
      if ((node.flags & 128) !== 0)
        return node;
    } else if (node.child !== null) {
      node.child.return = node;
      node = node.child;
      continue;
    }
    if (node === row)
      break;
    for (;node.sibling === null; ) {
      if (node.return === null || node.return === row)
        return null;
      node = node.return;
    }
    node.sibling.return = node.return;
    node = node.sibling;
  }
  return null;
}
function throwInvalidHookError() {
  throw Error(formatProdErrorMessage2(321));
}
function areHookInputsEqual(nextDeps, prevDeps) {
  if (prevDeps === null)
    return false;
  for (var i = 0;i < prevDeps.length && i < nextDeps.length; i++)
    if (!objectIs(nextDeps[i], prevDeps[i]))
      return false;
  return true;
}
function renderWithHooks(current, workInProgress, Component, props, secondArg, nextRenderLanes) {
  renderLanes = nextRenderLanes;
  currentlyRenderingFiber = workInProgress;
  workInProgress.memoizedState = null;
  workInProgress.updateQueue = null;
  workInProgress.lanes = 0;
  ReactSharedInternals2.H = current === null || current.memoizedState === null ? HooksDispatcherOnMount : HooksDispatcherOnUpdate;
  shouldDoubleInvokeUserFnsInHooksDEV = false;
  nextRenderLanes = Component(props, secondArg);
  shouldDoubleInvokeUserFnsInHooksDEV = false;
  didScheduleRenderPhaseUpdateDuringThisPass && (nextRenderLanes = renderWithHooksAgain(workInProgress, Component, props, secondArg));
  finishRenderingHooks(current);
  return nextRenderLanes;
}
function finishRenderingHooks(current) {
  ReactSharedInternals2.H = ContextOnlyDispatcher;
  var didRenderTooFewHooks = currentHook !== null && currentHook.next !== null;
  renderLanes = 0;
  workInProgressHook = currentHook = currentlyRenderingFiber = null;
  didScheduleRenderPhaseUpdate = false;
  thenableIndexCounter = 0;
  thenableState = null;
  if (didRenderTooFewHooks)
    throw Error(formatProdErrorMessage2(300));
  current === null || didReceiveUpdate || (current = current.dependencies, current !== null && checkIfContextChanged(current) && (didReceiveUpdate = true));
}
function renderWithHooksAgain(workInProgress, Component, props, secondArg) {
  currentlyRenderingFiber = workInProgress;
  var numberOfReRenders = 0;
  do {
    didScheduleRenderPhaseUpdateDuringThisPass && (thenableState = null);
    thenableIndexCounter = 0;
    didScheduleRenderPhaseUpdateDuringThisPass = false;
    if (25 <= numberOfReRenders)
      throw Error(formatProdErrorMessage2(301));
    numberOfReRenders += 1;
    workInProgressHook = currentHook = null;
    if (workInProgress.updateQueue != null) {
      var children = workInProgress.updateQueue;
      children.lastEffect = null;
      children.events = null;
      children.stores = null;
      children.memoCache != null && (children.memoCache.index = 0);
    }
    ReactSharedInternals2.H = HooksDispatcherOnRerender;
    children = Component(props, secondArg);
  } while (didScheduleRenderPhaseUpdateDuringThisPass);
  return children;
}
function TransitionAwareHostComponent() {
  var dispatcher = ReactSharedInternals2.H, maybeThenable = dispatcher.useState()[0];
  maybeThenable = typeof maybeThenable.then === "function" ? useThenable(maybeThenable) : maybeThenable;
  dispatcher = dispatcher.useState()[0];
  (currentHook !== null ? currentHook.memoizedState : null) !== dispatcher && (currentlyRenderingFiber.flags |= 1024);
  return maybeThenable;
}
function checkDidRenderIdHook() {
  var didRenderIdHook = localIdCounter !== 0;
  localIdCounter = 0;
  return didRenderIdHook;
}
function bailoutHooks(current, workInProgress, lanes) {
  workInProgress.updateQueue = current.updateQueue;
  workInProgress.flags &= -2053;
  current.lanes &= ~lanes;
}
function resetHooksOnUnwind(workInProgress) {
  if (didScheduleRenderPhaseUpdate) {
    for (workInProgress = workInProgress.memoizedState;workInProgress !== null; ) {
      var queue = workInProgress.queue;
      queue !== null && (queue.pending = null);
      workInProgress = workInProgress.next;
    }
    didScheduleRenderPhaseUpdate = false;
  }
  renderLanes = 0;
  workInProgressHook = currentHook = currentlyRenderingFiber = null;
  didScheduleRenderPhaseUpdateDuringThisPass = false;
  thenableIndexCounter = localIdCounter = 0;
  thenableState = null;
}
function mountWorkInProgressHook() {
  var hook = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  workInProgressHook === null ? currentlyRenderingFiber.memoizedState = workInProgressHook = hook : workInProgressHook = workInProgressHook.next = hook;
  return workInProgressHook;
}
function updateWorkInProgressHook() {
  if (currentHook === null) {
    var nextCurrentHook = currentlyRenderingFiber.alternate;
    nextCurrentHook = nextCurrentHook !== null ? nextCurrentHook.memoizedState : null;
  } else
    nextCurrentHook = currentHook.next;
  var nextWorkInProgressHook = workInProgressHook === null ? currentlyRenderingFiber.memoizedState : workInProgressHook.next;
  if (nextWorkInProgressHook !== null)
    workInProgressHook = nextWorkInProgressHook, currentHook = nextCurrentHook;
  else {
    if (nextCurrentHook === null) {
      if (currentlyRenderingFiber.alternate === null)
        throw Error(formatProdErrorMessage2(467));
      throw Error(formatProdErrorMessage2(310));
    }
    currentHook = nextCurrentHook;
    nextCurrentHook = {
      memoizedState: currentHook.memoizedState,
      baseState: currentHook.baseState,
      baseQueue: currentHook.baseQueue,
      queue: currentHook.queue,
      next: null
    };
    workInProgressHook === null ? currentlyRenderingFiber.memoizedState = workInProgressHook = nextCurrentHook : workInProgressHook = workInProgressHook.next = nextCurrentHook;
  }
  return workInProgressHook;
}
function createFunctionComponentUpdateQueue() {
  return { lastEffect: null, events: null, stores: null, memoCache: null };
}
function useThenable(thenable) {
  var index = thenableIndexCounter;
  thenableIndexCounter += 1;
  thenableState === null && (thenableState = []);
  thenable = trackUsedThenable(thenableState, thenable, index);
  index = currentlyRenderingFiber;
  (workInProgressHook === null ? index.memoizedState : workInProgressHook.next) === null && (index = index.alternate, ReactSharedInternals2.H = index === null || index.memoizedState === null ? HooksDispatcherOnMount : HooksDispatcherOnUpdate);
  return thenable;
}
function use(usable) {
  if (usable !== null && typeof usable === "object") {
    if (typeof usable.then === "function")
      return useThenable(usable);
    if (usable.$$typeof === REACT_CONTEXT_TYPE)
      return readContext(usable);
  }
  throw Error(formatProdErrorMessage2(438, String(usable)));
}
function useMemoCache(size) {
  var memoCache = null, updateQueue = currentlyRenderingFiber.updateQueue;
  updateQueue !== null && (memoCache = updateQueue.memoCache);
  if (memoCache == null) {
    var current = currentlyRenderingFiber.alternate;
    current !== null && (current = current.updateQueue, current !== null && (current = current.memoCache, current != null && (memoCache = {
      data: current.data.map(function(array) {
        return array.slice();
      }),
      index: 0
    })));
  }
  memoCache == null && (memoCache = { data: [], index: 0 });
  updateQueue === null && (updateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = updateQueue);
  updateQueue.memoCache = memoCache;
  updateQueue = memoCache.data[memoCache.index];
  if (updateQueue === undefined)
    for (updateQueue = memoCache.data[memoCache.index] = Array(size), current = 0;current < size; current++)
      updateQueue[current] = REACT_MEMO_CACHE_SENTINEL;
  memoCache.index++;
  return updateQueue;
}
function basicStateReducer(state, action) {
  return typeof action === "function" ? action(state) : action;
}
function updateReducer(reducer) {
  var hook = updateWorkInProgressHook();
  return updateReducerImpl(hook, currentHook, reducer);
}
function updateReducerImpl(hook, current, reducer) {
  var queue = hook.queue;
  if (queue === null)
    throw Error(formatProdErrorMessage2(311));
  queue.lastRenderedReducer = reducer;
  var baseQueue = hook.baseQueue, pendingQueue = queue.pending;
  if (pendingQueue !== null) {
    if (baseQueue !== null) {
      var baseFirst = baseQueue.next;
      baseQueue.next = pendingQueue.next;
      pendingQueue.next = baseFirst;
    }
    current.baseQueue = baseQueue = pendingQueue;
    queue.pending = null;
  }
  pendingQueue = hook.baseState;
  if (baseQueue === null)
    hook.memoizedState = pendingQueue;
  else {
    current = baseQueue.next;
    var newBaseQueueFirst = baseFirst = null, newBaseQueueLast = null, update = current, didReadFromEntangledAsyncAction$60 = false;
    do {
      var updateLane = update.lane & -536870913;
      if (updateLane !== update.lane ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
        var revertLane = update.revertLane;
        if (revertLane === 0)
          newBaseQueueLast !== null && (newBaseQueueLast = newBaseQueueLast.next = {
            lane: 0,
            revertLane: 0,
            gesture: null,
            action: update.action,
            hasEagerState: update.hasEagerState,
            eagerState: update.eagerState,
            next: null
          }), updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction$60 = true);
        else if ((renderLanes & revertLane) === revertLane) {
          update = update.next;
          revertLane === currentEntangledLane && (didReadFromEntangledAsyncAction$60 = true);
          continue;
        } else
          updateLane = {
            lane: 0,
            revertLane: update.revertLane,
            gesture: null,
            action: update.action,
            hasEagerState: update.hasEagerState,
            eagerState: update.eagerState,
            next: null
          }, newBaseQueueLast === null ? (newBaseQueueFirst = newBaseQueueLast = updateLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = updateLane, currentlyRenderingFiber.lanes |= revertLane, workInProgressRootSkippedLanes |= revertLane;
        updateLane = update.action;
        shouldDoubleInvokeUserFnsInHooksDEV && reducer(pendingQueue, updateLane);
        pendingQueue = update.hasEagerState ? update.eagerState : reducer(pendingQueue, updateLane);
      } else
        revertLane = {
          lane: updateLane,
          revertLane: update.revertLane,
          gesture: update.gesture,
          action: update.action,
          hasEagerState: update.hasEagerState,
          eagerState: update.eagerState,
          next: null
        }, newBaseQueueLast === null ? (newBaseQueueFirst = newBaseQueueLast = revertLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = revertLane, currentlyRenderingFiber.lanes |= updateLane, workInProgressRootSkippedLanes |= updateLane;
      update = update.next;
    } while (update !== null && update !== current);
    newBaseQueueLast === null ? baseFirst = pendingQueue : newBaseQueueLast.next = newBaseQueueFirst;
    if (!objectIs(pendingQueue, hook.memoizedState) && (didReceiveUpdate = true, didReadFromEntangledAsyncAction$60 && (reducer = currentEntangledActionThenable, reducer !== null)))
      throw reducer;
    hook.memoizedState = pendingQueue;
    hook.baseState = baseFirst;
    hook.baseQueue = newBaseQueueLast;
    queue.lastRenderedState = pendingQueue;
  }
  baseQueue === null && (queue.lanes = 0);
  return [hook.memoizedState, queue.dispatch];
}
function rerenderReducer(reducer) {
  var hook = updateWorkInProgressHook(), queue = hook.queue;
  if (queue === null)
    throw Error(formatProdErrorMessage2(311));
  queue.lastRenderedReducer = reducer;
  var { dispatch, pending: lastRenderPhaseUpdate } = queue, newState = hook.memoizedState;
  if (lastRenderPhaseUpdate !== null) {
    queue.pending = null;
    var update = lastRenderPhaseUpdate = lastRenderPhaseUpdate.next;
    do
      newState = reducer(newState, update.action), update = update.next;
    while (update !== lastRenderPhaseUpdate);
    objectIs(newState, hook.memoizedState) || (didReceiveUpdate = true);
    hook.memoizedState = newState;
    hook.baseQueue === null && (hook.baseState = newState);
    queue.lastRenderedState = newState;
  }
  return [newState, dispatch];
}
function updateSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
  var fiber = currentlyRenderingFiber, hook = updateWorkInProgressHook(), isHydrating$jscomp$0 = isHydrating;
  if (isHydrating$jscomp$0) {
    if (getServerSnapshot === undefined)
      throw Error(formatProdErrorMessage2(407));
    getServerSnapshot = getServerSnapshot();
  } else
    getServerSnapshot = getSnapshot();
  var snapshotChanged = !objectIs((currentHook || hook).memoizedState, getServerSnapshot);
  snapshotChanged && (hook.memoizedState = getServerSnapshot, didReceiveUpdate = true);
  hook = hook.queue;
  updateEffect(subscribeToStore.bind(null, fiber, hook, subscribe), [
    subscribe
  ]);
  if (hook.getSnapshot !== getSnapshot || snapshotChanged || workInProgressHook !== null && workInProgressHook.memoizedState.tag & 1) {
    fiber.flags |= 2048;
    pushSimpleEffect(9, { destroy: undefined }, updateStoreInstance.bind(null, fiber, hook, getServerSnapshot, getSnapshot), null);
    if (workInProgressRoot === null)
      throw Error(formatProdErrorMessage2(349));
    isHydrating$jscomp$0 || (renderLanes & 127) !== 0 || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
  }
  return getServerSnapshot;
}
function pushStoreConsistencyCheck(fiber, getSnapshot, renderedSnapshot) {
  fiber.flags |= 16384;
  fiber = { getSnapshot, value: renderedSnapshot };
  getSnapshot = currentlyRenderingFiber.updateQueue;
  getSnapshot === null ? (getSnapshot = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = getSnapshot, getSnapshot.stores = [fiber]) : (renderedSnapshot = getSnapshot.stores, renderedSnapshot === null ? getSnapshot.stores = [fiber] : renderedSnapshot.push(fiber));
}
function updateStoreInstance(fiber, inst, nextSnapshot, getSnapshot) {
  inst.value = nextSnapshot;
  inst.getSnapshot = getSnapshot;
  checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
}
function subscribeToStore(fiber, inst, subscribe) {
  return subscribe(function() {
    checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
  });
}
function checkIfSnapshotChanged(inst) {
  var latestGetSnapshot = inst.getSnapshot;
  inst = inst.value;
  try {
    var nextValue = latestGetSnapshot();
    return !objectIs(inst, nextValue);
  } catch (error) {
    return true;
  }
}
function forceStoreRerender(fiber) {
  var root = enqueueConcurrentRenderForLane(fiber, 2);
  root !== null && scheduleUpdateOnFiber(root, fiber, 2);
}
function mountStateImpl(initialState) {
  var hook = mountWorkInProgressHook();
  if (typeof initialState === "function") {
    var initialStateInitializer = initialState;
    initialState = initialStateInitializer();
    if (shouldDoubleInvokeUserFnsInHooksDEV) {
      setIsStrictModeForDevtools(true);
      try {
        initialStateInitializer();
      } finally {
        setIsStrictModeForDevtools(false);
      }
    }
  }
  hook.memoizedState = hook.baseState = initialState;
  hook.queue = {
    pending: null,
    lanes: 0,
    dispatch: null,
    lastRenderedReducer: basicStateReducer,
    lastRenderedState: initialState
  };
  return hook;
}
function updateOptimisticImpl(hook, current, passthrough, reducer) {
  hook.baseState = passthrough;
  return updateReducerImpl(hook, currentHook, typeof reducer === "function" ? reducer : basicStateReducer);
}
function dispatchActionState(fiber, actionQueue, setPendingState, setState, payload) {
  if (isRenderPhaseUpdate(fiber))
    throw Error(formatProdErrorMessage2(485));
  fiber = actionQueue.action;
  if (fiber !== null) {
    var actionNode = {
      payload,
      action: fiber,
      next: null,
      isTransition: true,
      status: "pending",
      value: null,
      reason: null,
      listeners: [],
      then: function(listener) {
        actionNode.listeners.push(listener);
      }
    };
    ReactSharedInternals2.T !== null ? setPendingState(true) : actionNode.isTransition = false;
    setState(actionNode);
    setPendingState = actionQueue.pending;
    setPendingState === null ? (actionNode.next = actionQueue.pending = actionNode, runActionStateAction(actionQueue, actionNode)) : (actionNode.next = setPendingState.next, actionQueue.pending = setPendingState.next = actionNode);
  }
}
function runActionStateAction(actionQueue, node) {
  var { action, payload } = node, prevState = actionQueue.state;
  if (node.isTransition) {
    var prevTransition = ReactSharedInternals2.T, currentTransition = {};
    ReactSharedInternals2.T = currentTransition;
    try {
      var returnValue = action(prevState, payload), onStartTransitionFinish = ReactSharedInternals2.S;
      onStartTransitionFinish !== null && onStartTransitionFinish(currentTransition, returnValue);
      handleActionReturnValue(actionQueue, node, returnValue);
    } catch (error) {
      onActionError(actionQueue, node, error);
    } finally {
      prevTransition !== null && currentTransition.types !== null && (prevTransition.types = currentTransition.types), ReactSharedInternals2.T = prevTransition;
    }
  } else
    try {
      prevTransition = action(prevState, payload), handleActionReturnValue(actionQueue, node, prevTransition);
    } catch (error$66) {
      onActionError(actionQueue, node, error$66);
    }
}
function handleActionReturnValue(actionQueue, node, returnValue) {
  returnValue !== null && typeof returnValue === "object" && typeof returnValue.then === "function" ? returnValue.then(function(nextState) {
    onActionSuccess(actionQueue, node, nextState);
  }, function(error) {
    return onActionError(actionQueue, node, error);
  }) : onActionSuccess(actionQueue, node, returnValue);
}
function onActionSuccess(actionQueue, actionNode, nextState) {
  actionNode.status = "fulfilled";
  actionNode.value = nextState;
  notifyActionListeners(actionNode);
  actionQueue.state = nextState;
  actionNode = actionQueue.pending;
  actionNode !== null && (nextState = actionNode.next, nextState === actionNode ? actionQueue.pending = null : (nextState = nextState.next, actionNode.next = nextState, runActionStateAction(actionQueue, nextState)));
}
function onActionError(actionQueue, actionNode, error) {
  var last = actionQueue.pending;
  actionQueue.pending = null;
  if (last !== null) {
    last = last.next;
    do
      actionNode.status = "rejected", actionNode.reason = error, notifyActionListeners(actionNode), actionNode = actionNode.next;
    while (actionNode !== last);
  }
  actionQueue.action = null;
}
function notifyActionListeners(actionNode) {
  actionNode = actionNode.listeners;
  for (var i = 0;i < actionNode.length; i++)
    (0, actionNode[i])();
}
function actionStateReducer(oldState, newState) {
  return newState;
}
function mountActionState(action, initialStateProp) {
  if (isHydrating) {
    var ssrFormState = workInProgressRoot.formState;
    if (ssrFormState !== null) {
      a: {
        var JSCompiler_inline_result = currentlyRenderingFiber;
        if (isHydrating) {
          if (nextHydratableInstance) {
            b: {
              var JSCompiler_inline_result$jscomp$0 = nextHydratableInstance;
              for (var inRootOrSingleton = rootOrSingletonContext;JSCompiler_inline_result$jscomp$0.nodeType !== 8; ) {
                if (!inRootOrSingleton) {
                  JSCompiler_inline_result$jscomp$0 = null;
                  break b;
                }
                JSCompiler_inline_result$jscomp$0 = getNextHydratable(JSCompiler_inline_result$jscomp$0.nextSibling);
                if (JSCompiler_inline_result$jscomp$0 === null) {
                  JSCompiler_inline_result$jscomp$0 = null;
                  break b;
                }
              }
              inRootOrSingleton = JSCompiler_inline_result$jscomp$0.data;
              JSCompiler_inline_result$jscomp$0 = inRootOrSingleton === "F!" || inRootOrSingleton === "F" ? JSCompiler_inline_result$jscomp$0 : null;
            }
            if (JSCompiler_inline_result$jscomp$0) {
              nextHydratableInstance = getNextHydratable(JSCompiler_inline_result$jscomp$0.nextSibling);
              JSCompiler_inline_result = JSCompiler_inline_result$jscomp$0.data === "F!";
              break a;
            }
          }
          throwOnHydrationMismatch(JSCompiler_inline_result);
        }
        JSCompiler_inline_result = false;
      }
      JSCompiler_inline_result && (initialStateProp = ssrFormState[0]);
    }
  }
  ssrFormState = mountWorkInProgressHook();
  ssrFormState.memoizedState = ssrFormState.baseState = initialStateProp;
  JSCompiler_inline_result = {
    pending: null,
    lanes: 0,
    dispatch: null,
    lastRenderedReducer: actionStateReducer,
    lastRenderedState: initialStateProp
  };
  ssrFormState.queue = JSCompiler_inline_result;
  ssrFormState = dispatchSetState.bind(null, currentlyRenderingFiber, JSCompiler_inline_result);
  JSCompiler_inline_result.dispatch = ssrFormState;
  JSCompiler_inline_result = mountStateImpl(false);
  inRootOrSingleton = dispatchOptimisticSetState.bind(null, currentlyRenderingFiber, false, JSCompiler_inline_result.queue);
  JSCompiler_inline_result = mountWorkInProgressHook();
  JSCompiler_inline_result$jscomp$0 = {
    state: initialStateProp,
    dispatch: null,
    action,
    pending: null
  };
  JSCompiler_inline_result.queue = JSCompiler_inline_result$jscomp$0;
  ssrFormState = dispatchActionState.bind(null, currentlyRenderingFiber, JSCompiler_inline_result$jscomp$0, inRootOrSingleton, ssrFormState);
  JSCompiler_inline_result$jscomp$0.dispatch = ssrFormState;
  JSCompiler_inline_result.memoizedState = action;
  return [initialStateProp, ssrFormState, false];
}
function updateActionState(action) {
  var stateHook = updateWorkInProgressHook();
  return updateActionStateImpl(stateHook, currentHook, action);
}
function updateActionStateImpl(stateHook, currentStateHook, action) {
  currentStateHook = updateReducerImpl(stateHook, currentStateHook, actionStateReducer)[0];
  stateHook = updateReducer(basicStateReducer)[0];
  if (typeof currentStateHook === "object" && currentStateHook !== null && typeof currentStateHook.then === "function")
    try {
      var state = useThenable(currentStateHook);
    } catch (x) {
      if (x === SuspenseException)
        throw SuspenseActionException;
      throw x;
    }
  else
    state = currentStateHook;
  currentStateHook = updateWorkInProgressHook();
  var actionQueue = currentStateHook.queue, dispatch = actionQueue.dispatch;
  action !== currentStateHook.memoizedState && (currentlyRenderingFiber.flags |= 2048, pushSimpleEffect(9, { destroy: undefined }, actionStateActionEffect.bind(null, actionQueue, action), null));
  return [state, dispatch, stateHook];
}
function actionStateActionEffect(actionQueue, action) {
  actionQueue.action = action;
}
function rerenderActionState(action) {
  var stateHook = updateWorkInProgressHook(), currentStateHook = currentHook;
  if (currentStateHook !== null)
    return updateActionStateImpl(stateHook, currentStateHook, action);
  updateWorkInProgressHook();
  stateHook = stateHook.memoizedState;
  currentStateHook = updateWorkInProgressHook();
  var dispatch = currentStateHook.queue.dispatch;
  currentStateHook.memoizedState = action;
  return [stateHook, dispatch, false];
}
function pushSimpleEffect(tag, inst, create, deps) {
  tag = { tag, create, deps, inst, next: null };
  inst = currentlyRenderingFiber.updateQueue;
  inst === null && (inst = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = inst);
  create = inst.lastEffect;
  create === null ? inst.lastEffect = tag.next = tag : (deps = create.next, create.next = tag, tag.next = deps, inst.lastEffect = tag);
  return tag;
}
function updateRef() {
  return updateWorkInProgressHook().memoizedState;
}
function mountEffectImpl(fiberFlags, hookFlags, create, deps) {
  var hook = mountWorkInProgressHook();
  currentlyRenderingFiber.flags |= fiberFlags;
  hook.memoizedState = pushSimpleEffect(1 | hookFlags, { destroy: undefined }, create, deps === undefined ? null : deps);
}
function updateEffectImpl(fiberFlags, hookFlags, create, deps) {
  var hook = updateWorkInProgressHook();
  deps = deps === undefined ? null : deps;
  var inst = hook.memoizedState.inst;
  currentHook !== null && deps !== null && areHookInputsEqual(deps, currentHook.memoizedState.deps) ? hook.memoizedState = pushSimpleEffect(hookFlags, inst, create, deps) : (currentlyRenderingFiber.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(1 | hookFlags, inst, create, deps));
}
function mountEffect(create, deps) {
  mountEffectImpl(8390656, 8, create, deps);
}
function updateEffect(create, deps) {
  updateEffectImpl(2048, 8, create, deps);
}
function useEffectEventImpl(payload) {
  currentlyRenderingFiber.flags |= 4;
  var componentUpdateQueue = currentlyRenderingFiber.updateQueue;
  if (componentUpdateQueue === null)
    componentUpdateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = componentUpdateQueue, componentUpdateQueue.events = [payload];
  else {
    var events = componentUpdateQueue.events;
    events === null ? componentUpdateQueue.events = [payload] : events.push(payload);
  }
}
function updateEvent(callback) {
  var ref = updateWorkInProgressHook().memoizedState;
  useEffectEventImpl({ ref, nextImpl: callback });
  return function() {
    if ((executionContext & 2) !== 0)
      throw Error(formatProdErrorMessage2(440));
    return ref.impl.apply(undefined, arguments);
  };
}
function updateInsertionEffect(create, deps) {
  return updateEffectImpl(4, 2, create, deps);
}
function updateLayoutEffect(create, deps) {
  return updateEffectImpl(4, 4, create, deps);
}
function imperativeHandleEffect(create, ref) {
  if (typeof ref === "function") {
    create = create();
    var refCleanup = ref(create);
    return function() {
      typeof refCleanup === "function" ? refCleanup() : ref(null);
    };
  }
  if (ref !== null && ref !== undefined)
    return create = create(), ref.current = create, function() {
      ref.current = null;
    };
}
function updateImperativeHandle(ref, create, deps) {
  deps = deps !== null && deps !== undefined ? deps.concat([ref]) : null;
  updateEffectImpl(4, 4, imperativeHandleEffect.bind(null, create, ref), deps);
}
function mountDebugValue() {}
function updateCallback(callback, deps) {
  var hook = updateWorkInProgressHook();
  deps = deps === undefined ? null : deps;
  var prevState = hook.memoizedState;
  if (deps !== null && areHookInputsEqual(deps, prevState[1]))
    return prevState[0];
  hook.memoizedState = [callback, deps];
  return callback;
}
function updateMemo(nextCreate, deps) {
  var hook = updateWorkInProgressHook();
  deps = deps === undefined ? null : deps;
  var prevState = hook.memoizedState;
  if (deps !== null && areHookInputsEqual(deps, prevState[1]))
    return prevState[0];
  prevState = nextCreate();
  if (shouldDoubleInvokeUserFnsInHooksDEV) {
    setIsStrictModeForDevtools(true);
    try {
      nextCreate();
    } finally {
      setIsStrictModeForDevtools(false);
    }
  }
  hook.memoizedState = [prevState, deps];
  return prevState;
}
function mountDeferredValueImpl(hook, value, initialValue) {
  if (initialValue === undefined || (renderLanes & 1073741824) !== 0 && (workInProgressRootRenderLanes & 261930) === 0)
    return hook.memoizedState = value;
  hook.memoizedState = initialValue;
  hook = requestDeferredLane();
  currentlyRenderingFiber.lanes |= hook;
  workInProgressRootSkippedLanes |= hook;
  return initialValue;
}
function updateDeferredValueImpl(hook, prevValue, value, initialValue) {
  if (objectIs(value, prevValue))
    return value;
  if (currentTreeHiddenStackCursor.current !== null)
    return hook = mountDeferredValueImpl(hook, value, initialValue), objectIs(hook, prevValue) || (didReceiveUpdate = true), hook;
  if ((renderLanes & 42) === 0 || (renderLanes & 1073741824) !== 0 && (workInProgressRootRenderLanes & 261930) === 0)
    return didReceiveUpdate = true, hook.memoizedState = value;
  hook = requestDeferredLane();
  currentlyRenderingFiber.lanes |= hook;
  workInProgressRootSkippedLanes |= hook;
  return prevValue;
}
function startTransition(fiber, queue, pendingState, finishedState, callback) {
  var previousPriority = ReactDOMSharedInternals.p;
  ReactDOMSharedInternals.p = previousPriority !== 0 && 8 > previousPriority ? previousPriority : 8;
  var prevTransition = ReactSharedInternals2.T, currentTransition = {};
  ReactSharedInternals2.T = currentTransition;
  dispatchOptimisticSetState(fiber, false, queue, pendingState);
  try {
    var returnValue = callback(), onStartTransitionFinish = ReactSharedInternals2.S;
    onStartTransitionFinish !== null && onStartTransitionFinish(currentTransition, returnValue);
    if (returnValue !== null && typeof returnValue === "object" && typeof returnValue.then === "function") {
      var thenableForFinishedState = chainThenableValue(returnValue, finishedState);
      dispatchSetStateInternal(fiber, queue, thenableForFinishedState, requestUpdateLane(fiber));
    } else
      dispatchSetStateInternal(fiber, queue, finishedState, requestUpdateLane(fiber));
  } catch (error) {
    dispatchSetStateInternal(fiber, queue, { then: function() {}, status: "rejected", reason: error }, requestUpdateLane());
  } finally {
    ReactDOMSharedInternals.p = previousPriority, prevTransition !== null && currentTransition.types !== null && (prevTransition.types = currentTransition.types), ReactSharedInternals2.T = prevTransition;
  }
}
function noop3() {}
function startHostTransition(formFiber, pendingState, action, formData) {
  if (formFiber.tag !== 5)
    throw Error(formatProdErrorMessage2(476));
  var queue = ensureFormComponentIsStateful(formFiber).queue;
  startTransition(formFiber, queue, pendingState, sharedNotPendingObject, action === null ? noop3 : function() {
    requestFormReset$1(formFiber);
    return action(formData);
  });
}
function ensureFormComponentIsStateful(formFiber) {
  var existingStateHook = formFiber.memoizedState;
  if (existingStateHook !== null)
    return existingStateHook;
  existingStateHook = {
    memoizedState: sharedNotPendingObject,
    baseState: sharedNotPendingObject,
    baseQueue: null,
    queue: {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: basicStateReducer,
      lastRenderedState: sharedNotPendingObject
    },
    next: null
  };
  var initialResetState = {};
  existingStateHook.next = {
    memoizedState: initialResetState,
    baseState: initialResetState,
    baseQueue: null,
    queue: {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: basicStateReducer,
      lastRenderedState: initialResetState
    },
    next: null
  };
  formFiber.memoizedState = existingStateHook;
  formFiber = formFiber.alternate;
  formFiber !== null && (formFiber.memoizedState = existingStateHook);
  return existingStateHook;
}
function requestFormReset$1(formFiber) {
  var stateHook = ensureFormComponentIsStateful(formFiber);
  stateHook.next === null && (stateHook = formFiber.alternate.memoizedState);
  dispatchSetStateInternal(formFiber, stateHook.next.queue, {}, requestUpdateLane());
}
function useHostTransitionStatus() {
  return readContext(HostTransitionContext);
}
function updateId() {
  return updateWorkInProgressHook().memoizedState;
}
function updateRefresh() {
  return updateWorkInProgressHook().memoizedState;
}
function refreshCache(fiber) {
  for (var provider = fiber.return;provider !== null; ) {
    switch (provider.tag) {
      case 24:
      case 3:
        var lane = requestUpdateLane();
        fiber = createUpdate(lane);
        var root$69 = enqueueUpdate(provider, fiber, lane);
        root$69 !== null && (scheduleUpdateOnFiber(root$69, provider, lane), entangleTransitions(root$69, provider, lane));
        provider = { cache: createCache() };
        fiber.payload = provider;
        return;
    }
    provider = provider.return;
  }
}
function dispatchReducerAction(fiber, queue, action) {
  var lane = requestUpdateLane();
  action = {
    lane,
    revertLane: 0,
    gesture: null,
    action,
    hasEagerState: false,
    eagerState: null,
    next: null
  };
  isRenderPhaseUpdate(fiber) ? enqueueRenderPhaseUpdate(queue, action) : (action = enqueueConcurrentHookUpdate(fiber, queue, action, lane), action !== null && (scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane)));
}
function dispatchSetState(fiber, queue, action) {
  var lane = requestUpdateLane();
  dispatchSetStateInternal(fiber, queue, action, lane);
}
function dispatchSetStateInternal(fiber, queue, action, lane) {
  var update = {
    lane,
    revertLane: 0,
    gesture: null,
    action,
    hasEagerState: false,
    eagerState: null,
    next: null
  };
  if (isRenderPhaseUpdate(fiber))
    enqueueRenderPhaseUpdate(queue, update);
  else {
    var alternate = fiber.alternate;
    if (fiber.lanes === 0 && (alternate === null || alternate.lanes === 0) && (alternate = queue.lastRenderedReducer, alternate !== null))
      try {
        var currentState = queue.lastRenderedState, eagerState = alternate(currentState, action);
        update.hasEagerState = true;
        update.eagerState = eagerState;
        if (objectIs(eagerState, currentState))
          return enqueueUpdate$1(fiber, queue, update, 0), workInProgressRoot === null && finishQueueingConcurrentUpdates(), false;
      } catch (error) {} finally {}
    action = enqueueConcurrentHookUpdate(fiber, queue, update, lane);
    if (action !== null)
      return scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane), true;
  }
  return false;
}
function dispatchOptimisticSetState(fiber, throwIfDuringRender, queue, action) {
  action = {
    lane: 2,
    revertLane: requestTransitionLane(),
    gesture: null,
    action,
    hasEagerState: false,
    eagerState: null,
    next: null
  };
  if (isRenderPhaseUpdate(fiber)) {
    if (throwIfDuringRender)
      throw Error(formatProdErrorMessage2(479));
  } else
    throwIfDuringRender = enqueueConcurrentHookUpdate(fiber, queue, action, 2), throwIfDuringRender !== null && scheduleUpdateOnFiber(throwIfDuringRender, fiber, 2);
}
function isRenderPhaseUpdate(fiber) {
  var alternate = fiber.alternate;
  return fiber === currentlyRenderingFiber || alternate !== null && alternate === currentlyRenderingFiber;
}
function enqueueRenderPhaseUpdate(queue, update) {
  didScheduleRenderPhaseUpdateDuringThisPass = didScheduleRenderPhaseUpdate = true;
  var pending = queue.pending;
  pending === null ? update.next = update : (update.next = pending.next, pending.next = update);
  queue.pending = update;
}
function entangleTransitionUpdate(root, queue, lane) {
  if ((lane & 4194048) !== 0) {
    var queueLanes = queue.lanes;
    queueLanes &= root.pendingLanes;
    lane |= queueLanes;
    queue.lanes = lane;
    markRootEntangled(root, lane);
  }
}
function applyDerivedStateFromProps(workInProgress, ctor, getDerivedStateFromProps, nextProps) {
  ctor = workInProgress.memoizedState;
  getDerivedStateFromProps = getDerivedStateFromProps(nextProps, ctor);
  getDerivedStateFromProps = getDerivedStateFromProps === null || getDerivedStateFromProps === undefined ? ctor : assign({}, ctor, getDerivedStateFromProps);
  workInProgress.memoizedState = getDerivedStateFromProps;
  workInProgress.lanes === 0 && (workInProgress.updateQueue.baseState = getDerivedStateFromProps);
}
function checkShouldComponentUpdate(workInProgress, ctor, oldProps, newProps, oldState, newState, nextContext) {
  workInProgress = workInProgress.stateNode;
  return typeof workInProgress.shouldComponentUpdate === "function" ? workInProgress.shouldComponentUpdate(newProps, newState, nextContext) : ctor.prototype && ctor.prototype.isPureReactComponent ? !shallowEqual(oldProps, newProps) || !shallowEqual(oldState, newState) : true;
}
function callComponentWillReceiveProps(workInProgress, instance, newProps, nextContext) {
  workInProgress = instance.state;
  typeof instance.componentWillReceiveProps === "function" && instance.componentWillReceiveProps(newProps, nextContext);
  typeof instance.UNSAFE_componentWillReceiveProps === "function" && instance.UNSAFE_componentWillReceiveProps(newProps, nextContext);
  instance.state !== workInProgress && classComponentUpdater.enqueueReplaceState(instance, instance.state, null);
}
function resolveClassComponentProps(Component, baseProps) {
  var newProps = baseProps;
  if ("ref" in baseProps) {
    newProps = {};
    for (var propName in baseProps)
      propName !== "ref" && (newProps[propName] = baseProps[propName]);
  }
  if (Component = Component.defaultProps) {
    newProps === baseProps && (newProps = assign({}, newProps));
    for (var propName$73 in Component)
      newProps[propName$73] === undefined && (newProps[propName$73] = Component[propName$73]);
  }
  return newProps;
}
function defaultOnUncaughtError(error) {
  reportGlobalError(error);
}
function defaultOnCaughtError(error) {
  console.error(error);
}
function defaultOnRecoverableError(error) {
  reportGlobalError(error);
}
function logUncaughtError(root, errorInfo) {
  try {
    var onUncaughtError = root.onUncaughtError;
    onUncaughtError(errorInfo.value, { componentStack: errorInfo.stack });
  } catch (e$74) {
    setTimeout(function() {
      throw e$74;
    });
  }
}
function logCaughtError(root, boundary, errorInfo) {
  try {
    var onCaughtError = root.onCaughtError;
    onCaughtError(errorInfo.value, {
      componentStack: errorInfo.stack,
      errorBoundary: boundary.tag === 1 ? boundary.stateNode : null
    });
  } catch (e$75) {
    setTimeout(function() {
      throw e$75;
    });
  }
}
function createRootErrorUpdate(root, errorInfo, lane) {
  lane = createUpdate(lane);
  lane.tag = 3;
  lane.payload = { element: null };
  lane.callback = function() {
    logUncaughtError(root, errorInfo);
  };
  return lane;
}
function createClassErrorUpdate(lane) {
  lane = createUpdate(lane);
  lane.tag = 3;
  return lane;
}
function initializeClassErrorUpdate(update, root, fiber, errorInfo) {
  var getDerivedStateFromError = fiber.type.getDerivedStateFromError;
  if (typeof getDerivedStateFromError === "function") {
    var error = errorInfo.value;
    update.payload = function() {
      return getDerivedStateFromError(error);
    };
    update.callback = function() {
      logCaughtError(root, fiber, errorInfo);
    };
  }
  var inst = fiber.stateNode;
  inst !== null && typeof inst.componentDidCatch === "function" && (update.callback = function() {
    logCaughtError(root, fiber, errorInfo);
    typeof getDerivedStateFromError !== "function" && (legacyErrorBoundariesThatAlreadyFailed === null ? legacyErrorBoundariesThatAlreadyFailed = new Set([this]) : legacyErrorBoundariesThatAlreadyFailed.add(this));
    var stack = errorInfo.stack;
    this.componentDidCatch(errorInfo.value, {
      componentStack: stack !== null ? stack : ""
    });
  });
}
function throwException(root, returnFiber, sourceFiber, value, rootRenderLanes) {
  sourceFiber.flags |= 32768;
  if (value !== null && typeof value === "object" && typeof value.then === "function") {
    returnFiber = sourceFiber.alternate;
    returnFiber !== null && propagateParentContextChanges(returnFiber, sourceFiber, rootRenderLanes, true);
    sourceFiber = suspenseHandlerStackCursor.current;
    if (sourceFiber !== null) {
      switch (sourceFiber.tag) {
        case 31:
        case 13:
          return shellBoundary === null ? renderDidSuspendDelayIfPossible() : sourceFiber.alternate === null && workInProgressRootExitStatus === 0 && (workInProgressRootExitStatus = 3), sourceFiber.flags &= -257, sourceFiber.flags |= 65536, sourceFiber.lanes = rootRenderLanes, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, returnFiber === null ? sourceFiber.updateQueue = new Set([value]) : returnFiber.add(value), attachPingListener(root, value, rootRenderLanes)), false;
        case 22:
          return sourceFiber.flags |= 65536, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, returnFiber === null ? (returnFiber = {
            transitions: null,
            markerInstances: null,
            retryQueue: new Set([value])
          }, sourceFiber.updateQueue = returnFiber) : (sourceFiber = returnFiber.retryQueue, sourceFiber === null ? returnFiber.retryQueue = new Set([value]) : sourceFiber.add(value)), attachPingListener(root, value, rootRenderLanes)), false;
      }
      throw Error(formatProdErrorMessage2(435, sourceFiber.tag));
    }
    attachPingListener(root, value, rootRenderLanes);
    renderDidSuspendDelayIfPossible();
    return false;
  }
  if (isHydrating)
    return returnFiber = suspenseHandlerStackCursor.current, returnFiber !== null ? ((returnFiber.flags & 65536) === 0 && (returnFiber.flags |= 256), returnFiber.flags |= 65536, returnFiber.lanes = rootRenderLanes, value !== HydrationMismatchException && (root = Error(formatProdErrorMessage2(422), { cause: value }), queueHydrationError(createCapturedValueAtFiber(root, sourceFiber)))) : (value !== HydrationMismatchException && (returnFiber = Error(formatProdErrorMessage2(423), {
      cause: value
    }), queueHydrationError(createCapturedValueAtFiber(returnFiber, sourceFiber))), root = root.current.alternate, root.flags |= 65536, rootRenderLanes &= -rootRenderLanes, root.lanes |= rootRenderLanes, value = createCapturedValueAtFiber(value, sourceFiber), rootRenderLanes = createRootErrorUpdate(root.stateNode, value, rootRenderLanes), enqueueCapturedUpdate(root, rootRenderLanes), workInProgressRootExitStatus !== 4 && (workInProgressRootExitStatus = 2)), false;
  var wrapperError = Error(formatProdErrorMessage2(520), { cause: value });
  wrapperError = createCapturedValueAtFiber(wrapperError, sourceFiber);
  workInProgressRootConcurrentErrors === null ? workInProgressRootConcurrentErrors = [wrapperError] : workInProgressRootConcurrentErrors.push(wrapperError);
  workInProgressRootExitStatus !== 4 && (workInProgressRootExitStatus = 2);
  if (returnFiber === null)
    return true;
  value = createCapturedValueAtFiber(value, sourceFiber);
  sourceFiber = returnFiber;
  do {
    switch (sourceFiber.tag) {
      case 3:
        return sourceFiber.flags |= 65536, root = rootRenderLanes & -rootRenderLanes, sourceFiber.lanes |= root, root = createRootErrorUpdate(sourceFiber.stateNode, value, root), enqueueCapturedUpdate(sourceFiber, root), false;
      case 1:
        if (returnFiber = sourceFiber.type, wrapperError = sourceFiber.stateNode, (sourceFiber.flags & 128) === 0 && (typeof returnFiber.getDerivedStateFromError === "function" || wrapperError !== null && typeof wrapperError.componentDidCatch === "function" && (legacyErrorBoundariesThatAlreadyFailed === null || !legacyErrorBoundariesThatAlreadyFailed.has(wrapperError))))
          return sourceFiber.flags |= 65536, rootRenderLanes &= -rootRenderLanes, sourceFiber.lanes |= rootRenderLanes, rootRenderLanes = createClassErrorUpdate(rootRenderLanes), initializeClassErrorUpdate(rootRenderLanes, root, sourceFiber, value), enqueueCapturedUpdate(sourceFiber, rootRenderLanes), false;
    }
    sourceFiber = sourceFiber.return;
  } while (sourceFiber !== null);
  return false;
}
function reconcileChildren(current, workInProgress, nextChildren, renderLanes) {
  workInProgress.child = current === null ? mountChildFibers(workInProgress, null, nextChildren, renderLanes) : reconcileChildFibers(workInProgress, current.child, nextChildren, renderLanes);
}
function updateForwardRef(current, workInProgress, Component, nextProps, renderLanes) {
  Component = Component.render;
  var ref = workInProgress.ref;
  if ("ref" in nextProps) {
    var propsWithoutRef = {};
    for (var key in nextProps)
      key !== "ref" && (propsWithoutRef[key] = nextProps[key]);
  } else
    propsWithoutRef = nextProps;
  prepareToReadContext(workInProgress);
  nextProps = renderWithHooks(current, workInProgress, Component, propsWithoutRef, ref, renderLanes);
  key = checkDidRenderIdHook();
  if (current !== null && !didReceiveUpdate)
    return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
  isHydrating && key && pushMaterializedTreeId(workInProgress);
  workInProgress.flags |= 1;
  reconcileChildren(current, workInProgress, nextProps, renderLanes);
  return workInProgress.child;
}
function updateMemoComponent(current, workInProgress, Component, nextProps, renderLanes) {
  if (current === null) {
    var type = Component.type;
    if (typeof type === "function" && !shouldConstruct(type) && type.defaultProps === undefined && Component.compare === null)
      return workInProgress.tag = 15, workInProgress.type = type, updateSimpleMemoComponent(current, workInProgress, type, nextProps, renderLanes);
    current = createFiberFromTypeAndProps(Component.type, null, nextProps, workInProgress, workInProgress.mode, renderLanes);
    current.ref = workInProgress.ref;
    current.return = workInProgress;
    return workInProgress.child = current;
  }
  type = current.child;
  if (!checkScheduledUpdateOrContext(current, renderLanes)) {
    var prevProps = type.memoizedProps;
    Component = Component.compare;
    Component = Component !== null ? Component : shallowEqual;
    if (Component(prevProps, nextProps) && current.ref === workInProgress.ref)
      return bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
  }
  workInProgress.flags |= 1;
  current = createWorkInProgress(type, nextProps);
  current.ref = workInProgress.ref;
  current.return = workInProgress;
  return workInProgress.child = current;
}
function updateSimpleMemoComponent(current, workInProgress, Component, nextProps, renderLanes) {
  if (current !== null) {
    var prevProps = current.memoizedProps;
    if (shallowEqual(prevProps, nextProps) && current.ref === workInProgress.ref)
      if (didReceiveUpdate = false, workInProgress.pendingProps = nextProps = prevProps, checkScheduledUpdateOrContext(current, renderLanes))
        (current.flags & 131072) !== 0 && (didReceiveUpdate = true);
      else
        return workInProgress.lanes = current.lanes, bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
  }
  return updateFunctionComponent(current, workInProgress, Component, nextProps, renderLanes);
}
function updateOffscreenComponent(current, workInProgress, renderLanes, nextProps) {
  var nextChildren = nextProps.children, prevState = current !== null ? current.memoizedState : null;
  current === null && workInProgress.stateNode === null && (workInProgress.stateNode = {
    _visibility: 1,
    _pendingMarkers: null,
    _retryCache: null,
    _transitions: null
  });
  if (nextProps.mode === "hidden") {
    if ((workInProgress.flags & 128) !== 0) {
      prevState = prevState !== null ? prevState.baseLanes | renderLanes : renderLanes;
      if (current !== null) {
        nextProps = workInProgress.child = current.child;
        for (nextChildren = 0;nextProps !== null; )
          nextChildren = nextChildren | nextProps.lanes | nextProps.childLanes, nextProps = nextProps.sibling;
        nextProps = nextChildren & ~prevState;
      } else
        nextProps = 0, workInProgress.child = null;
      return deferHiddenOffscreenComponent(current, workInProgress, prevState, renderLanes, nextProps);
    }
    if ((renderLanes & 536870912) !== 0)
      workInProgress.memoizedState = { baseLanes: 0, cachePool: null }, current !== null && pushTransition(workInProgress, prevState !== null ? prevState.cachePool : null), prevState !== null ? pushHiddenContext(workInProgress, prevState) : reuseHiddenContextOnStack(), pushOffscreenSuspenseHandler(workInProgress);
    else
      return nextProps = workInProgress.lanes = 536870912, deferHiddenOffscreenComponent(current, workInProgress, prevState !== null ? prevState.baseLanes | renderLanes : renderLanes, renderLanes, nextProps);
  } else
    prevState !== null ? (pushTransition(workInProgress, prevState.cachePool), pushHiddenContext(workInProgress, prevState), reuseSuspenseHandlerOnStack(workInProgress), workInProgress.memoizedState = null) : (current !== null && pushTransition(workInProgress, null), reuseHiddenContextOnStack(), reuseSuspenseHandlerOnStack(workInProgress));
  reconcileChildren(current, workInProgress, nextChildren, renderLanes);
  return workInProgress.child;
}
function bailoutOffscreenComponent(current, workInProgress) {
  current !== null && current.tag === 22 || workInProgress.stateNode !== null || (workInProgress.stateNode = {
    _visibility: 1,
    _pendingMarkers: null,
    _retryCache: null,
    _transitions: null
  });
  return workInProgress.sibling;
}
function deferHiddenOffscreenComponent(current, workInProgress, nextBaseLanes, renderLanes, remainingChildLanes) {
  var JSCompiler_inline_result = peekCacheFromPool();
  JSCompiler_inline_result = JSCompiler_inline_result === null ? null : { parent: CacheContext._currentValue, pool: JSCompiler_inline_result };
  workInProgress.memoizedState = {
    baseLanes: nextBaseLanes,
    cachePool: JSCompiler_inline_result
  };
  current !== null && pushTransition(workInProgress, null);
  reuseHiddenContextOnStack();
  pushOffscreenSuspenseHandler(workInProgress);
  current !== null && propagateParentContextChanges(current, workInProgress, renderLanes, true);
  workInProgress.childLanes = remainingChildLanes;
  return null;
}
function mountActivityChildren(workInProgress, nextProps) {
  nextProps = mountWorkInProgressOffscreenFiber({ mode: nextProps.mode, children: nextProps.children }, workInProgress.mode);
  nextProps.ref = workInProgress.ref;
  workInProgress.child = nextProps;
  nextProps.return = workInProgress;
  return nextProps;
}
function retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes) {
  reconcileChildFibers(workInProgress, current.child, null, renderLanes);
  current = mountActivityChildren(workInProgress, workInProgress.pendingProps);
  current.flags |= 2;
  popSuspenseHandler(workInProgress);
  workInProgress.memoizedState = null;
  return current;
}
function updateActivityComponent(current, workInProgress, renderLanes) {
  var nextProps = workInProgress.pendingProps, didSuspend = (workInProgress.flags & 128) !== 0;
  workInProgress.flags &= -129;
  if (current === null) {
    if (isHydrating) {
      if (nextProps.mode === "hidden")
        return current = mountActivityChildren(workInProgress, nextProps), workInProgress.lanes = 536870912, bailoutOffscreenComponent(null, current);
      pushDehydratedActivitySuspenseHandler(workInProgress);
      (current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(current, rootOrSingletonContext), current = current !== null && current.data === "&" ? current : null, current !== null && (workInProgress.memoizedState = {
        dehydrated: current,
        treeContext: treeContextProvider !== null ? { id: treeContextId, overflow: treeContextOverflow } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, renderLanes = createFiberFromDehydratedFragment(current), renderLanes.return = workInProgress, workInProgress.child = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null)) : current = null;
      if (current === null)
        throw throwOnHydrationMismatch(workInProgress);
      workInProgress.lanes = 536870912;
      return null;
    }
    return mountActivityChildren(workInProgress, nextProps);
  }
  var prevState = current.memoizedState;
  if (prevState !== null) {
    var dehydrated = prevState.dehydrated;
    pushDehydratedActivitySuspenseHandler(workInProgress);
    if (didSuspend)
      if (workInProgress.flags & 256)
        workInProgress.flags &= -257, workInProgress = retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes);
      else if (workInProgress.memoizedState !== null)
        workInProgress.child = current.child, workInProgress.flags |= 128, workInProgress = null;
      else
        throw Error(formatProdErrorMessage2(558));
    else if (didReceiveUpdate || propagateParentContextChanges(current, workInProgress, renderLanes, false), didSuspend = (renderLanes & current.childLanes) !== 0, didReceiveUpdate || didSuspend) {
      nextProps = workInProgressRoot;
      if (nextProps !== null && (dehydrated = getBumpedLaneForHydration(nextProps, renderLanes), dehydrated !== 0 && dehydrated !== prevState.retryLane))
        throw prevState.retryLane = dehydrated, enqueueConcurrentRenderForLane(current, dehydrated), scheduleUpdateOnFiber(nextProps, current, dehydrated), SelectiveHydrationException;
      renderDidSuspendDelayIfPossible();
      workInProgress = retryActivityComponentWithoutHydrating(current, workInProgress, renderLanes);
    } else
      current = prevState.treeContext, nextHydratableInstance = getNextHydratable(dehydrated.nextSibling), hydrationParentFiber = workInProgress, isHydrating = true, hydrationErrors = null, rootOrSingletonContext = false, current !== null && restoreSuspendedTreeContext(workInProgress, current), workInProgress = mountActivityChildren(workInProgress, nextProps), workInProgress.flags |= 4096;
    return workInProgress;
  }
  current = createWorkInProgress(current.child, {
    mode: nextProps.mode,
    children: nextProps.children
  });
  current.ref = workInProgress.ref;
  workInProgress.child = current;
  current.return = workInProgress;
  return current;
}
function markRef(current, workInProgress) {
  var ref = workInProgress.ref;
  if (ref === null)
    current !== null && current.ref !== null && (workInProgress.flags |= 4194816);
  else {
    if (typeof ref !== "function" && typeof ref !== "object")
      throw Error(formatProdErrorMessage2(284));
    if (current === null || current.ref !== ref)
      workInProgress.flags |= 4194816;
  }
}
function updateFunctionComponent(current, workInProgress, Component, nextProps, renderLanes) {
  prepareToReadContext(workInProgress);
  Component = renderWithHooks(current, workInProgress, Component, nextProps, undefined, renderLanes);
  nextProps = checkDidRenderIdHook();
  if (current !== null && !didReceiveUpdate)
    return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
  isHydrating && nextProps && pushMaterializedTreeId(workInProgress);
  workInProgress.flags |= 1;
  reconcileChildren(current, workInProgress, Component, renderLanes);
  return workInProgress.child;
}
function replayFunctionComponent(current, workInProgress, nextProps, Component, secondArg, renderLanes) {
  prepareToReadContext(workInProgress);
  workInProgress.updateQueue = null;
  nextProps = renderWithHooksAgain(workInProgress, Component, nextProps, secondArg);
  finishRenderingHooks(current);
  Component = checkDidRenderIdHook();
  if (current !== null && !didReceiveUpdate)
    return bailoutHooks(current, workInProgress, renderLanes), bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
  isHydrating && Component && pushMaterializedTreeId(workInProgress);
  workInProgress.flags |= 1;
  reconcileChildren(current, workInProgress, nextProps, renderLanes);
  return workInProgress.child;
}
function updateClassComponent(current, workInProgress, Component, nextProps, renderLanes) {
  prepareToReadContext(workInProgress);
  if (workInProgress.stateNode === null) {
    var context = emptyContextObject, contextType = Component.contextType;
    typeof contextType === "object" && contextType !== null && (context = readContext(contextType));
    context = new Component(nextProps, context);
    workInProgress.memoizedState = context.state !== null && context.state !== undefined ? context.state : null;
    context.updater = classComponentUpdater;
    workInProgress.stateNode = context;
    context._reactInternals = workInProgress;
    context = workInProgress.stateNode;
    context.props = nextProps;
    context.state = workInProgress.memoizedState;
    context.refs = {};
    initializeUpdateQueue(workInProgress);
    contextType = Component.contextType;
    context.context = typeof contextType === "object" && contextType !== null ? readContext(contextType) : emptyContextObject;
    context.state = workInProgress.memoizedState;
    contextType = Component.getDerivedStateFromProps;
    typeof contextType === "function" && (applyDerivedStateFromProps(workInProgress, Component, contextType, nextProps), context.state = workInProgress.memoizedState);
    typeof Component.getDerivedStateFromProps === "function" || typeof context.getSnapshotBeforeUpdate === "function" || typeof context.UNSAFE_componentWillMount !== "function" && typeof context.componentWillMount !== "function" || (contextType = context.state, typeof context.componentWillMount === "function" && context.componentWillMount(), typeof context.UNSAFE_componentWillMount === "function" && context.UNSAFE_componentWillMount(), contextType !== context.state && classComponentUpdater.enqueueReplaceState(context, context.state, null), processUpdateQueue(workInProgress, nextProps, context, renderLanes), suspendIfUpdateReadFromEntangledAsyncAction(), context.state = workInProgress.memoizedState);
    typeof context.componentDidMount === "function" && (workInProgress.flags |= 4194308);
    nextProps = true;
  } else if (current === null) {
    context = workInProgress.stateNode;
    var unresolvedOldProps = workInProgress.memoizedProps, oldProps = resolveClassComponentProps(Component, unresolvedOldProps);
    context.props = oldProps;
    var oldContext = context.context, contextType$jscomp$0 = Component.contextType;
    contextType = emptyContextObject;
    typeof contextType$jscomp$0 === "object" && contextType$jscomp$0 !== null && (contextType = readContext(contextType$jscomp$0));
    var getDerivedStateFromProps = Component.getDerivedStateFromProps;
    contextType$jscomp$0 = typeof getDerivedStateFromProps === "function" || typeof context.getSnapshotBeforeUpdate === "function";
    unresolvedOldProps = workInProgress.pendingProps !== unresolvedOldProps;
    contextType$jscomp$0 || typeof context.UNSAFE_componentWillReceiveProps !== "function" && typeof context.componentWillReceiveProps !== "function" || (unresolvedOldProps || oldContext !== contextType) && callComponentWillReceiveProps(workInProgress, context, nextProps, contextType);
    hasForceUpdate = false;
    var oldState = workInProgress.memoizedState;
    context.state = oldState;
    processUpdateQueue(workInProgress, nextProps, context, renderLanes);
    suspendIfUpdateReadFromEntangledAsyncAction();
    oldContext = workInProgress.memoizedState;
    unresolvedOldProps || oldState !== oldContext || hasForceUpdate ? (typeof getDerivedStateFromProps === "function" && (applyDerivedStateFromProps(workInProgress, Component, getDerivedStateFromProps, nextProps), oldContext = workInProgress.memoizedState), (oldProps = hasForceUpdate || checkShouldComponentUpdate(workInProgress, Component, oldProps, nextProps, oldState, oldContext, contextType)) ? (contextType$jscomp$0 || typeof context.UNSAFE_componentWillMount !== "function" && typeof context.componentWillMount !== "function" || (typeof context.componentWillMount === "function" && context.componentWillMount(), typeof context.UNSAFE_componentWillMount === "function" && context.UNSAFE_componentWillMount()), typeof context.componentDidMount === "function" && (workInProgress.flags |= 4194308)) : (typeof context.componentDidMount === "function" && (workInProgress.flags |= 4194308), workInProgress.memoizedProps = nextProps, workInProgress.memoizedState = oldContext), context.props = nextProps, context.state = oldContext, context.context = contextType, nextProps = oldProps) : (typeof context.componentDidMount === "function" && (workInProgress.flags |= 4194308), nextProps = false);
  } else {
    context = workInProgress.stateNode;
    cloneUpdateQueue(current, workInProgress);
    contextType = workInProgress.memoizedProps;
    contextType$jscomp$0 = resolveClassComponentProps(Component, contextType);
    context.props = contextType$jscomp$0;
    getDerivedStateFromProps = workInProgress.pendingProps;
    oldState = context.context;
    oldContext = Component.contextType;
    oldProps = emptyContextObject;
    typeof oldContext === "object" && oldContext !== null && (oldProps = readContext(oldContext));
    unresolvedOldProps = Component.getDerivedStateFromProps;
    (oldContext = typeof unresolvedOldProps === "function" || typeof context.getSnapshotBeforeUpdate === "function") || typeof context.UNSAFE_componentWillReceiveProps !== "function" && typeof context.componentWillReceiveProps !== "function" || (contextType !== getDerivedStateFromProps || oldState !== oldProps) && callComponentWillReceiveProps(workInProgress, context, nextProps, oldProps);
    hasForceUpdate = false;
    oldState = workInProgress.memoizedState;
    context.state = oldState;
    processUpdateQueue(workInProgress, nextProps, context, renderLanes);
    suspendIfUpdateReadFromEntangledAsyncAction();
    var newState = workInProgress.memoizedState;
    contextType !== getDerivedStateFromProps || oldState !== newState || hasForceUpdate || current !== null && current.dependencies !== null && checkIfContextChanged(current.dependencies) ? (typeof unresolvedOldProps === "function" && (applyDerivedStateFromProps(workInProgress, Component, unresolvedOldProps, nextProps), newState = workInProgress.memoizedState), (contextType$jscomp$0 = hasForceUpdate || checkShouldComponentUpdate(workInProgress, Component, contextType$jscomp$0, nextProps, oldState, newState, oldProps) || current !== null && current.dependencies !== null && checkIfContextChanged(current.dependencies)) ? (oldContext || typeof context.UNSAFE_componentWillUpdate !== "function" && typeof context.componentWillUpdate !== "function" || (typeof context.componentWillUpdate === "function" && context.componentWillUpdate(nextProps, newState, oldProps), typeof context.UNSAFE_componentWillUpdate === "function" && context.UNSAFE_componentWillUpdate(nextProps, newState, oldProps)), typeof context.componentDidUpdate === "function" && (workInProgress.flags |= 4), typeof context.getSnapshotBeforeUpdate === "function" && (workInProgress.flags |= 1024)) : (typeof context.componentDidUpdate !== "function" || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 4), typeof context.getSnapshotBeforeUpdate !== "function" || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 1024), workInProgress.memoizedProps = nextProps, workInProgress.memoizedState = newState), context.props = nextProps, context.state = newState, context.context = oldProps, nextProps = contextType$jscomp$0) : (typeof context.componentDidUpdate !== "function" || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 4), typeof context.getSnapshotBeforeUpdate !== "function" || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress.flags |= 1024), nextProps = false);
  }
  context = nextProps;
  markRef(current, workInProgress);
  nextProps = (workInProgress.flags & 128) !== 0;
  context || nextProps ? (context = workInProgress.stateNode, Component = nextProps && typeof Component.getDerivedStateFromError !== "function" ? null : context.render(), workInProgress.flags |= 1, current !== null && nextProps ? (workInProgress.child = reconcileChildFibers(workInProgress, current.child, null, renderLanes), workInProgress.child = reconcileChildFibers(workInProgress, null, Component, renderLanes)) : reconcileChildren(current, workInProgress, Component, renderLanes), workInProgress.memoizedState = context.state, current = workInProgress.child) : current = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
  return current;
}
function mountHostRootWithoutHydrating(current, workInProgress, nextChildren, renderLanes) {
  resetHydrationState();
  workInProgress.flags |= 256;
  reconcileChildren(current, workInProgress, nextChildren, renderLanes);
  return workInProgress.child;
}
function mountSuspenseOffscreenState(renderLanes) {
  return { baseLanes: renderLanes, cachePool: getSuspendedCache() };
}
function getRemainingWorkInPrimaryTree(current, primaryTreeDidDefer, renderLanes) {
  current = current !== null ? current.childLanes & ~renderLanes : 0;
  primaryTreeDidDefer && (current |= workInProgressDeferredLane);
  return current;
}
function updateSuspenseComponent(current, workInProgress, renderLanes) {
  var nextProps = workInProgress.pendingProps, showFallback = false, didSuspend = (workInProgress.flags & 128) !== 0, JSCompiler_temp;
  (JSCompiler_temp = didSuspend) || (JSCompiler_temp = current !== null && current.memoizedState === null ? false : (suspenseStackCursor.current & 2) !== 0);
  JSCompiler_temp && (showFallback = true, workInProgress.flags &= -129);
  JSCompiler_temp = (workInProgress.flags & 32) !== 0;
  workInProgress.flags &= -33;
  if (current === null) {
    if (isHydrating) {
      showFallback ? pushPrimaryTreeSuspenseHandler(workInProgress) : reuseSuspenseHandlerOnStack(workInProgress);
      (current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(current, rootOrSingletonContext), current = current !== null && current.data !== "&" ? current : null, current !== null && (workInProgress.memoizedState = {
        dehydrated: current,
        treeContext: treeContextProvider !== null ? { id: treeContextId, overflow: treeContextOverflow } : null,
        retryLane: 536870912,
        hydrationErrors: null
      }, renderLanes = createFiberFromDehydratedFragment(current), renderLanes.return = workInProgress, workInProgress.child = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null)) : current = null;
      if (current === null)
        throw throwOnHydrationMismatch(workInProgress);
      isSuspenseInstanceFallback(current) ? workInProgress.lanes = 32 : workInProgress.lanes = 536870912;
      return null;
    }
    var nextPrimaryChildren = nextProps.children;
    nextProps = nextProps.fallback;
    if (showFallback)
      return reuseSuspenseHandlerOnStack(workInProgress), showFallback = workInProgress.mode, nextPrimaryChildren = mountWorkInProgressOffscreenFiber({ mode: "hidden", children: nextPrimaryChildren }, showFallback), nextProps = createFiberFromFragment(nextProps, showFallback, renderLanes, null), nextPrimaryChildren.return = workInProgress, nextProps.return = workInProgress, nextPrimaryChildren.sibling = nextProps, workInProgress.child = nextPrimaryChildren, nextProps = workInProgress.child, nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes), nextProps.childLanes = getRemainingWorkInPrimaryTree(current, JSCompiler_temp, renderLanes), workInProgress.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(null, nextProps);
    pushPrimaryTreeSuspenseHandler(workInProgress);
    return mountSuspensePrimaryChildren(workInProgress, nextPrimaryChildren);
  }
  var prevState = current.memoizedState;
  if (prevState !== null && (nextPrimaryChildren = prevState.dehydrated, nextPrimaryChildren !== null)) {
    if (didSuspend)
      workInProgress.flags & 256 ? (pushPrimaryTreeSuspenseHandler(workInProgress), workInProgress.flags &= -257, workInProgress = retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes)) : workInProgress.memoizedState !== null ? (reuseSuspenseHandlerOnStack(workInProgress), workInProgress.child = current.child, workInProgress.flags |= 128, workInProgress = null) : (reuseSuspenseHandlerOnStack(workInProgress), nextPrimaryChildren = nextProps.fallback, showFallback = workInProgress.mode, nextProps = mountWorkInProgressOffscreenFiber({ mode: "visible", children: nextProps.children }, showFallback), nextPrimaryChildren = createFiberFromFragment(nextPrimaryChildren, showFallback, renderLanes, null), nextPrimaryChildren.flags |= 2, nextProps.return = workInProgress, nextPrimaryChildren.return = workInProgress, nextProps.sibling = nextPrimaryChildren, workInProgress.child = nextProps, reconcileChildFibers(workInProgress, current.child, null, renderLanes), nextProps = workInProgress.child, nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes), nextProps.childLanes = getRemainingWorkInPrimaryTree(current, JSCompiler_temp, renderLanes), workInProgress.memoizedState = SUSPENDED_MARKER, workInProgress = bailoutOffscreenComponent(null, nextProps));
    else if (pushPrimaryTreeSuspenseHandler(workInProgress), isSuspenseInstanceFallback(nextPrimaryChildren)) {
      JSCompiler_temp = nextPrimaryChildren.nextSibling && nextPrimaryChildren.nextSibling.dataset;
      if (JSCompiler_temp)
        var digest = JSCompiler_temp.dgst;
      JSCompiler_temp = digest;
      nextProps = Error(formatProdErrorMessage2(419));
      nextProps.stack = "";
      nextProps.digest = JSCompiler_temp;
      queueHydrationError({ value: nextProps, source: null, stack: null });
      workInProgress = retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
    } else if (didReceiveUpdate || propagateParentContextChanges(current, workInProgress, renderLanes, false), JSCompiler_temp = (renderLanes & current.childLanes) !== 0, didReceiveUpdate || JSCompiler_temp) {
      JSCompiler_temp = workInProgressRoot;
      if (JSCompiler_temp !== null && (nextProps = getBumpedLaneForHydration(JSCompiler_temp, renderLanes), nextProps !== 0 && nextProps !== prevState.retryLane))
        throw prevState.retryLane = nextProps, enqueueConcurrentRenderForLane(current, nextProps), scheduleUpdateOnFiber(JSCompiler_temp, current, nextProps), SelectiveHydrationException;
      isSuspenseInstancePending(nextPrimaryChildren) || renderDidSuspendDelayIfPossible();
      workInProgress = retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes);
    } else
      isSuspenseInstancePending(nextPrimaryChildren) ? (workInProgress.flags |= 192, workInProgress.child = current.child, workInProgress = null) : (current = prevState.treeContext, nextHydratableInstance = getNextHydratable(nextPrimaryChildren.nextSibling), hydrationParentFiber = workInProgress, isHydrating = true, hydrationErrors = null, rootOrSingletonContext = false, current !== null && restoreSuspendedTreeContext(workInProgress, current), workInProgress = mountSuspensePrimaryChildren(workInProgress, nextProps.children), workInProgress.flags |= 4096);
    return workInProgress;
  }
  if (showFallback)
    return reuseSuspenseHandlerOnStack(workInProgress), nextPrimaryChildren = nextProps.fallback, showFallback = workInProgress.mode, prevState = current.child, digest = prevState.sibling, nextProps = createWorkInProgress(prevState, {
      mode: "hidden",
      children: nextProps.children
    }), nextProps.subtreeFlags = prevState.subtreeFlags & 65011712, digest !== null ? nextPrimaryChildren = createWorkInProgress(digest, nextPrimaryChildren) : (nextPrimaryChildren = createFiberFromFragment(nextPrimaryChildren, showFallback, renderLanes, null), nextPrimaryChildren.flags |= 2), nextPrimaryChildren.return = workInProgress, nextProps.return = workInProgress, nextProps.sibling = nextPrimaryChildren, workInProgress.child = nextProps, bailoutOffscreenComponent(null, nextProps), nextProps = workInProgress.child, nextPrimaryChildren = current.child.memoizedState, nextPrimaryChildren === null ? nextPrimaryChildren = mountSuspenseOffscreenState(renderLanes) : (showFallback = nextPrimaryChildren.cachePool, showFallback !== null ? (prevState = CacheContext._currentValue, showFallback = showFallback.parent !== prevState ? { parent: prevState, pool: prevState } : showFallback) : showFallback = getSuspendedCache(), nextPrimaryChildren = {
      baseLanes: nextPrimaryChildren.baseLanes | renderLanes,
      cachePool: showFallback
    }), nextProps.memoizedState = nextPrimaryChildren, nextProps.childLanes = getRemainingWorkInPrimaryTree(current, JSCompiler_temp, renderLanes), workInProgress.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(current.child, nextProps);
  pushPrimaryTreeSuspenseHandler(workInProgress);
  renderLanes = current.child;
  current = renderLanes.sibling;
  renderLanes = createWorkInProgress(renderLanes, {
    mode: "visible",
    children: nextProps.children
  });
  renderLanes.return = workInProgress;
  renderLanes.sibling = null;
  current !== null && (JSCompiler_temp = workInProgress.deletions, JSCompiler_temp === null ? (workInProgress.deletions = [current], workInProgress.flags |= 16) : JSCompiler_temp.push(current));
  workInProgress.child = renderLanes;
  workInProgress.memoizedState = null;
  return renderLanes;
}
function mountSuspensePrimaryChildren(workInProgress, primaryChildren) {
  primaryChildren = mountWorkInProgressOffscreenFiber({ mode: "visible", children: primaryChildren }, workInProgress.mode);
  primaryChildren.return = workInProgress;
  return workInProgress.child = primaryChildren;
}
function mountWorkInProgressOffscreenFiber(offscreenProps, mode) {
  offscreenProps = createFiberImplClass(22, offscreenProps, null, mode);
  offscreenProps.lanes = 0;
  return offscreenProps;
}
function retrySuspenseComponentWithoutHydrating(current, workInProgress, renderLanes) {
  reconcileChildFibers(workInProgress, current.child, null, renderLanes);
  current = mountSuspensePrimaryChildren(workInProgress, workInProgress.pendingProps.children);
  current.flags |= 2;
  workInProgress.memoizedState = null;
  return current;
}
function scheduleSuspenseWorkOnFiber(fiber, renderLanes, propagationRoot) {
  fiber.lanes |= renderLanes;
  var alternate = fiber.alternate;
  alternate !== null && (alternate.lanes |= renderLanes);
  scheduleContextWorkOnParentPath(fiber.return, renderLanes, propagationRoot);
}
function initSuspenseListRenderState(workInProgress, isBackwards, tail, lastContentRow, tailMode, treeForkCount) {
  var renderState = workInProgress.memoizedState;
  renderState === null ? workInProgress.memoizedState = {
    isBackwards,
    rendering: null,
    renderingStartTime: 0,
    last: lastContentRow,
    tail,
    tailMode,
    treeForkCount
  } : (renderState.isBackwards = isBackwards, renderState.rendering = null, renderState.renderingStartTime = 0, renderState.last = lastContentRow, renderState.tail = tail, renderState.tailMode = tailMode, renderState.treeForkCount = treeForkCount);
}
function updateSuspenseListComponent(current, workInProgress, renderLanes) {
  var nextProps = workInProgress.pendingProps, revealOrder = nextProps.revealOrder, tailMode = nextProps.tail;
  nextProps = nextProps.children;
  var suspenseContext = suspenseStackCursor.current, shouldForceFallback = (suspenseContext & 2) !== 0;
  shouldForceFallback ? (suspenseContext = suspenseContext & 1 | 2, workInProgress.flags |= 128) : suspenseContext &= 1;
  push2(suspenseStackCursor, suspenseContext);
  reconcileChildren(current, workInProgress, nextProps, renderLanes);
  nextProps = isHydrating ? treeForkCount : 0;
  if (!shouldForceFallback && current !== null && (current.flags & 128) !== 0)
    a:
      for (current = workInProgress.child;current !== null; ) {
        if (current.tag === 13)
          current.memoizedState !== null && scheduleSuspenseWorkOnFiber(current, renderLanes, workInProgress);
        else if (current.tag === 19)
          scheduleSuspenseWorkOnFiber(current, renderLanes, workInProgress);
        else if (current.child !== null) {
          current.child.return = current;
          current = current.child;
          continue;
        }
        if (current === workInProgress)
          break a;
        for (;current.sibling === null; ) {
          if (current.return === null || current.return === workInProgress)
            break a;
          current = current.return;
        }
        current.sibling.return = current.return;
        current = current.sibling;
      }
  switch (revealOrder) {
    case "forwards":
      renderLanes = workInProgress.child;
      for (revealOrder = null;renderLanes !== null; )
        current = renderLanes.alternate, current !== null && findFirstSuspended(current) === null && (revealOrder = renderLanes), renderLanes = renderLanes.sibling;
      renderLanes = revealOrder;
      renderLanes === null ? (revealOrder = workInProgress.child, workInProgress.child = null) : (revealOrder = renderLanes.sibling, renderLanes.sibling = null);
      initSuspenseListRenderState(workInProgress, false, revealOrder, renderLanes, tailMode, nextProps);
      break;
    case "backwards":
    case "unstable_legacy-backwards":
      renderLanes = null;
      revealOrder = workInProgress.child;
      for (workInProgress.child = null;revealOrder !== null; ) {
        current = revealOrder.alternate;
        if (current !== null && findFirstSuspended(current) === null) {
          workInProgress.child = revealOrder;
          break;
        }
        current = revealOrder.sibling;
        revealOrder.sibling = renderLanes;
        renderLanes = revealOrder;
        revealOrder = current;
      }
      initSuspenseListRenderState(workInProgress, true, renderLanes, null, tailMode, nextProps);
      break;
    case "together":
      initSuspenseListRenderState(workInProgress, false, null, null, undefined, nextProps);
      break;
    default:
      workInProgress.memoizedState = null;
  }
  return workInProgress.child;
}
function bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes) {
  current !== null && (workInProgress.dependencies = current.dependencies);
  workInProgressRootSkippedLanes |= workInProgress.lanes;
  if ((renderLanes & workInProgress.childLanes) === 0)
    if (current !== null) {
      if (propagateParentContextChanges(current, workInProgress, renderLanes, false), (renderLanes & workInProgress.childLanes) === 0)
        return null;
    } else
      return null;
  if (current !== null && workInProgress.child !== current.child)
    throw Error(formatProdErrorMessage2(153));
  if (workInProgress.child !== null) {
    current = workInProgress.child;
    renderLanes = createWorkInProgress(current, current.pendingProps);
    workInProgress.child = renderLanes;
    for (renderLanes.return = workInProgress;current.sibling !== null; )
      current = current.sibling, renderLanes = renderLanes.sibling = createWorkInProgress(current, current.pendingProps), renderLanes.return = workInProgress;
    renderLanes.sibling = null;
  }
  return workInProgress.child;
}
function checkScheduledUpdateOrContext(current, renderLanes) {
  if ((current.lanes & renderLanes) !== 0)
    return true;
  current = current.dependencies;
  return current !== null && checkIfContextChanged(current) ? true : false;
}
function attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress, renderLanes) {
  switch (workInProgress.tag) {
    case 3:
      pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
      pushProvider(workInProgress, CacheContext, current.memoizedState.cache);
      resetHydrationState();
      break;
    case 27:
    case 5:
      pushHostContext(workInProgress);
      break;
    case 4:
      pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
      break;
    case 10:
      pushProvider(workInProgress, workInProgress.type, workInProgress.memoizedProps.value);
      break;
    case 31:
      if (workInProgress.memoizedState !== null)
        return workInProgress.flags |= 128, pushDehydratedActivitySuspenseHandler(workInProgress), null;
      break;
    case 13:
      var state$102 = workInProgress.memoizedState;
      if (state$102 !== null) {
        if (state$102.dehydrated !== null)
          return pushPrimaryTreeSuspenseHandler(workInProgress), workInProgress.flags |= 128, null;
        if ((renderLanes & workInProgress.child.childLanes) !== 0)
          return updateSuspenseComponent(current, workInProgress, renderLanes);
        pushPrimaryTreeSuspenseHandler(workInProgress);
        current = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
        return current !== null ? current.sibling : null;
      }
      pushPrimaryTreeSuspenseHandler(workInProgress);
      break;
    case 19:
      var didSuspendBefore = (current.flags & 128) !== 0;
      state$102 = (renderLanes & workInProgress.childLanes) !== 0;
      state$102 || (propagateParentContextChanges(current, workInProgress, renderLanes, false), state$102 = (renderLanes & workInProgress.childLanes) !== 0);
      if (didSuspendBefore) {
        if (state$102)
          return updateSuspenseListComponent(current, workInProgress, renderLanes);
        workInProgress.flags |= 128;
      }
      didSuspendBefore = workInProgress.memoizedState;
      didSuspendBefore !== null && (didSuspendBefore.rendering = null, didSuspendBefore.tail = null, didSuspendBefore.lastEffect = null);
      push2(suspenseStackCursor, suspenseStackCursor.current);
      if (state$102)
        break;
      else
        return null;
    case 22:
      return workInProgress.lanes = 0, updateOffscreenComponent(current, workInProgress, renderLanes, workInProgress.pendingProps);
    case 24:
      pushProvider(workInProgress, CacheContext, current.memoizedState.cache);
  }
  return bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
}
function beginWork(current, workInProgress, renderLanes) {
  if (current !== null)
    if (current.memoizedProps !== workInProgress.pendingProps)
      didReceiveUpdate = true;
    else {
      if (!checkScheduledUpdateOrContext(current, renderLanes) && (workInProgress.flags & 128) === 0)
        return didReceiveUpdate = false, attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress, renderLanes);
      didReceiveUpdate = (current.flags & 131072) !== 0 ? true : false;
    }
  else
    didReceiveUpdate = false, isHydrating && (workInProgress.flags & 1048576) !== 0 && pushTreeId(workInProgress, treeForkCount, workInProgress.index);
  workInProgress.lanes = 0;
  switch (workInProgress.tag) {
    case 16:
      a: {
        var props = workInProgress.pendingProps;
        current = resolveLazy(workInProgress.elementType);
        workInProgress.type = current;
        if (typeof current === "function")
          shouldConstruct(current) ? (props = resolveClassComponentProps(current, props), workInProgress.tag = 1, workInProgress = updateClassComponent(null, workInProgress, current, props, renderLanes)) : (workInProgress.tag = 0, workInProgress = updateFunctionComponent(null, workInProgress, current, props, renderLanes));
        else {
          if (current !== undefined && current !== null) {
            var $$typeof = current.$$typeof;
            if ($$typeof === REACT_FORWARD_REF_TYPE) {
              workInProgress.tag = 11;
              workInProgress = updateForwardRef(null, workInProgress, current, props, renderLanes);
              break a;
            } else if ($$typeof === REACT_MEMO_TYPE) {
              workInProgress.tag = 14;
              workInProgress = updateMemoComponent(null, workInProgress, current, props, renderLanes);
              break a;
            }
          }
          workInProgress = getComponentNameFromType(current) || current;
          throw Error(formatProdErrorMessage2(306, workInProgress, ""));
        }
      }
      return workInProgress;
    case 0:
      return updateFunctionComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
    case 1:
      return props = workInProgress.type, $$typeof = resolveClassComponentProps(props, workInProgress.pendingProps), updateClassComponent(current, workInProgress, props, $$typeof, renderLanes);
    case 3:
      a: {
        pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo);
        if (current === null)
          throw Error(formatProdErrorMessage2(387));
        props = workInProgress.pendingProps;
        var prevState = workInProgress.memoizedState;
        $$typeof = prevState.element;
        cloneUpdateQueue(current, workInProgress);
        processUpdateQueue(workInProgress, props, null, renderLanes);
        var nextState = workInProgress.memoizedState;
        props = nextState.cache;
        pushProvider(workInProgress, CacheContext, props);
        props !== prevState.cache && propagateContextChanges(workInProgress, [CacheContext], renderLanes, true);
        suspendIfUpdateReadFromEntangledAsyncAction();
        props = nextState.element;
        if (prevState.isDehydrated)
          if (prevState = {
            element: props,
            isDehydrated: false,
            cache: nextState.cache
          }, workInProgress.updateQueue.baseState = prevState, workInProgress.memoizedState = prevState, workInProgress.flags & 256) {
            workInProgress = mountHostRootWithoutHydrating(current, workInProgress, props, renderLanes);
            break a;
          } else if (props !== $$typeof) {
            $$typeof = createCapturedValueAtFiber(Error(formatProdErrorMessage2(424)), workInProgress);
            queueHydrationError($$typeof);
            workInProgress = mountHostRootWithoutHydrating(current, workInProgress, props, renderLanes);
            break a;
          } else {
            current = workInProgress.stateNode.containerInfo;
            switch (current.nodeType) {
              case 9:
                current = current.body;
                break;
              default:
                current = current.nodeName === "HTML" ? current.ownerDocument.body : current;
            }
            nextHydratableInstance = getNextHydratable(current.firstChild);
            hydrationParentFiber = workInProgress;
            isHydrating = true;
            hydrationErrors = null;
            rootOrSingletonContext = true;
            renderLanes = mountChildFibers(workInProgress, null, props, renderLanes);
            for (workInProgress.child = renderLanes;renderLanes; )
              renderLanes.flags = renderLanes.flags & -3 | 4096, renderLanes = renderLanes.sibling;
          }
        else {
          resetHydrationState();
          if (props === $$typeof) {
            workInProgress = bailoutOnAlreadyFinishedWork(current, workInProgress, renderLanes);
            break a;
          }
          reconcileChildren(current, workInProgress, props, renderLanes);
        }
        workInProgress = workInProgress.child;
      }
      return workInProgress;
    case 26:
      return markRef(current, workInProgress), current === null ? (renderLanes = getResource(workInProgress.type, null, workInProgress.pendingProps, null)) ? workInProgress.memoizedState = renderLanes : isHydrating || (renderLanes = workInProgress.type, current = workInProgress.pendingProps, props = getOwnerDocumentFromRootContainer(rootInstanceStackCursor.current).createElement(renderLanes), props[internalInstanceKey] = workInProgress, props[internalPropsKey] = current, setInitialProperties(props, renderLanes, current), markNodeAsHoistable(props), workInProgress.stateNode = props) : workInProgress.memoizedState = getResource(workInProgress.type, current.memoizedProps, workInProgress.pendingProps, current.memoizedState), null;
    case 27:
      return pushHostContext(workInProgress), current === null && isHydrating && (props = workInProgress.stateNode = resolveSingletonInstance(workInProgress.type, workInProgress.pendingProps, rootInstanceStackCursor.current), hydrationParentFiber = workInProgress, rootOrSingletonContext = true, $$typeof = nextHydratableInstance, isSingletonScope(workInProgress.type) ? (previousHydratableOnEnteringScopedSingleton = $$typeof, nextHydratableInstance = getNextHydratable(props.firstChild)) : nextHydratableInstance = $$typeof), reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), markRef(current, workInProgress), current === null && (workInProgress.flags |= 4194304), workInProgress.child;
    case 5:
      if (current === null && isHydrating) {
        if ($$typeof = props = nextHydratableInstance)
          props = canHydrateInstance(props, workInProgress.type, workInProgress.pendingProps, rootOrSingletonContext), props !== null ? (workInProgress.stateNode = props, hydrationParentFiber = workInProgress, nextHydratableInstance = getNextHydratable(props.firstChild), rootOrSingletonContext = false, $$typeof = true) : $$typeof = false;
        $$typeof || throwOnHydrationMismatch(workInProgress);
      }
      pushHostContext(workInProgress);
      $$typeof = workInProgress.type;
      prevState = workInProgress.pendingProps;
      nextState = current !== null ? current.memoizedProps : null;
      props = prevState.children;
      shouldSetTextContent($$typeof, prevState) ? props = null : nextState !== null && shouldSetTextContent($$typeof, nextState) && (workInProgress.flags |= 32);
      workInProgress.memoizedState !== null && ($$typeof = renderWithHooks(current, workInProgress, TransitionAwareHostComponent, null, null, renderLanes), HostTransitionContext._currentValue = $$typeof);
      markRef(current, workInProgress);
      reconcileChildren(current, workInProgress, props, renderLanes);
      return workInProgress.child;
    case 6:
      if (current === null && isHydrating) {
        if (current = renderLanes = nextHydratableInstance)
          renderLanes = canHydrateTextInstance(renderLanes, workInProgress.pendingProps, rootOrSingletonContext), renderLanes !== null ? (workInProgress.stateNode = renderLanes, hydrationParentFiber = workInProgress, nextHydratableInstance = null, current = true) : current = false;
        current || throwOnHydrationMismatch(workInProgress);
      }
      return null;
    case 13:
      return updateSuspenseComponent(current, workInProgress, renderLanes);
    case 4:
      return pushHostContainer(workInProgress, workInProgress.stateNode.containerInfo), props = workInProgress.pendingProps, current === null ? workInProgress.child = reconcileChildFibers(workInProgress, null, props, renderLanes) : reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
    case 11:
      return updateForwardRef(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
    case 7:
      return reconcileChildren(current, workInProgress, workInProgress.pendingProps, renderLanes), workInProgress.child;
    case 8:
      return reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
    case 12:
      return reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
    case 10:
      return props = workInProgress.pendingProps, pushProvider(workInProgress, workInProgress.type, props.value), reconcileChildren(current, workInProgress, props.children, renderLanes), workInProgress.child;
    case 9:
      return $$typeof = workInProgress.type._context, props = workInProgress.pendingProps.children, prepareToReadContext(workInProgress), $$typeof = readContext($$typeof), props = props($$typeof), workInProgress.flags |= 1, reconcileChildren(current, workInProgress, props, renderLanes), workInProgress.child;
    case 14:
      return updateMemoComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
    case 15:
      return updateSimpleMemoComponent(current, workInProgress, workInProgress.type, workInProgress.pendingProps, renderLanes);
    case 19:
      return updateSuspenseListComponent(current, workInProgress, renderLanes);
    case 31:
      return updateActivityComponent(current, workInProgress, renderLanes);
    case 22:
      return updateOffscreenComponent(current, workInProgress, renderLanes, workInProgress.pendingProps);
    case 24:
      return prepareToReadContext(workInProgress), props = readContext(CacheContext), current === null ? ($$typeof = peekCacheFromPool(), $$typeof === null && ($$typeof = workInProgressRoot, prevState = createCache(), $$typeof.pooledCache = prevState, prevState.refCount++, prevState !== null && ($$typeof.pooledCacheLanes |= renderLanes), $$typeof = prevState), workInProgress.memoizedState = { parent: props, cache: $$typeof }, initializeUpdateQueue(workInProgress), pushProvider(workInProgress, CacheContext, $$typeof)) : ((current.lanes & renderLanes) !== 0 && (cloneUpdateQueue(current, workInProgress), processUpdateQueue(workInProgress, null, null, renderLanes), suspendIfUpdateReadFromEntangledAsyncAction()), $$typeof = current.memoizedState, prevState = workInProgress.memoizedState, $$typeof.parent !== props ? ($$typeof = { parent: props, cache: props }, workInProgress.memoizedState = $$typeof, workInProgress.lanes === 0 && (workInProgress.memoizedState = workInProgress.updateQueue.baseState = $$typeof), pushProvider(workInProgress, CacheContext, props)) : (props = prevState.cache, pushProvider(workInProgress, CacheContext, props), props !== $$typeof.cache && propagateContextChanges(workInProgress, [CacheContext], renderLanes, true))), reconcileChildren(current, workInProgress, workInProgress.pendingProps.children, renderLanes), workInProgress.child;
    case 29:
      throw workInProgress.pendingProps;
  }
  throw Error(formatProdErrorMessage2(156, workInProgress.tag));
}
function markUpdate(workInProgress) {
  workInProgress.flags |= 4;
}
function preloadInstanceAndSuspendIfNeeded(workInProgress, type, oldProps, newProps, renderLanes) {
  if (type = (workInProgress.mode & 32) !== 0)
    type = false;
  if (type) {
    if (workInProgress.flags |= 16777216, (renderLanes & 335544128) === renderLanes)
      if (workInProgress.stateNode.complete)
        workInProgress.flags |= 8192;
      else if (shouldRemainOnPreviousScreen())
        workInProgress.flags |= 8192;
      else
        throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
  } else
    workInProgress.flags &= -16777217;
}
function preloadResourceAndSuspendIfNeeded(workInProgress, resource) {
  if (resource.type !== "stylesheet" || (resource.state.loading & 4) !== 0)
    workInProgress.flags &= -16777217;
  else if (workInProgress.flags |= 16777216, !preloadResource(resource))
    if (shouldRemainOnPreviousScreen())
      workInProgress.flags |= 8192;
    else
      throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
}
function scheduleRetryEffect(workInProgress, retryQueue) {
  retryQueue !== null && (workInProgress.flags |= 4);
  workInProgress.flags & 16384 && (retryQueue = workInProgress.tag !== 22 ? claimNextRetryLane() : 536870912, workInProgress.lanes |= retryQueue, workInProgressSuspendedRetryLanes |= retryQueue);
}
function cutOffTailIfNeeded(renderState, hasRenderedATailFallback) {
  if (!isHydrating)
    switch (renderState.tailMode) {
      case "hidden":
        hasRenderedATailFallback = renderState.tail;
        for (var lastTailNode = null;hasRenderedATailFallback !== null; )
          hasRenderedATailFallback.alternate !== null && (lastTailNode = hasRenderedATailFallback), hasRenderedATailFallback = hasRenderedATailFallback.sibling;
        lastTailNode === null ? renderState.tail = null : lastTailNode.sibling = null;
        break;
      case "collapsed":
        lastTailNode = renderState.tail;
        for (var lastTailNode$106 = null;lastTailNode !== null; )
          lastTailNode.alternate !== null && (lastTailNode$106 = lastTailNode), lastTailNode = lastTailNode.sibling;
        lastTailNode$106 === null ? hasRenderedATailFallback || renderState.tail === null ? renderState.tail = null : renderState.tail.sibling = null : lastTailNode$106.sibling = null;
    }
}
function bubbleProperties(completedWork) {
  var didBailout = completedWork.alternate !== null && completedWork.alternate.child === completedWork.child, newChildLanes = 0, subtreeFlags = 0;
  if (didBailout)
    for (var child$107 = completedWork.child;child$107 !== null; )
      newChildLanes |= child$107.lanes | child$107.childLanes, subtreeFlags |= child$107.subtreeFlags & 65011712, subtreeFlags |= child$107.flags & 65011712, child$107.return = completedWork, child$107 = child$107.sibling;
  else
    for (child$107 = completedWork.child;child$107 !== null; )
      newChildLanes |= child$107.lanes | child$107.childLanes, subtreeFlags |= child$107.subtreeFlags, subtreeFlags |= child$107.flags, child$107.return = completedWork, child$107 = child$107.sibling;
  completedWork.subtreeFlags |= subtreeFlags;
  completedWork.childLanes = newChildLanes;
  return didBailout;
}
function completeWork(current, workInProgress, renderLanes) {
  var newProps = workInProgress.pendingProps;
  popTreeContext(workInProgress);
  switch (workInProgress.tag) {
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return bubbleProperties(workInProgress), null;
    case 1:
      return bubbleProperties(workInProgress), null;
    case 3:
      renderLanes = workInProgress.stateNode;
      newProps = null;
      current !== null && (newProps = current.memoizedState.cache);
      workInProgress.memoizedState.cache !== newProps && (workInProgress.flags |= 2048);
      popProvider(CacheContext);
      popHostContainer();
      renderLanes.pendingContext && (renderLanes.context = renderLanes.pendingContext, renderLanes.pendingContext = null);
      if (current === null || current.child === null)
        popHydrationState(workInProgress) ? markUpdate(workInProgress) : current === null || current.memoizedState.isDehydrated && (workInProgress.flags & 256) === 0 || (workInProgress.flags |= 1024, upgradeHydrationErrorsToRecoverable());
      bubbleProperties(workInProgress);
      return null;
    case 26:
      var { type, memoizedState: nextResource } = workInProgress;
      current === null ? (markUpdate(workInProgress), nextResource !== null ? (bubbleProperties(workInProgress), preloadResourceAndSuspendIfNeeded(workInProgress, nextResource)) : (bubbleProperties(workInProgress), preloadInstanceAndSuspendIfNeeded(workInProgress, type, null, newProps, renderLanes))) : nextResource ? nextResource !== current.memoizedState ? (markUpdate(workInProgress), bubbleProperties(workInProgress), preloadResourceAndSuspendIfNeeded(workInProgress, nextResource)) : (bubbleProperties(workInProgress), workInProgress.flags &= -16777217) : (current = current.memoizedProps, current !== newProps && markUpdate(workInProgress), bubbleProperties(workInProgress), preloadInstanceAndSuspendIfNeeded(workInProgress, type, current, newProps, renderLanes));
      return null;
    case 27:
      popHostContext(workInProgress);
      renderLanes = rootInstanceStackCursor.current;
      type = workInProgress.type;
      if (current !== null && workInProgress.stateNode != null)
        current.memoizedProps !== newProps && markUpdate(workInProgress);
      else {
        if (!newProps) {
          if (workInProgress.stateNode === null)
            throw Error(formatProdErrorMessage2(166));
          bubbleProperties(workInProgress);
          return null;
        }
        current = contextStackCursor.current;
        popHydrationState(workInProgress) ? prepareToHydrateHostInstance(workInProgress, current) : (current = resolveSingletonInstance(type, newProps, renderLanes), workInProgress.stateNode = current, markUpdate(workInProgress));
      }
      bubbleProperties(workInProgress);
      return null;
    case 5:
      popHostContext(workInProgress);
      type = workInProgress.type;
      if (current !== null && workInProgress.stateNode != null)
        current.memoizedProps !== newProps && markUpdate(workInProgress);
      else {
        if (!newProps) {
          if (workInProgress.stateNode === null)
            throw Error(formatProdErrorMessage2(166));
          bubbleProperties(workInProgress);
          return null;
        }
        nextResource = contextStackCursor.current;
        if (popHydrationState(workInProgress))
          prepareToHydrateHostInstance(workInProgress, nextResource);
        else {
          var ownerDocument = getOwnerDocumentFromRootContainer(rootInstanceStackCursor.current);
          switch (nextResource) {
            case 1:
              nextResource = ownerDocument.createElementNS("http://www.w3.org/2000/svg", type);
              break;
            case 2:
              nextResource = ownerDocument.createElementNS("http://www.w3.org/1998/Math/MathML", type);
              break;
            default:
              switch (type) {
                case "svg":
                  nextResource = ownerDocument.createElementNS("http://www.w3.org/2000/svg", type);
                  break;
                case "math":
                  nextResource = ownerDocument.createElementNS("http://www.w3.org/1998/Math/MathML", type);
                  break;
                case "script":
                  nextResource = ownerDocument.createElement("div");
                  nextResource.innerHTML = "<script></script>";
                  nextResource = nextResource.removeChild(nextResource.firstChild);
                  break;
                case "select":
                  nextResource = typeof newProps.is === "string" ? ownerDocument.createElement("select", {
                    is: newProps.is
                  }) : ownerDocument.createElement("select");
                  newProps.multiple ? nextResource.multiple = true : newProps.size && (nextResource.size = newProps.size);
                  break;
                default:
                  nextResource = typeof newProps.is === "string" ? ownerDocument.createElement(type, { is: newProps.is }) : ownerDocument.createElement(type);
              }
          }
          nextResource[internalInstanceKey] = workInProgress;
          nextResource[internalPropsKey] = newProps;
          a:
            for (ownerDocument = workInProgress.child;ownerDocument !== null; ) {
              if (ownerDocument.tag === 5 || ownerDocument.tag === 6)
                nextResource.appendChild(ownerDocument.stateNode);
              else if (ownerDocument.tag !== 4 && ownerDocument.tag !== 27 && ownerDocument.child !== null) {
                ownerDocument.child.return = ownerDocument;
                ownerDocument = ownerDocument.child;
                continue;
              }
              if (ownerDocument === workInProgress)
                break a;
              for (;ownerDocument.sibling === null; ) {
                if (ownerDocument.return === null || ownerDocument.return === workInProgress)
                  break a;
                ownerDocument = ownerDocument.return;
              }
              ownerDocument.sibling.return = ownerDocument.return;
              ownerDocument = ownerDocument.sibling;
            }
          workInProgress.stateNode = nextResource;
          a:
            switch (setInitialProperties(nextResource, type, newProps), type) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                newProps = !!newProps.autoFocus;
                break a;
              case "img":
                newProps = true;
                break a;
              default:
                newProps = false;
            }
          newProps && markUpdate(workInProgress);
        }
      }
      bubbleProperties(workInProgress);
      preloadInstanceAndSuspendIfNeeded(workInProgress, workInProgress.type, current === null ? null : current.memoizedProps, workInProgress.pendingProps, renderLanes);
      return null;
    case 6:
      if (current && workInProgress.stateNode != null)
        current.memoizedProps !== newProps && markUpdate(workInProgress);
      else {
        if (typeof newProps !== "string" && workInProgress.stateNode === null)
          throw Error(formatProdErrorMessage2(166));
        current = rootInstanceStackCursor.current;
        if (popHydrationState(workInProgress)) {
          current = workInProgress.stateNode;
          renderLanes = workInProgress.memoizedProps;
          newProps = null;
          type = hydrationParentFiber;
          if (type !== null)
            switch (type.tag) {
              case 27:
              case 5:
                newProps = type.memoizedProps;
            }
          current[internalInstanceKey] = workInProgress;
          current = current.nodeValue === renderLanes || newProps !== null && newProps.suppressHydrationWarning === true || checkForUnmatchedText(current.nodeValue, renderLanes) ? true : false;
          current || throwOnHydrationMismatch(workInProgress, true);
        } else
          current = getOwnerDocumentFromRootContainer(current).createTextNode(newProps), current[internalInstanceKey] = workInProgress, workInProgress.stateNode = current;
      }
      bubbleProperties(workInProgress);
      return null;
    case 31:
      renderLanes = workInProgress.memoizedState;
      if (current === null || current.memoizedState !== null) {
        newProps = popHydrationState(workInProgress);
        if (renderLanes !== null) {
          if (current === null) {
            if (!newProps)
              throw Error(formatProdErrorMessage2(318));
            current = workInProgress.memoizedState;
            current = current !== null ? current.dehydrated : null;
            if (!current)
              throw Error(formatProdErrorMessage2(557));
            current[internalInstanceKey] = workInProgress;
          } else
            resetHydrationState(), (workInProgress.flags & 128) === 0 && (workInProgress.memoizedState = null), workInProgress.flags |= 4;
          bubbleProperties(workInProgress);
          current = false;
        } else
          renderLanes = upgradeHydrationErrorsToRecoverable(), current !== null && current.memoizedState !== null && (current.memoizedState.hydrationErrors = renderLanes), current = true;
        if (!current) {
          if (workInProgress.flags & 256)
            return popSuspenseHandler(workInProgress), workInProgress;
          popSuspenseHandler(workInProgress);
          return null;
        }
        if ((workInProgress.flags & 128) !== 0)
          throw Error(formatProdErrorMessage2(558));
      }
      bubbleProperties(workInProgress);
      return null;
    case 13:
      newProps = workInProgress.memoizedState;
      if (current === null || current.memoizedState !== null && current.memoizedState.dehydrated !== null) {
        type = popHydrationState(workInProgress);
        if (newProps !== null && newProps.dehydrated !== null) {
          if (current === null) {
            if (!type)
              throw Error(formatProdErrorMessage2(318));
            type = workInProgress.memoizedState;
            type = type !== null ? type.dehydrated : null;
            if (!type)
              throw Error(formatProdErrorMessage2(317));
            type[internalInstanceKey] = workInProgress;
          } else
            resetHydrationState(), (workInProgress.flags & 128) === 0 && (workInProgress.memoizedState = null), workInProgress.flags |= 4;
          bubbleProperties(workInProgress);
          type = false;
        } else
          type = upgradeHydrationErrorsToRecoverable(), current !== null && current.memoizedState !== null && (current.memoizedState.hydrationErrors = type), type = true;
        if (!type) {
          if (workInProgress.flags & 256)
            return popSuspenseHandler(workInProgress), workInProgress;
          popSuspenseHandler(workInProgress);
          return null;
        }
      }
      popSuspenseHandler(workInProgress);
      if ((workInProgress.flags & 128) !== 0)
        return workInProgress.lanes = renderLanes, workInProgress;
      renderLanes = newProps !== null;
      current = current !== null && current.memoizedState !== null;
      renderLanes && (newProps = workInProgress.child, type = null, newProps.alternate !== null && newProps.alternate.memoizedState !== null && newProps.alternate.memoizedState.cachePool !== null && (type = newProps.alternate.memoizedState.cachePool.pool), nextResource = null, newProps.memoizedState !== null && newProps.memoizedState.cachePool !== null && (nextResource = newProps.memoizedState.cachePool.pool), nextResource !== type && (newProps.flags |= 2048));
      renderLanes !== current && renderLanes && (workInProgress.child.flags |= 8192);
      scheduleRetryEffect(workInProgress, workInProgress.updateQueue);
      bubbleProperties(workInProgress);
      return null;
    case 4:
      return popHostContainer(), current === null && listenToAllSupportedEvents(workInProgress.stateNode.containerInfo), bubbleProperties(workInProgress), null;
    case 10:
      return popProvider(workInProgress.type), bubbleProperties(workInProgress), null;
    case 19:
      pop2(suspenseStackCursor);
      newProps = workInProgress.memoizedState;
      if (newProps === null)
        return bubbleProperties(workInProgress), null;
      type = (workInProgress.flags & 128) !== 0;
      nextResource = newProps.rendering;
      if (nextResource === null)
        if (type)
          cutOffTailIfNeeded(newProps, false);
        else {
          if (workInProgressRootExitStatus !== 0 || current !== null && (current.flags & 128) !== 0)
            for (current = workInProgress.child;current !== null; ) {
              nextResource = findFirstSuspended(current);
              if (nextResource !== null) {
                workInProgress.flags |= 128;
                cutOffTailIfNeeded(newProps, false);
                current = nextResource.updateQueue;
                workInProgress.updateQueue = current;
                scheduleRetryEffect(workInProgress, current);
                workInProgress.subtreeFlags = 0;
                current = renderLanes;
                for (renderLanes = workInProgress.child;renderLanes !== null; )
                  resetWorkInProgress(renderLanes, current), renderLanes = renderLanes.sibling;
                push2(suspenseStackCursor, suspenseStackCursor.current & 1 | 2);
                isHydrating && pushTreeFork(workInProgress, newProps.treeForkCount);
                return workInProgress.child;
              }
              current = current.sibling;
            }
          newProps.tail !== null && now() > workInProgressRootRenderTargetTime && (workInProgress.flags |= 128, type = true, cutOffTailIfNeeded(newProps, false), workInProgress.lanes = 4194304);
        }
      else {
        if (!type)
          if (current = findFirstSuspended(nextResource), current !== null) {
            if (workInProgress.flags |= 128, type = true, current = current.updateQueue, workInProgress.updateQueue = current, scheduleRetryEffect(workInProgress, current), cutOffTailIfNeeded(newProps, true), newProps.tail === null && newProps.tailMode === "hidden" && !nextResource.alternate && !isHydrating)
              return bubbleProperties(workInProgress), null;
          } else
            2 * now() - newProps.renderingStartTime > workInProgressRootRenderTargetTime && renderLanes !== 536870912 && (workInProgress.flags |= 128, type = true, cutOffTailIfNeeded(newProps, false), workInProgress.lanes = 4194304);
        newProps.isBackwards ? (nextResource.sibling = workInProgress.child, workInProgress.child = nextResource) : (current = newProps.last, current !== null ? current.sibling = nextResource : workInProgress.child = nextResource, newProps.last = nextResource);
      }
      if (newProps.tail !== null)
        return current = newProps.tail, newProps.rendering = current, newProps.tail = current.sibling, newProps.renderingStartTime = now(), current.sibling = null, renderLanes = suspenseStackCursor.current, push2(suspenseStackCursor, type ? renderLanes & 1 | 2 : renderLanes & 1), isHydrating && pushTreeFork(workInProgress, newProps.treeForkCount), current;
      bubbleProperties(workInProgress);
      return null;
    case 22:
    case 23:
      return popSuspenseHandler(workInProgress), popHiddenContext(), newProps = workInProgress.memoizedState !== null, current !== null ? current.memoizedState !== null !== newProps && (workInProgress.flags |= 8192) : newProps && (workInProgress.flags |= 8192), newProps ? (renderLanes & 536870912) !== 0 && (workInProgress.flags & 128) === 0 && (bubbleProperties(workInProgress), workInProgress.subtreeFlags & 6 && (workInProgress.flags |= 8192)) : bubbleProperties(workInProgress), renderLanes = workInProgress.updateQueue, renderLanes !== null && scheduleRetryEffect(workInProgress, renderLanes.retryQueue), renderLanes = null, current !== null && current.memoizedState !== null && current.memoizedState.cachePool !== null && (renderLanes = current.memoizedState.cachePool.pool), newProps = null, workInProgress.memoizedState !== null && workInProgress.memoizedState.cachePool !== null && (newProps = workInProgress.memoizedState.cachePool.pool), newProps !== renderLanes && (workInProgress.flags |= 2048), current !== null && pop2(resumedCache), null;
    case 24:
      return renderLanes = null, current !== null && (renderLanes = current.memoizedState.cache), workInProgress.memoizedState.cache !== renderLanes && (workInProgress.flags |= 2048), popProvider(CacheContext), bubbleProperties(workInProgress), null;
    case 25:
      return null;
    case 30:
      return null;
  }
  throw Error(formatProdErrorMessage2(156, workInProgress.tag));
}
function unwindWork(current, workInProgress) {
  popTreeContext(workInProgress);
  switch (workInProgress.tag) {
    case 1:
      return current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
    case 3:
      return popProvider(CacheContext), popHostContainer(), current = workInProgress.flags, (current & 65536) !== 0 && (current & 128) === 0 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
    case 26:
    case 27:
    case 5:
      return popHostContext(workInProgress), null;
    case 31:
      if (workInProgress.memoizedState !== null) {
        popSuspenseHandler(workInProgress);
        if (workInProgress.alternate === null)
          throw Error(formatProdErrorMessage2(340));
        resetHydrationState();
      }
      current = workInProgress.flags;
      return current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
    case 13:
      popSuspenseHandler(workInProgress);
      current = workInProgress.memoizedState;
      if (current !== null && current.dehydrated !== null) {
        if (workInProgress.alternate === null)
          throw Error(formatProdErrorMessage2(340));
        resetHydrationState();
      }
      current = workInProgress.flags;
      return current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
    case 19:
      return pop2(suspenseStackCursor), null;
    case 4:
      return popHostContainer(), null;
    case 10:
      return popProvider(workInProgress.type), null;
    case 22:
    case 23:
      return popSuspenseHandler(workInProgress), popHiddenContext(), current !== null && pop2(resumedCache), current = workInProgress.flags, current & 65536 ? (workInProgress.flags = current & -65537 | 128, workInProgress) : null;
    case 24:
      return popProvider(CacheContext), null;
    case 25:
      return null;
    default:
      return null;
  }
}
function unwindInterruptedWork(current, interruptedWork) {
  popTreeContext(interruptedWork);
  switch (interruptedWork.tag) {
    case 3:
      popProvider(CacheContext);
      popHostContainer();
      break;
    case 26:
    case 27:
    case 5:
      popHostContext(interruptedWork);
      break;
    case 4:
      popHostContainer();
      break;
    case 31:
      interruptedWork.memoizedState !== null && popSuspenseHandler(interruptedWork);
      break;
    case 13:
      popSuspenseHandler(interruptedWork);
      break;
    case 19:
      pop2(suspenseStackCursor);
      break;
    case 10:
      popProvider(interruptedWork.type);
      break;
    case 22:
    case 23:
      popSuspenseHandler(interruptedWork);
      popHiddenContext();
      current !== null && pop2(resumedCache);
      break;
    case 24:
      popProvider(CacheContext);
  }
}
function commitHookEffectListMount(flags, finishedWork) {
  try {
    var updateQueue = finishedWork.updateQueue, lastEffect = updateQueue !== null ? updateQueue.lastEffect : null;
    if (lastEffect !== null) {
      var firstEffect = lastEffect.next;
      updateQueue = firstEffect;
      do {
        if ((updateQueue.tag & flags) === flags) {
          lastEffect = undefined;
          var create = updateQueue.create, inst = updateQueue.inst;
          lastEffect = create();
          inst.destroy = lastEffect;
        }
        updateQueue = updateQueue.next;
      } while (updateQueue !== firstEffect);
    }
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHookEffectListUnmount(flags, finishedWork, nearestMountedAncestor$jscomp$0) {
  try {
    var updateQueue = finishedWork.updateQueue, lastEffect = updateQueue !== null ? updateQueue.lastEffect : null;
    if (lastEffect !== null) {
      var firstEffect = lastEffect.next;
      updateQueue = firstEffect;
      do {
        if ((updateQueue.tag & flags) === flags) {
          var inst = updateQueue.inst, destroy = inst.destroy;
          if (destroy !== undefined) {
            inst.destroy = undefined;
            lastEffect = finishedWork;
            var nearestMountedAncestor = nearestMountedAncestor$jscomp$0, destroy_ = destroy;
            try {
              destroy_();
            } catch (error) {
              captureCommitPhaseError(lastEffect, nearestMountedAncestor, error);
            }
          }
        }
        updateQueue = updateQueue.next;
      } while (updateQueue !== firstEffect);
    }
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitClassCallbacks(finishedWork) {
  var updateQueue = finishedWork.updateQueue;
  if (updateQueue !== null) {
    var instance = finishedWork.stateNode;
    try {
      commitCallbacks(updateQueue, instance);
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
}
function safelyCallComponentWillUnmount(current, nearestMountedAncestor, instance) {
  instance.props = resolveClassComponentProps(current.type, current.memoizedProps);
  instance.state = current.memoizedState;
  try {
    instance.componentWillUnmount();
  } catch (error) {
    captureCommitPhaseError(current, nearestMountedAncestor, error);
  }
}
function safelyAttachRef(current, nearestMountedAncestor) {
  try {
    var ref = current.ref;
    if (ref !== null) {
      switch (current.tag) {
        case 26:
        case 27:
        case 5:
          var instanceToUse = current.stateNode;
          break;
        case 30:
          instanceToUse = current.stateNode;
          break;
        default:
          instanceToUse = current.stateNode;
      }
      typeof ref === "function" ? current.refCleanup = ref(instanceToUse) : ref.current = instanceToUse;
    }
  } catch (error) {
    captureCommitPhaseError(current, nearestMountedAncestor, error);
  }
}
function safelyDetachRef(current, nearestMountedAncestor) {
  var ref = current.ref, refCleanup = current.refCleanup;
  if (ref !== null)
    if (typeof refCleanup === "function")
      try {
        refCleanup();
      } catch (error) {
        captureCommitPhaseError(current, nearestMountedAncestor, error);
      } finally {
        current.refCleanup = null, current = current.alternate, current != null && (current.refCleanup = null);
      }
    else if (typeof ref === "function")
      try {
        ref(null);
      } catch (error$140) {
        captureCommitPhaseError(current, nearestMountedAncestor, error$140);
      }
    else
      ref.current = null;
}
function commitHostMount(finishedWork) {
  var { type, memoizedProps: props, stateNode: instance } = finishedWork;
  try {
    a:
      switch (type) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          props.autoFocus && instance.focus();
          break a;
        case "img":
          props.src ? instance.src = props.src : props.srcSet && (instance.srcset = props.srcSet);
      }
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitHostUpdate(finishedWork, newProps, oldProps) {
  try {
    var domElement = finishedWork.stateNode;
    updateProperties(domElement, finishedWork.type, oldProps, newProps);
    domElement[internalPropsKey] = newProps;
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function isHostParent(fiber) {
  return fiber.tag === 5 || fiber.tag === 3 || fiber.tag === 26 || fiber.tag === 27 && isSingletonScope(fiber.type) || fiber.tag === 4;
}
function getHostSibling(fiber) {
  a:
    for (;; ) {
      for (;fiber.sibling === null; ) {
        if (fiber.return === null || isHostParent(fiber.return))
          return null;
        fiber = fiber.return;
      }
      fiber.sibling.return = fiber.return;
      for (fiber = fiber.sibling;fiber.tag !== 5 && fiber.tag !== 6 && fiber.tag !== 18; ) {
        if (fiber.tag === 27 && isSingletonScope(fiber.type))
          continue a;
        if (fiber.flags & 2)
          continue a;
        if (fiber.child === null || fiber.tag === 4)
          continue a;
        else
          fiber.child.return = fiber, fiber = fiber.child;
      }
      if (!(fiber.flags & 2))
        return fiber.stateNode;
    }
}
function insertOrAppendPlacementNodeIntoContainer(node, before, parent) {
  var tag = node.tag;
  if (tag === 5 || tag === 6)
    node = node.stateNode, before ? (parent.nodeType === 9 ? parent.body : parent.nodeName === "HTML" ? parent.ownerDocument.body : parent).insertBefore(node, before) : (before = parent.nodeType === 9 ? parent.body : parent.nodeName === "HTML" ? parent.ownerDocument.body : parent, before.appendChild(node), parent = parent._reactRootContainer, parent !== null && parent !== undefined || before.onclick !== null || (before.onclick = noop$1));
  else if (tag !== 4 && (tag === 27 && isSingletonScope(node.type) && (parent = node.stateNode, before = null), node = node.child, node !== null))
    for (insertOrAppendPlacementNodeIntoContainer(node, before, parent), node = node.sibling;node !== null; )
      insertOrAppendPlacementNodeIntoContainer(node, before, parent), node = node.sibling;
}
function insertOrAppendPlacementNode(node, before, parent) {
  var tag = node.tag;
  if (tag === 5 || tag === 6)
    node = node.stateNode, before ? parent.insertBefore(node, before) : parent.appendChild(node);
  else if (tag !== 4 && (tag === 27 && isSingletonScope(node.type) && (parent = node.stateNode), node = node.child, node !== null))
    for (insertOrAppendPlacementNode(node, before, parent), node = node.sibling;node !== null; )
      insertOrAppendPlacementNode(node, before, parent), node = node.sibling;
}
function commitHostSingletonAcquisition(finishedWork) {
  var { stateNode: singleton, memoizedProps: props } = finishedWork;
  try {
    for (var type = finishedWork.type, attributes = singleton.attributes;attributes.length; )
      singleton.removeAttributeNode(attributes[0]);
    setInitialProperties(singleton, type, props);
    singleton[internalInstanceKey] = finishedWork;
    singleton[internalPropsKey] = props;
  } catch (error) {
    captureCommitPhaseError(finishedWork, finishedWork.return, error);
  }
}
function commitBeforeMutationEffects(root, firstChild) {
  root = root.containerInfo;
  eventsEnabled = _enabled;
  root = getActiveElementDeep(root);
  if (hasSelectionCapabilities(root)) {
    if ("selectionStart" in root)
      var JSCompiler_temp = {
        start: root.selectionStart,
        end: root.selectionEnd
      };
    else
      a: {
        JSCompiler_temp = (JSCompiler_temp = root.ownerDocument) && JSCompiler_temp.defaultView || window;
        var selection = JSCompiler_temp.getSelection && JSCompiler_temp.getSelection();
        if (selection && selection.rangeCount !== 0) {
          JSCompiler_temp = selection.anchorNode;
          var anchorOffset = selection.anchorOffset, focusNode = selection.focusNode;
          selection = selection.focusOffset;
          try {
            JSCompiler_temp.nodeType, focusNode.nodeType;
          } catch (e$20) {
            JSCompiler_temp = null;
            break a;
          }
          var length = 0, start = -1, end = -1, indexWithinAnchor = 0, indexWithinFocus = 0, node = root, parentNode = null;
          b:
            for (;; ) {
              for (var next;; ) {
                node !== JSCompiler_temp || anchorOffset !== 0 && node.nodeType !== 3 || (start = length + anchorOffset);
                node !== focusNode || selection !== 0 && node.nodeType !== 3 || (end = length + selection);
                node.nodeType === 3 && (length += node.nodeValue.length);
                if ((next = node.firstChild) === null)
                  break;
                parentNode = node;
                node = next;
              }
              for (;; ) {
                if (node === root)
                  break b;
                parentNode === JSCompiler_temp && ++indexWithinAnchor === anchorOffset && (start = length);
                parentNode === focusNode && ++indexWithinFocus === selection && (end = length);
                if ((next = node.nextSibling) !== null)
                  break;
                node = parentNode;
                parentNode = node.parentNode;
              }
              node = next;
            }
          JSCompiler_temp = start === -1 || end === -1 ? null : { start, end };
        } else
          JSCompiler_temp = null;
      }
    JSCompiler_temp = JSCompiler_temp || { start: 0, end: 0 };
  } else
    JSCompiler_temp = null;
  selectionInformation = { focusedElem: root, selectionRange: JSCompiler_temp };
  _enabled = false;
  for (nextEffect = firstChild;nextEffect !== null; )
    if (firstChild = nextEffect, root = firstChild.child, (firstChild.subtreeFlags & 1028) !== 0 && root !== null)
      root.return = firstChild, nextEffect = root;
    else
      for (;nextEffect !== null; ) {
        firstChild = nextEffect;
        focusNode = firstChild.alternate;
        root = firstChild.flags;
        switch (firstChild.tag) {
          case 0:
            if ((root & 4) !== 0 && (root = firstChild.updateQueue, root = root !== null ? root.events : null, root !== null))
              for (JSCompiler_temp = 0;JSCompiler_temp < root.length; JSCompiler_temp++)
                anchorOffset = root[JSCompiler_temp], anchorOffset.ref.impl = anchorOffset.nextImpl;
            break;
          case 11:
          case 15:
            break;
          case 1:
            if ((root & 1024) !== 0 && focusNode !== null) {
              root = undefined;
              JSCompiler_temp = firstChild;
              anchorOffset = focusNode.memoizedProps;
              focusNode = focusNode.memoizedState;
              selection = JSCompiler_temp.stateNode;
              try {
                var resolvedPrevProps = resolveClassComponentProps(JSCompiler_temp.type, anchorOffset);
                root = selection.getSnapshotBeforeUpdate(resolvedPrevProps, focusNode);
                selection.__reactInternalSnapshotBeforeUpdate = root;
              } catch (error) {
                captureCommitPhaseError(JSCompiler_temp, JSCompiler_temp.return, error);
              }
            }
            break;
          case 3:
            if ((root & 1024) !== 0) {
              if (root = firstChild.stateNode.containerInfo, JSCompiler_temp = root.nodeType, JSCompiler_temp === 9)
                clearContainerSparingly(root);
              else if (JSCompiler_temp === 1)
                switch (root.nodeName) {
                  case "HEAD":
                  case "HTML":
                  case "BODY":
                    clearContainerSparingly(root);
                    break;
                  default:
                    root.textContent = "";
                }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          default:
            if ((root & 1024) !== 0)
              throw Error(formatProdErrorMessage2(163));
        }
        root = firstChild.sibling;
        if (root !== null) {
          root.return = firstChild.return;
          nextEffect = root;
          break;
        }
        nextEffect = firstChild.return;
      }
}
function commitLayoutEffectOnFiber(finishedRoot, current, finishedWork) {
  var flags = finishedWork.flags;
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 15:
      recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
      flags & 4 && commitHookEffectListMount(5, finishedWork);
      break;
    case 1:
      recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
      if (flags & 4)
        if (finishedRoot = finishedWork.stateNode, current === null)
          try {
            finishedRoot.componentDidMount();
          } catch (error) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error);
          }
        else {
          var prevProps = resolveClassComponentProps(finishedWork.type, current.memoizedProps);
          current = current.memoizedState;
          try {
            finishedRoot.componentDidUpdate(prevProps, current, finishedRoot.__reactInternalSnapshotBeforeUpdate);
          } catch (error$139) {
            captureCommitPhaseError(finishedWork, finishedWork.return, error$139);
          }
        }
      flags & 64 && commitClassCallbacks(finishedWork);
      flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
      break;
    case 3:
      recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
      if (flags & 64 && (finishedRoot = finishedWork.updateQueue, finishedRoot !== null)) {
        current = null;
        if (finishedWork.child !== null)
          switch (finishedWork.child.tag) {
            case 27:
            case 5:
              current = finishedWork.child.stateNode;
              break;
            case 1:
              current = finishedWork.child.stateNode;
          }
        try {
          commitCallbacks(finishedRoot, current);
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      }
      break;
    case 27:
      current === null && flags & 4 && commitHostSingletonAcquisition(finishedWork);
    case 26:
    case 5:
      recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
      current === null && flags & 4 && commitHostMount(finishedWork);
      flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
      break;
    case 12:
      recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
      break;
    case 31:
      recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
      flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
      break;
    case 13:
      recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
      flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
      flags & 64 && (finishedRoot = finishedWork.memoizedState, finishedRoot !== null && (finishedRoot = finishedRoot.dehydrated, finishedRoot !== null && (finishedWork = retryDehydratedSuspenseBoundary.bind(null, finishedWork), registerSuspenseInstanceRetry(finishedRoot, finishedWork))));
      break;
    case 22:
      flags = finishedWork.memoizedState !== null || offscreenSubtreeIsHidden;
      if (!flags) {
        current = current !== null && current.memoizedState !== null || offscreenSubtreeWasHidden;
        prevProps = offscreenSubtreeIsHidden;
        var prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden;
        offscreenSubtreeIsHidden = flags;
        (offscreenSubtreeWasHidden = current) && !prevOffscreenSubtreeWasHidden ? recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, (finishedWork.subtreeFlags & 8772) !== 0) : recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
        offscreenSubtreeIsHidden = prevProps;
        offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
      }
      break;
    case 30:
      break;
    default:
      recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
  }
}
function detachFiberAfterEffects(fiber) {
  var alternate = fiber.alternate;
  alternate !== null && (fiber.alternate = null, detachFiberAfterEffects(alternate));
  fiber.child = null;
  fiber.deletions = null;
  fiber.sibling = null;
  fiber.tag === 5 && (alternate = fiber.stateNode, alternate !== null && detachDeletedInstance(alternate));
  fiber.stateNode = null;
  fiber.return = null;
  fiber.dependencies = null;
  fiber.memoizedProps = null;
  fiber.memoizedState = null;
  fiber.pendingProps = null;
  fiber.stateNode = null;
  fiber.updateQueue = null;
}
function recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, parent) {
  for (parent = parent.child;parent !== null; )
    commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, parent), parent = parent.sibling;
}
function commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, deletedFiber) {
  if (injectedHook && typeof injectedHook.onCommitFiberUnmount === "function")
    try {
      injectedHook.onCommitFiberUnmount(rendererID, deletedFiber);
    } catch (err) {}
  switch (deletedFiber.tag) {
    case 26:
      offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
      recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
      deletedFiber.memoizedState ? deletedFiber.memoizedState.count-- : deletedFiber.stateNode && (deletedFiber = deletedFiber.stateNode, deletedFiber.parentNode.removeChild(deletedFiber));
      break;
    case 27:
      offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
      var prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
      isSingletonScope(deletedFiber.type) && (hostParent = deletedFiber.stateNode, hostParentIsContainer = false);
      recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
      releaseSingletonInstance(deletedFiber.stateNode);
      hostParent = prevHostParent;
      hostParentIsContainer = prevHostParentIsContainer;
      break;
    case 5:
      offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
    case 6:
      prevHostParent = hostParent;
      prevHostParentIsContainer = hostParentIsContainer;
      hostParent = null;
      recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
      hostParent = prevHostParent;
      hostParentIsContainer = prevHostParentIsContainer;
      if (hostParent !== null)
        if (hostParentIsContainer)
          try {
            (hostParent.nodeType === 9 ? hostParent.body : hostParent.nodeName === "HTML" ? hostParent.ownerDocument.body : hostParent).removeChild(deletedFiber.stateNode);
          } catch (error) {
            captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
          }
        else
          try {
            hostParent.removeChild(deletedFiber.stateNode);
          } catch (error) {
            captureCommitPhaseError(deletedFiber, nearestMountedAncestor, error);
          }
      break;
    case 18:
      hostParent !== null && (hostParentIsContainer ? (finishedRoot = hostParent, clearHydrationBoundary(finishedRoot.nodeType === 9 ? finishedRoot.body : finishedRoot.nodeName === "HTML" ? finishedRoot.ownerDocument.body : finishedRoot, deletedFiber.stateNode), retryIfBlockedOn(finishedRoot)) : clearHydrationBoundary(hostParent, deletedFiber.stateNode));
      break;
    case 4:
      prevHostParent = hostParent;
      prevHostParentIsContainer = hostParentIsContainer;
      hostParent = deletedFiber.stateNode.containerInfo;
      hostParentIsContainer = true;
      recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
      hostParent = prevHostParent;
      hostParentIsContainer = prevHostParentIsContainer;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      commitHookEffectListUnmount(2, deletedFiber, nearestMountedAncestor);
      offscreenSubtreeWasHidden || commitHookEffectListUnmount(4, deletedFiber, nearestMountedAncestor);
      recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
      break;
    case 1:
      offscreenSubtreeWasHidden || (safelyDetachRef(deletedFiber, nearestMountedAncestor), prevHostParent = deletedFiber.stateNode, typeof prevHostParent.componentWillUnmount === "function" && safelyCallComponentWillUnmount(deletedFiber, nearestMountedAncestor, prevHostParent));
      recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
      break;
    case 21:
      recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
      break;
    case 22:
      offscreenSubtreeWasHidden = (prevHostParent = offscreenSubtreeWasHidden) || deletedFiber.memoizedState !== null;
      recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
      offscreenSubtreeWasHidden = prevHostParent;
      break;
    default:
      recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, deletedFiber);
  }
}
function commitActivityHydrationCallbacks(finishedRoot, finishedWork) {
  if (finishedWork.memoizedState === null && (finishedRoot = finishedWork.alternate, finishedRoot !== null && (finishedRoot = finishedRoot.memoizedState, finishedRoot !== null))) {
    finishedRoot = finishedRoot.dehydrated;
    try {
      retryIfBlockedOn(finishedRoot);
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
  }
}
function commitSuspenseHydrationCallbacks(finishedRoot, finishedWork) {
  if (finishedWork.memoizedState === null && (finishedRoot = finishedWork.alternate, finishedRoot !== null && (finishedRoot = finishedRoot.memoizedState, finishedRoot !== null && (finishedRoot = finishedRoot.dehydrated, finishedRoot !== null))))
    try {
      retryIfBlockedOn(finishedRoot);
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
}
function getRetryCache(finishedWork) {
  switch (finishedWork.tag) {
    case 31:
    case 13:
    case 19:
      var retryCache = finishedWork.stateNode;
      retryCache === null && (retryCache = finishedWork.stateNode = new PossiblyWeakSet);
      return retryCache;
    case 22:
      return finishedWork = finishedWork.stateNode, retryCache = finishedWork._retryCache, retryCache === null && (retryCache = finishedWork._retryCache = new PossiblyWeakSet), retryCache;
    default:
      throw Error(formatProdErrorMessage2(435, finishedWork.tag));
  }
}
function attachSuspenseRetryListeners(finishedWork, wakeables) {
  var retryCache = getRetryCache(finishedWork);
  wakeables.forEach(function(wakeable) {
    if (!retryCache.has(wakeable)) {
      retryCache.add(wakeable);
      var retry = resolveRetryWakeable.bind(null, finishedWork, wakeable);
      wakeable.then(retry, retry);
    }
  });
}
function recursivelyTraverseMutationEffects(root$jscomp$0, parentFiber) {
  var deletions = parentFiber.deletions;
  if (deletions !== null)
    for (var i = 0;i < deletions.length; i++) {
      var childToDelete = deletions[i], root = root$jscomp$0, returnFiber = parentFiber, parent = returnFiber;
      a:
        for (;parent !== null; ) {
          switch (parent.tag) {
            case 27:
              if (isSingletonScope(parent.type)) {
                hostParent = parent.stateNode;
                hostParentIsContainer = false;
                break a;
              }
              break;
            case 5:
              hostParent = parent.stateNode;
              hostParentIsContainer = false;
              break a;
            case 3:
            case 4:
              hostParent = parent.stateNode.containerInfo;
              hostParentIsContainer = true;
              break a;
          }
          parent = parent.return;
        }
      if (hostParent === null)
        throw Error(formatProdErrorMessage2(160));
      commitDeletionEffectsOnFiber(root, returnFiber, childToDelete);
      hostParent = null;
      hostParentIsContainer = false;
      root = childToDelete.alternate;
      root !== null && (root.return = null);
      childToDelete.return = null;
    }
  if (parentFiber.subtreeFlags & 13886)
    for (parentFiber = parentFiber.child;parentFiber !== null; )
      commitMutationEffectsOnFiber(parentFiber, root$jscomp$0), parentFiber = parentFiber.sibling;
}
function commitMutationEffectsOnFiber(finishedWork, root) {
  var current = finishedWork.alternate, flags = finishedWork.flags;
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      recursivelyTraverseMutationEffects(root, finishedWork);
      commitReconciliationEffects(finishedWork);
      flags & 4 && (commitHookEffectListUnmount(3, finishedWork, finishedWork.return), commitHookEffectListMount(3, finishedWork), commitHookEffectListUnmount(5, finishedWork, finishedWork.return));
      break;
    case 1:
      recursivelyTraverseMutationEffects(root, finishedWork);
      commitReconciliationEffects(finishedWork);
      flags & 512 && (offscreenSubtreeWasHidden || current === null || safelyDetachRef(current, current.return));
      flags & 64 && offscreenSubtreeIsHidden && (finishedWork = finishedWork.updateQueue, finishedWork !== null && (flags = finishedWork.callbacks, flags !== null && (current = finishedWork.shared.hiddenCallbacks, finishedWork.shared.hiddenCallbacks = current === null ? flags : current.concat(flags))));
      break;
    case 26:
      var hoistableRoot = currentHoistableRoot;
      recursivelyTraverseMutationEffects(root, finishedWork);
      commitReconciliationEffects(finishedWork);
      flags & 512 && (offscreenSubtreeWasHidden || current === null || safelyDetachRef(current, current.return));
      if (flags & 4) {
        var currentResource = current !== null ? current.memoizedState : null;
        flags = finishedWork.memoizedState;
        if (current === null)
          if (flags === null)
            if (finishedWork.stateNode === null) {
              a: {
                flags = finishedWork.type;
                current = finishedWork.memoizedProps;
                hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
                b:
                  switch (flags) {
                    case "title":
                      currentResource = hoistableRoot.getElementsByTagName("title")[0];
                      if (!currentResource || currentResource[internalHoistableMarker] || currentResource[internalInstanceKey] || currentResource.namespaceURI === "http://www.w3.org/2000/svg" || currentResource.hasAttribute("itemprop"))
                        currentResource = hoistableRoot.createElement(flags), hoistableRoot.head.insertBefore(currentResource, hoistableRoot.querySelector("head > title"));
                      setInitialProperties(currentResource, flags, current);
                      currentResource[internalInstanceKey] = finishedWork;
                      markNodeAsHoistable(currentResource);
                      flags = currentResource;
                      break a;
                    case "link":
                      var maybeNodes = getHydratableHoistableCache("link", "href", hoistableRoot).get(flags + (current.href || ""));
                      if (maybeNodes) {
                        for (var i = 0;i < maybeNodes.length; i++)
                          if (currentResource = maybeNodes[i], currentResource.getAttribute("href") === (current.href == null || current.href === "" ? null : current.href) && currentResource.getAttribute("rel") === (current.rel == null ? null : current.rel) && currentResource.getAttribute("title") === (current.title == null ? null : current.title) && currentResource.getAttribute("crossorigin") === (current.crossOrigin == null ? null : current.crossOrigin)) {
                            maybeNodes.splice(i, 1);
                            break b;
                          }
                      }
                      currentResource = hoistableRoot.createElement(flags);
                      setInitialProperties(currentResource, flags, current);
                      hoistableRoot.head.appendChild(currentResource);
                      break;
                    case "meta":
                      if (maybeNodes = getHydratableHoistableCache("meta", "content", hoistableRoot).get(flags + (current.content || ""))) {
                        for (i = 0;i < maybeNodes.length; i++)
                          if (currentResource = maybeNodes[i], currentResource.getAttribute("content") === (current.content == null ? null : "" + current.content) && currentResource.getAttribute("name") === (current.name == null ? null : current.name) && currentResource.getAttribute("property") === (current.property == null ? null : current.property) && currentResource.getAttribute("http-equiv") === (current.httpEquiv == null ? null : current.httpEquiv) && currentResource.getAttribute("charset") === (current.charSet == null ? null : current.charSet)) {
                            maybeNodes.splice(i, 1);
                            break b;
                          }
                      }
                      currentResource = hoistableRoot.createElement(flags);
                      setInitialProperties(currentResource, flags, current);
                      hoistableRoot.head.appendChild(currentResource);
                      break;
                    default:
                      throw Error(formatProdErrorMessage2(468, flags));
                  }
                currentResource[internalInstanceKey] = finishedWork;
                markNodeAsHoistable(currentResource);
                flags = currentResource;
              }
              finishedWork.stateNode = flags;
            } else
              mountHoistable(hoistableRoot, finishedWork.type, finishedWork.stateNode);
          else
            finishedWork.stateNode = acquireResource(hoistableRoot, flags, finishedWork.memoizedProps);
        else
          currentResource !== flags ? (currentResource === null ? current.stateNode !== null && (current = current.stateNode, current.parentNode.removeChild(current)) : currentResource.count--, flags === null ? mountHoistable(hoistableRoot, finishedWork.type, finishedWork.stateNode) : acquireResource(hoistableRoot, flags, finishedWork.memoizedProps)) : flags === null && finishedWork.stateNode !== null && commitHostUpdate(finishedWork, finishedWork.memoizedProps, current.memoizedProps);
      }
      break;
    case 27:
      recursivelyTraverseMutationEffects(root, finishedWork);
      commitReconciliationEffects(finishedWork);
      flags & 512 && (offscreenSubtreeWasHidden || current === null || safelyDetachRef(current, current.return));
      current !== null && flags & 4 && commitHostUpdate(finishedWork, finishedWork.memoizedProps, current.memoizedProps);
      break;
    case 5:
      recursivelyTraverseMutationEffects(root, finishedWork);
      commitReconciliationEffects(finishedWork);
      flags & 512 && (offscreenSubtreeWasHidden || current === null || safelyDetachRef(current, current.return));
      if (finishedWork.flags & 32) {
        hoistableRoot = finishedWork.stateNode;
        try {
          setTextContent(hoistableRoot, "");
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      }
      flags & 4 && finishedWork.stateNode != null && (hoistableRoot = finishedWork.memoizedProps, commitHostUpdate(finishedWork, hoistableRoot, current !== null ? current.memoizedProps : hoistableRoot));
      flags & 1024 && (needsFormReset = true);
      break;
    case 6:
      recursivelyTraverseMutationEffects(root, finishedWork);
      commitReconciliationEffects(finishedWork);
      if (flags & 4) {
        if (finishedWork.stateNode === null)
          throw Error(formatProdErrorMessage2(162));
        flags = finishedWork.memoizedProps;
        current = finishedWork.stateNode;
        try {
          current.nodeValue = flags;
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      }
      break;
    case 3:
      tagCaches = null;
      hoistableRoot = currentHoistableRoot;
      currentHoistableRoot = getHoistableRoot(root.containerInfo);
      recursivelyTraverseMutationEffects(root, finishedWork);
      currentHoistableRoot = hoistableRoot;
      commitReconciliationEffects(finishedWork);
      if (flags & 4 && current !== null && current.memoizedState.isDehydrated)
        try {
          retryIfBlockedOn(root.containerInfo);
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      needsFormReset && (needsFormReset = false, recursivelyResetForms(finishedWork));
      break;
    case 4:
      flags = currentHoistableRoot;
      currentHoistableRoot = getHoistableRoot(finishedWork.stateNode.containerInfo);
      recursivelyTraverseMutationEffects(root, finishedWork);
      commitReconciliationEffects(finishedWork);
      currentHoistableRoot = flags;
      break;
    case 12:
      recursivelyTraverseMutationEffects(root, finishedWork);
      commitReconciliationEffects(finishedWork);
      break;
    case 31:
      recursivelyTraverseMutationEffects(root, finishedWork);
      commitReconciliationEffects(finishedWork);
      flags & 4 && (flags = finishedWork.updateQueue, flags !== null && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, flags)));
      break;
    case 13:
      recursivelyTraverseMutationEffects(root, finishedWork);
      commitReconciliationEffects(finishedWork);
      finishedWork.child.flags & 8192 && finishedWork.memoizedState !== null !== (current !== null && current.memoizedState !== null) && (globalMostRecentFallbackTime = now());
      flags & 4 && (flags = finishedWork.updateQueue, flags !== null && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, flags)));
      break;
    case 22:
      hoistableRoot = finishedWork.memoizedState !== null;
      var wasHidden = current !== null && current.memoizedState !== null, prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden;
      offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden || hoistableRoot;
      offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden || wasHidden;
      recursivelyTraverseMutationEffects(root, finishedWork);
      offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
      offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden;
      commitReconciliationEffects(finishedWork);
      if (flags & 8192)
        a:
          for (root = finishedWork.stateNode, root._visibility = hoistableRoot ? root._visibility & -2 : root._visibility | 1, hoistableRoot && (current === null || wasHidden || offscreenSubtreeIsHidden || offscreenSubtreeWasHidden || recursivelyTraverseDisappearLayoutEffects(finishedWork)), current = null, root = finishedWork;; ) {
            if (root.tag === 5 || root.tag === 26) {
              if (current === null) {
                wasHidden = current = root;
                try {
                  if (currentResource = wasHidden.stateNode, hoistableRoot)
                    maybeNodes = currentResource.style, typeof maybeNodes.setProperty === "function" ? maybeNodes.setProperty("display", "none", "important") : maybeNodes.display = "none";
                  else {
                    i = wasHidden.stateNode;
                    var styleProp = wasHidden.memoizedProps.style, display = styleProp !== undefined && styleProp !== null && styleProp.hasOwnProperty("display") ? styleProp.display : null;
                    i.style.display = display == null || typeof display === "boolean" ? "" : ("" + display).trim();
                  }
                } catch (error) {
                  captureCommitPhaseError(wasHidden, wasHidden.return, error);
                }
              }
            } else if (root.tag === 6) {
              if (current === null) {
                wasHidden = root;
                try {
                  wasHidden.stateNode.nodeValue = hoistableRoot ? "" : wasHidden.memoizedProps;
                } catch (error) {
                  captureCommitPhaseError(wasHidden, wasHidden.return, error);
                }
              }
            } else if (root.tag === 18) {
              if (current === null) {
                wasHidden = root;
                try {
                  var instance = wasHidden.stateNode;
                  hoistableRoot ? hideOrUnhideDehydratedBoundary(instance, true) : hideOrUnhideDehydratedBoundary(wasHidden.stateNode, false);
                } catch (error) {
                  captureCommitPhaseError(wasHidden, wasHidden.return, error);
                }
              }
            } else if ((root.tag !== 22 && root.tag !== 23 || root.memoizedState === null || root === finishedWork) && root.child !== null) {
              root.child.return = root;
              root = root.child;
              continue;
            }
            if (root === finishedWork)
              break a;
            for (;root.sibling === null; ) {
              if (root.return === null || root.return === finishedWork)
                break a;
              current === root && (current = null);
              root = root.return;
            }
            current === root && (current = null);
            root.sibling.return = root.return;
            root = root.sibling;
          }
      flags & 4 && (flags = finishedWork.updateQueue, flags !== null && (current = flags.retryQueue, current !== null && (flags.retryQueue = null, attachSuspenseRetryListeners(finishedWork, current))));
      break;
    case 19:
      recursivelyTraverseMutationEffects(root, finishedWork);
      commitReconciliationEffects(finishedWork);
      flags & 4 && (flags = finishedWork.updateQueue, flags !== null && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, flags)));
      break;
    case 30:
      break;
    case 21:
      break;
    default:
      recursivelyTraverseMutationEffects(root, finishedWork), commitReconciliationEffects(finishedWork);
  }
}
function commitReconciliationEffects(finishedWork) {
  var flags = finishedWork.flags;
  if (flags & 2) {
    try {
      for (var hostParentFiber, parentFiber = finishedWork.return;parentFiber !== null; ) {
        if (isHostParent(parentFiber)) {
          hostParentFiber = parentFiber;
          break;
        }
        parentFiber = parentFiber.return;
      }
      if (hostParentFiber == null)
        throw Error(formatProdErrorMessage2(160));
      switch (hostParentFiber.tag) {
        case 27:
          var parent = hostParentFiber.stateNode, before = getHostSibling(finishedWork);
          insertOrAppendPlacementNode(finishedWork, before, parent);
          break;
        case 5:
          var parent$141 = hostParentFiber.stateNode;
          hostParentFiber.flags & 32 && (setTextContent(parent$141, ""), hostParentFiber.flags &= -33);
          var before$142 = getHostSibling(finishedWork);
          insertOrAppendPlacementNode(finishedWork, before$142, parent$141);
          break;
        case 3:
        case 4:
          var parent$143 = hostParentFiber.stateNode.containerInfo, before$144 = getHostSibling(finishedWork);
          insertOrAppendPlacementNodeIntoContainer(finishedWork, before$144, parent$143);
          break;
        default:
          throw Error(formatProdErrorMessage2(161));
      }
    } catch (error) {
      captureCommitPhaseError(finishedWork, finishedWork.return, error);
    }
    finishedWork.flags &= -3;
  }
  flags & 4096 && (finishedWork.flags &= -4097);
}
function recursivelyResetForms(parentFiber) {
  if (parentFiber.subtreeFlags & 1024)
    for (parentFiber = parentFiber.child;parentFiber !== null; ) {
      var fiber = parentFiber;
      recursivelyResetForms(fiber);
      fiber.tag === 5 && fiber.flags & 1024 && fiber.stateNode.reset();
      parentFiber = parentFiber.sibling;
    }
}
function recursivelyTraverseLayoutEffects(root, parentFiber) {
  if (parentFiber.subtreeFlags & 8772)
    for (parentFiber = parentFiber.child;parentFiber !== null; )
      commitLayoutEffectOnFiber(root, parentFiber.alternate, parentFiber), parentFiber = parentFiber.sibling;
}
function recursivelyTraverseDisappearLayoutEffects(parentFiber) {
  for (parentFiber = parentFiber.child;parentFiber !== null; ) {
    var finishedWork = parentFiber;
    switch (finishedWork.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        commitHookEffectListUnmount(4, finishedWork, finishedWork.return);
        recursivelyTraverseDisappearLayoutEffects(finishedWork);
        break;
      case 1:
        safelyDetachRef(finishedWork, finishedWork.return);
        var instance = finishedWork.stateNode;
        typeof instance.componentWillUnmount === "function" && safelyCallComponentWillUnmount(finishedWork, finishedWork.return, instance);
        recursivelyTraverseDisappearLayoutEffects(finishedWork);
        break;
      case 27:
        releaseSingletonInstance(finishedWork.stateNode);
      case 26:
      case 5:
        safelyDetachRef(finishedWork, finishedWork.return);
        recursivelyTraverseDisappearLayoutEffects(finishedWork);
        break;
      case 22:
        finishedWork.memoizedState === null && recursivelyTraverseDisappearLayoutEffects(finishedWork);
        break;
      case 30:
        recursivelyTraverseDisappearLayoutEffects(finishedWork);
        break;
      default:
        recursivelyTraverseDisappearLayoutEffects(finishedWork);
    }
    parentFiber = parentFiber.sibling;
  }
}
function recursivelyTraverseReappearLayoutEffects(finishedRoot$jscomp$0, parentFiber, includeWorkInProgressEffects) {
  includeWorkInProgressEffects = includeWorkInProgressEffects && (parentFiber.subtreeFlags & 8772) !== 0;
  for (parentFiber = parentFiber.child;parentFiber !== null; ) {
    var current = parentFiber.alternate, finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
    switch (finishedWork.tag) {
      case 0:
      case 11:
      case 15:
        recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, includeWorkInProgressEffects);
        commitHookEffectListMount(4, finishedWork);
        break;
      case 1:
        recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, includeWorkInProgressEffects);
        current = finishedWork;
        finishedRoot = current.stateNode;
        if (typeof finishedRoot.componentDidMount === "function")
          try {
            finishedRoot.componentDidMount();
          } catch (error) {
            captureCommitPhaseError(current, current.return, error);
          }
        current = finishedWork;
        finishedRoot = current.updateQueue;
        if (finishedRoot !== null) {
          var instance = current.stateNode;
          try {
            var hiddenCallbacks = finishedRoot.shared.hiddenCallbacks;
            if (hiddenCallbacks !== null)
              for (finishedRoot.shared.hiddenCallbacks = null, finishedRoot = 0;finishedRoot < hiddenCallbacks.length; finishedRoot++)
                callCallback(hiddenCallbacks[finishedRoot], instance);
          } catch (error) {
            captureCommitPhaseError(current, current.return, error);
          }
        }
        includeWorkInProgressEffects && flags & 64 && commitClassCallbacks(finishedWork);
        safelyAttachRef(finishedWork, finishedWork.return);
        break;
      case 27:
        commitHostSingletonAcquisition(finishedWork);
      case 26:
      case 5:
        recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, includeWorkInProgressEffects);
        includeWorkInProgressEffects && current === null && flags & 4 && commitHostMount(finishedWork);
        safelyAttachRef(finishedWork, finishedWork.return);
        break;
      case 12:
        recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, includeWorkInProgressEffects);
        break;
      case 31:
        recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, includeWorkInProgressEffects);
        includeWorkInProgressEffects && flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
        break;
      case 13:
        recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, includeWorkInProgressEffects);
        includeWorkInProgressEffects && flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
        break;
      case 22:
        finishedWork.memoizedState === null && recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, includeWorkInProgressEffects);
        safelyAttachRef(finishedWork, finishedWork.return);
        break;
      case 30:
        break;
      default:
        recursivelyTraverseReappearLayoutEffects(finishedRoot, finishedWork, includeWorkInProgressEffects);
    }
    parentFiber = parentFiber.sibling;
  }
}
function commitOffscreenPassiveMountEffects(current, finishedWork) {
  var previousCache = null;
  current !== null && current.memoizedState !== null && current.memoizedState.cachePool !== null && (previousCache = current.memoizedState.cachePool.pool);
  current = null;
  finishedWork.memoizedState !== null && finishedWork.memoizedState.cachePool !== null && (current = finishedWork.memoizedState.cachePool.pool);
  current !== previousCache && (current != null && current.refCount++, previousCache != null && releaseCache(previousCache));
}
function commitCachePassiveMountEffect(current, finishedWork) {
  current = null;
  finishedWork.alternate !== null && (current = finishedWork.alternate.memoizedState.cache);
  finishedWork = finishedWork.memoizedState.cache;
  finishedWork !== current && (finishedWork.refCount++, current != null && releaseCache(current));
}
function recursivelyTraversePassiveMountEffects(root, parentFiber, committedLanes, committedTransitions) {
  if (parentFiber.subtreeFlags & 10256)
    for (parentFiber = parentFiber.child;parentFiber !== null; )
      commitPassiveMountOnFiber(root, parentFiber, committedLanes, committedTransitions), parentFiber = parentFiber.sibling;
}
function commitPassiveMountOnFiber(finishedRoot, finishedWork, committedLanes, committedTransitions) {
  var flags = finishedWork.flags;
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 15:
      recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
      flags & 2048 && commitHookEffectListMount(9, finishedWork);
      break;
    case 1:
      recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
      break;
    case 3:
      recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
      flags & 2048 && (finishedRoot = null, finishedWork.alternate !== null && (finishedRoot = finishedWork.alternate.memoizedState.cache), finishedWork = finishedWork.memoizedState.cache, finishedWork !== finishedRoot && (finishedWork.refCount++, finishedRoot != null && releaseCache(finishedRoot)));
      break;
    case 12:
      if (flags & 2048) {
        recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
        finishedRoot = finishedWork.stateNode;
        try {
          var _finishedWork$memoize2 = finishedWork.memoizedProps, id = _finishedWork$memoize2.id, onPostCommit = _finishedWork$memoize2.onPostCommit;
          typeof onPostCommit === "function" && onPostCommit(id, finishedWork.alternate === null ? "mount" : "update", finishedRoot.passiveEffectDuration, -0);
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      } else
        recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
      break;
    case 31:
      recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
      break;
    case 13:
      recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
      break;
    case 23:
      break;
    case 22:
      _finishedWork$memoize2 = finishedWork.stateNode;
      id = finishedWork.alternate;
      finishedWork.memoizedState !== null ? _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork) : _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions) : (_finishedWork$memoize2._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, (finishedWork.subtreeFlags & 10256) !== 0 || false));
      flags & 2048 && commitOffscreenPassiveMountEffects(id, finishedWork);
      break;
    case 24:
      recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
      flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
      break;
    default:
      recursivelyTraversePassiveMountEffects(finishedRoot, finishedWork, committedLanes, committedTransitions);
  }
}
function recursivelyTraverseReconnectPassiveEffects(finishedRoot$jscomp$0, parentFiber, committedLanes$jscomp$0, committedTransitions$jscomp$0, includeWorkInProgressEffects) {
  includeWorkInProgressEffects = includeWorkInProgressEffects && ((parentFiber.subtreeFlags & 10256) !== 0 || false);
  for (parentFiber = parentFiber.child;parentFiber !== null; ) {
    var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, committedLanes = committedLanes$jscomp$0, committedTransitions = committedTransitions$jscomp$0, flags = finishedWork.flags;
    switch (finishedWork.tag) {
      case 0:
      case 11:
      case 15:
        recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
        commitHookEffectListMount(8, finishedWork);
        break;
      case 23:
        break;
      case 22:
        var instance = finishedWork.stateNode;
        finishedWork.memoizedState !== null ? instance._visibility & 2 ? recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork) : (instance._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects));
        includeWorkInProgressEffects && flags & 2048 && commitOffscreenPassiveMountEffects(finishedWork.alternate, finishedWork);
        break;
      case 24:
        recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
        includeWorkInProgressEffects && flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
        break;
      default:
        recursivelyTraverseReconnectPassiveEffects(finishedRoot, finishedWork, committedLanes, committedTransitions, includeWorkInProgressEffects);
    }
    parentFiber = parentFiber.sibling;
  }
}
function recursivelyTraverseAtomicPassiveEffects(finishedRoot$jscomp$0, parentFiber) {
  if (parentFiber.subtreeFlags & 10256)
    for (parentFiber = parentFiber.child;parentFiber !== null; ) {
      var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
      switch (finishedWork.tag) {
        case 22:
          recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
          flags & 2048 && commitOffscreenPassiveMountEffects(finishedWork.alternate, finishedWork);
          break;
        case 24:
          recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
          flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
          break;
        default:
          recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
      }
      parentFiber = parentFiber.sibling;
    }
}
function recursivelyAccumulateSuspenseyCommit(parentFiber, committedLanes, suspendedState) {
  if (parentFiber.subtreeFlags & suspenseyCommitFlag)
    for (parentFiber = parentFiber.child;parentFiber !== null; )
      accumulateSuspenseyCommitOnFiber(parentFiber, committedLanes, suspendedState), parentFiber = parentFiber.sibling;
}
function accumulateSuspenseyCommitOnFiber(fiber, committedLanes, suspendedState) {
  switch (fiber.tag) {
    case 26:
      recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
      fiber.flags & suspenseyCommitFlag && fiber.memoizedState !== null && suspendResource(suspendedState, currentHoistableRoot, fiber.memoizedState, fiber.memoizedProps);
      break;
    case 5:
      recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
      break;
    case 3:
    case 4:
      var previousHoistableRoot = currentHoistableRoot;
      currentHoistableRoot = getHoistableRoot(fiber.stateNode.containerInfo);
      recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
      currentHoistableRoot = previousHoistableRoot;
      break;
    case 22:
      fiber.memoizedState === null && (previousHoistableRoot = fiber.alternate, previousHoistableRoot !== null && previousHoistableRoot.memoizedState !== null ? (previousHoistableRoot = suspenseyCommitFlag, suspenseyCommitFlag = 16777216, recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState), suspenseyCommitFlag = previousHoistableRoot) : recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState));
      break;
    default:
      recursivelyAccumulateSuspenseyCommit(fiber, committedLanes, suspendedState);
  }
}
function detachAlternateSiblings(parentFiber) {
  var previousFiber = parentFiber.alternate;
  if (previousFiber !== null && (parentFiber = previousFiber.child, parentFiber !== null)) {
    previousFiber.child = null;
    do
      previousFiber = parentFiber.sibling, parentFiber.sibling = null, parentFiber = previousFiber;
    while (parentFiber !== null);
  }
}
function recursivelyTraversePassiveUnmountEffects(parentFiber) {
  var deletions = parentFiber.deletions;
  if ((parentFiber.flags & 16) !== 0) {
    if (deletions !== null)
      for (var i = 0;i < deletions.length; i++) {
        var childToDelete = deletions[i];
        nextEffect = childToDelete;
        commitPassiveUnmountEffectsInsideOfDeletedTree_begin(childToDelete, parentFiber);
      }
    detachAlternateSiblings(parentFiber);
  }
  if (parentFiber.subtreeFlags & 10256)
    for (parentFiber = parentFiber.child;parentFiber !== null; )
      commitPassiveUnmountOnFiber(parentFiber), parentFiber = parentFiber.sibling;
}
function commitPassiveUnmountOnFiber(finishedWork) {
  switch (finishedWork.tag) {
    case 0:
    case 11:
    case 15:
      recursivelyTraversePassiveUnmountEffects(finishedWork);
      finishedWork.flags & 2048 && commitHookEffectListUnmount(9, finishedWork, finishedWork.return);
      break;
    case 3:
      recursivelyTraversePassiveUnmountEffects(finishedWork);
      break;
    case 12:
      recursivelyTraversePassiveUnmountEffects(finishedWork);
      break;
    case 22:
      var instance = finishedWork.stateNode;
      finishedWork.memoizedState !== null && instance._visibility & 2 && (finishedWork.return === null || finishedWork.return.tag !== 13) ? (instance._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(finishedWork)) : recursivelyTraversePassiveUnmountEffects(finishedWork);
      break;
    default:
      recursivelyTraversePassiveUnmountEffects(finishedWork);
  }
}
function recursivelyTraverseDisconnectPassiveEffects(parentFiber) {
  var deletions = parentFiber.deletions;
  if ((parentFiber.flags & 16) !== 0) {
    if (deletions !== null)
      for (var i = 0;i < deletions.length; i++) {
        var childToDelete = deletions[i];
        nextEffect = childToDelete;
        commitPassiveUnmountEffectsInsideOfDeletedTree_begin(childToDelete, parentFiber);
      }
    detachAlternateSiblings(parentFiber);
  }
  for (parentFiber = parentFiber.child;parentFiber !== null; ) {
    deletions = parentFiber;
    switch (deletions.tag) {
      case 0:
      case 11:
      case 15:
        commitHookEffectListUnmount(8, deletions, deletions.return);
        recursivelyTraverseDisconnectPassiveEffects(deletions);
        break;
      case 22:
        i = deletions.stateNode;
        i._visibility & 2 && (i._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(deletions));
        break;
      default:
        recursivelyTraverseDisconnectPassiveEffects(deletions);
    }
    parentFiber = parentFiber.sibling;
  }
}
function commitPassiveUnmountEffectsInsideOfDeletedTree_begin(deletedSubtreeRoot, nearestMountedAncestor) {
  for (;nextEffect !== null; ) {
    var fiber = nextEffect;
    switch (fiber.tag) {
      case 0:
      case 11:
      case 15:
        commitHookEffectListUnmount(8, fiber, nearestMountedAncestor);
        break;
      case 23:
      case 22:
        if (fiber.memoizedState !== null && fiber.memoizedState.cachePool !== null) {
          var cache = fiber.memoizedState.cachePool.pool;
          cache != null && cache.refCount++;
        }
        break;
      case 24:
        releaseCache(fiber.memoizedState.cache);
    }
    cache = fiber.child;
    if (cache !== null)
      cache.return = fiber, nextEffect = cache;
    else
      a:
        for (fiber = deletedSubtreeRoot;nextEffect !== null; ) {
          cache = nextEffect;
          var sibling = cache.sibling, returnFiber = cache.return;
          detachFiberAfterEffects(cache);
          if (cache === fiber) {
            nextEffect = null;
            break a;
          }
          if (sibling !== null) {
            sibling.return = returnFiber;
            nextEffect = sibling;
            break a;
          }
          nextEffect = returnFiber;
        }
  }
}
function requestUpdateLane() {
  return (executionContext & 2) !== 0 && workInProgressRootRenderLanes !== 0 ? workInProgressRootRenderLanes & -workInProgressRootRenderLanes : ReactSharedInternals2.T !== null ? requestTransitionLane() : resolveUpdatePriority();
}
function requestDeferredLane() {
  if (workInProgressDeferredLane === 0)
    if ((workInProgressRootRenderLanes & 536870912) === 0 || isHydrating) {
      var lane = nextTransitionDeferredLane;
      nextTransitionDeferredLane <<= 1;
      (nextTransitionDeferredLane & 3932160) === 0 && (nextTransitionDeferredLane = 262144);
      workInProgressDeferredLane = lane;
    } else
      workInProgressDeferredLane = 536870912;
  lane = suspenseHandlerStackCursor.current;
  lane !== null && (lane.flags |= 32);
  return workInProgressDeferredLane;
}
function scheduleUpdateOnFiber(root, fiber, lane) {
  if (root === workInProgressRoot && (workInProgressSuspendedReason === 2 || workInProgressSuspendedReason === 9) || root.cancelPendingCommit !== null)
    prepareFreshStack(root, 0), markRootSuspended(root, workInProgressRootRenderLanes, workInProgressDeferredLane, false);
  markRootUpdated$1(root, lane);
  if ((executionContext & 2) === 0 || root !== workInProgressRoot)
    root === workInProgressRoot && ((executionContext & 2) === 0 && (workInProgressRootInterleavedUpdatedLanes |= lane), workInProgressRootExitStatus === 4 && markRootSuspended(root, workInProgressRootRenderLanes, workInProgressDeferredLane, false)), ensureRootIsScheduled(root);
}
function performWorkOnRoot(root$jscomp$0, lanes, forceSync) {
  if ((executionContext & 6) !== 0)
    throw Error(formatProdErrorMessage2(327));
  var shouldTimeSlice = !forceSync && (lanes & 127) === 0 && (lanes & root$jscomp$0.expiredLanes) === 0 || checkIfRootIsPrerendering(root$jscomp$0, lanes), exitStatus = shouldTimeSlice ? renderRootConcurrent(root$jscomp$0, lanes) : renderRootSync(root$jscomp$0, lanes, true), renderWasConcurrent = shouldTimeSlice;
  do {
    if (exitStatus === 0) {
      workInProgressRootIsPrerendering && !shouldTimeSlice && markRootSuspended(root$jscomp$0, lanes, 0, false);
      break;
    } else {
      forceSync = root$jscomp$0.current.alternate;
      if (renderWasConcurrent && !isRenderConsistentWithExternalStores(forceSync)) {
        exitStatus = renderRootSync(root$jscomp$0, lanes, false);
        renderWasConcurrent = false;
        continue;
      }
      if (exitStatus === 2) {
        renderWasConcurrent = lanes;
        if (root$jscomp$0.errorRecoveryDisabledLanes & renderWasConcurrent)
          var JSCompiler_inline_result = 0;
        else
          JSCompiler_inline_result = root$jscomp$0.pendingLanes & -536870913, JSCompiler_inline_result = JSCompiler_inline_result !== 0 ? JSCompiler_inline_result : JSCompiler_inline_result & 536870912 ? 536870912 : 0;
        if (JSCompiler_inline_result !== 0) {
          lanes = JSCompiler_inline_result;
          a: {
            var root = root$jscomp$0;
            exitStatus = workInProgressRootConcurrentErrors;
            var wasRootDehydrated = root.current.memoizedState.isDehydrated;
            wasRootDehydrated && (prepareFreshStack(root, JSCompiler_inline_result).flags |= 256);
            JSCompiler_inline_result = renderRootSync(root, JSCompiler_inline_result, false);
            if (JSCompiler_inline_result !== 2) {
              if (workInProgressRootDidAttachPingListener && !wasRootDehydrated) {
                root.errorRecoveryDisabledLanes |= renderWasConcurrent;
                workInProgressRootInterleavedUpdatedLanes |= renderWasConcurrent;
                exitStatus = 4;
                break a;
              }
              renderWasConcurrent = workInProgressRootRecoverableErrors;
              workInProgressRootRecoverableErrors = exitStatus;
              renderWasConcurrent !== null && (workInProgressRootRecoverableErrors === null ? workInProgressRootRecoverableErrors = renderWasConcurrent : workInProgressRootRecoverableErrors.push.apply(workInProgressRootRecoverableErrors, renderWasConcurrent));
            }
            exitStatus = JSCompiler_inline_result;
          }
          renderWasConcurrent = false;
          if (exitStatus !== 2)
            continue;
        }
      }
      if (exitStatus === 1) {
        prepareFreshStack(root$jscomp$0, 0);
        markRootSuspended(root$jscomp$0, lanes, 0, true);
        break;
      }
      a: {
        shouldTimeSlice = root$jscomp$0;
        renderWasConcurrent = exitStatus;
        switch (renderWasConcurrent) {
          case 0:
          case 1:
            throw Error(formatProdErrorMessage2(345));
          case 4:
            if ((lanes & 4194048) !== lanes)
              break;
          case 6:
            markRootSuspended(shouldTimeSlice, lanes, workInProgressDeferredLane, !workInProgressRootDidSkipSuspendedSiblings);
            break a;
          case 2:
            workInProgressRootRecoverableErrors = null;
            break;
          case 3:
          case 5:
            break;
          default:
            throw Error(formatProdErrorMessage2(329));
        }
        if ((lanes & 62914560) === lanes && (exitStatus = globalMostRecentFallbackTime + 300 - now(), 10 < exitStatus)) {
          markRootSuspended(shouldTimeSlice, lanes, workInProgressDeferredLane, !workInProgressRootDidSkipSuspendedSiblings);
          if (getNextLanes(shouldTimeSlice, 0, true) !== 0)
            break a;
          pendingEffectsLanes = lanes;
          shouldTimeSlice.timeoutHandle = scheduleTimeout(commitRootWhenReady.bind(null, shouldTimeSlice, forceSync, workInProgressRootRecoverableErrors, workInProgressTransitions, workInProgressRootDidIncludeRecursiveRenderUpdate, lanes, workInProgressDeferredLane, workInProgressRootInterleavedUpdatedLanes, workInProgressSuspendedRetryLanes, workInProgressRootDidSkipSuspendedSiblings, renderWasConcurrent, "Throttled", -0, 0), exitStatus);
          break a;
        }
        commitRootWhenReady(shouldTimeSlice, forceSync, workInProgressRootRecoverableErrors, workInProgressTransitions, workInProgressRootDidIncludeRecursiveRenderUpdate, lanes, workInProgressDeferredLane, workInProgressRootInterleavedUpdatedLanes, workInProgressSuspendedRetryLanes, workInProgressRootDidSkipSuspendedSiblings, renderWasConcurrent, null, -0, 0);
      }
    }
    break;
  } while (1);
  ensureRootIsScheduled(root$jscomp$0);
}
function commitRootWhenReady(root, finishedWork, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, completedRenderStartTime, completedRenderEndTime) {
  root.timeoutHandle = -1;
  suspendedCommitReason = finishedWork.subtreeFlags;
  if (suspendedCommitReason & 8192 || (suspendedCommitReason & 16785408) === 16785408) {
    suspendedCommitReason = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: true,
      waitingForViewTransition: false,
      unsuspend: noop$1
    };
    accumulateSuspenseyCommitOnFiber(finishedWork, lanes, suspendedCommitReason);
    var timeoutOffset = (lanes & 62914560) === lanes ? globalMostRecentFallbackTime - now() : (lanes & 4194048) === lanes ? globalMostRecentTransitionTime - now() : 0;
    timeoutOffset = waitForCommitToBeReady(suspendedCommitReason, timeoutOffset);
    if (timeoutOffset !== null) {
      pendingEffectsLanes = lanes;
      root.cancelPendingCommit = timeoutOffset(commitRoot.bind(null, root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes, exitStatus, suspendedCommitReason, null, completedRenderStartTime, completedRenderEndTime));
      markRootSuspended(root, lanes, spawnedLane, !didSkipSuspendedSiblings);
      return;
    }
  }
  commitRoot(root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes);
}
function isRenderConsistentWithExternalStores(finishedWork) {
  for (var node = finishedWork;; ) {
    var tag = node.tag;
    if ((tag === 0 || tag === 11 || tag === 15) && node.flags & 16384 && (tag = node.updateQueue, tag !== null && (tag = tag.stores, tag !== null)))
      for (var i = 0;i < tag.length; i++) {
        var check = tag[i], getSnapshot = check.getSnapshot;
        check = check.value;
        try {
          if (!objectIs(getSnapshot(), check))
            return false;
        } catch (error) {
          return false;
        }
      }
    tag = node.child;
    if (node.subtreeFlags & 16384 && tag !== null)
      tag.return = node, node = tag;
    else {
      if (node === finishedWork)
        break;
      for (;node.sibling === null; ) {
        if (node.return === null || node.return === finishedWork)
          return true;
        node = node.return;
      }
      node.sibling.return = node.return;
      node = node.sibling;
    }
  }
  return true;
}
function markRootSuspended(root, suspendedLanes, spawnedLane, didAttemptEntireTree) {
  suspendedLanes &= ~workInProgressRootPingedLanes;
  suspendedLanes &= ~workInProgressRootInterleavedUpdatedLanes;
  root.suspendedLanes |= suspendedLanes;
  root.pingedLanes &= ~suspendedLanes;
  didAttemptEntireTree && (root.warmLanes |= suspendedLanes);
  didAttemptEntireTree = root.expirationTimes;
  for (var lanes = suspendedLanes;0 < lanes; ) {
    var index$6 = 31 - clz32(lanes), lane = 1 << index$6;
    didAttemptEntireTree[index$6] = -1;
    lanes &= ~lane;
  }
  spawnedLane !== 0 && markSpawnedDeferredLane(root, spawnedLane, suspendedLanes);
}
function flushSyncWork$1() {
  return (executionContext & 6) === 0 ? (flushSyncWorkAcrossRoots_impl(0, false), false) : true;
}
function resetWorkInProgressStack() {
  if (workInProgress !== null) {
    if (workInProgressSuspendedReason === 0)
      var interruptedWork = workInProgress.return;
    else
      interruptedWork = workInProgress, lastContextDependency = currentlyRenderingFiber$1 = null, resetHooksOnUnwind(interruptedWork), thenableState$1 = null, thenableIndexCounter$1 = 0, interruptedWork = workInProgress;
    for (;interruptedWork !== null; )
      unwindInterruptedWork(interruptedWork.alternate, interruptedWork), interruptedWork = interruptedWork.return;
    workInProgress = null;
  }
}
function prepareFreshStack(root, lanes) {
  var timeoutHandle = root.timeoutHandle;
  timeoutHandle !== -1 && (root.timeoutHandle = -1, cancelTimeout(timeoutHandle));
  timeoutHandle = root.cancelPendingCommit;
  timeoutHandle !== null && (root.cancelPendingCommit = null, timeoutHandle());
  pendingEffectsLanes = 0;
  resetWorkInProgressStack();
  workInProgressRoot = root;
  workInProgress = timeoutHandle = createWorkInProgress(root.current, null);
  workInProgressRootRenderLanes = lanes;
  workInProgressSuspendedReason = 0;
  workInProgressThrownValue = null;
  workInProgressRootDidSkipSuspendedSiblings = false;
  workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root, lanes);
  workInProgressRootDidAttachPingListener = false;
  workInProgressSuspendedRetryLanes = workInProgressDeferredLane = workInProgressRootPingedLanes = workInProgressRootInterleavedUpdatedLanes = workInProgressRootSkippedLanes = workInProgressRootExitStatus = 0;
  workInProgressRootRecoverableErrors = workInProgressRootConcurrentErrors = null;
  workInProgressRootDidIncludeRecursiveRenderUpdate = false;
  (lanes & 8) !== 0 && (lanes |= lanes & 32);
  var allEntangledLanes = root.entangledLanes;
  if (allEntangledLanes !== 0)
    for (root = root.entanglements, allEntangledLanes &= lanes;0 < allEntangledLanes; ) {
      var index$4 = 31 - clz32(allEntangledLanes), lane = 1 << index$4;
      lanes |= root[index$4];
      allEntangledLanes &= ~lane;
    }
  entangledRenderLanes = lanes;
  finishQueueingConcurrentUpdates();
  return timeoutHandle;
}
function handleThrow(root, thrownValue) {
  currentlyRenderingFiber = null;
  ReactSharedInternals2.H = ContextOnlyDispatcher;
  thrownValue === SuspenseException || thrownValue === SuspenseActionException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 3) : thrownValue === SuspenseyCommitException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 4) : workInProgressSuspendedReason = thrownValue === SelectiveHydrationException ? 8 : thrownValue !== null && typeof thrownValue === "object" && typeof thrownValue.then === "function" ? 6 : 1;
  workInProgressThrownValue = thrownValue;
  workInProgress === null && (workInProgressRootExitStatus = 1, logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current)));
}
function shouldRemainOnPreviousScreen() {
  var handler = suspenseHandlerStackCursor.current;
  return handler === null ? true : (workInProgressRootRenderLanes & 4194048) === workInProgressRootRenderLanes ? shellBoundary === null ? true : false : (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes || (workInProgressRootRenderLanes & 536870912) !== 0 ? handler === shellBoundary : false;
}
function pushDispatcher() {
  var prevDispatcher = ReactSharedInternals2.H;
  ReactSharedInternals2.H = ContextOnlyDispatcher;
  return prevDispatcher === null ? ContextOnlyDispatcher : prevDispatcher;
}
function pushAsyncDispatcher() {
  var prevAsyncDispatcher = ReactSharedInternals2.A;
  ReactSharedInternals2.A = DefaultAsyncDispatcher;
  return prevAsyncDispatcher;
}
function renderDidSuspendDelayIfPossible() {
  workInProgressRootExitStatus = 4;
  workInProgressRootDidSkipSuspendedSiblings || (workInProgressRootRenderLanes & 4194048) !== workInProgressRootRenderLanes && suspenseHandlerStackCursor.current !== null || (workInProgressRootIsPrerendering = true);
  (workInProgressRootSkippedLanes & 134217727) === 0 && (workInProgressRootInterleavedUpdatedLanes & 134217727) === 0 || workInProgressRoot === null || markRootSuspended(workInProgressRoot, workInProgressRootRenderLanes, workInProgressDeferredLane, false);
}
function renderRootSync(root, lanes, shouldYieldForPrerendering) {
  var prevExecutionContext = executionContext;
  executionContext |= 2;
  var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
  if (workInProgressRoot !== root || workInProgressRootRenderLanes !== lanes)
    workInProgressTransitions = null, prepareFreshStack(root, lanes);
  lanes = false;
  var exitStatus = workInProgressRootExitStatus;
  a:
    do
      try {
        if (workInProgressSuspendedReason !== 0 && workInProgress !== null) {
          var unitOfWork = workInProgress, thrownValue = workInProgressThrownValue;
          switch (workInProgressSuspendedReason) {
            case 8:
              resetWorkInProgressStack();
              exitStatus = 6;
              break a;
            case 3:
            case 2:
            case 9:
            case 6:
              suspenseHandlerStackCursor.current === null && (lanes = true);
              var reason = workInProgressSuspendedReason;
              workInProgressSuspendedReason = 0;
              workInProgressThrownValue = null;
              throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, reason);
              if (shouldYieldForPrerendering && workInProgressRootIsPrerendering) {
                exitStatus = 0;
                break a;
              }
              break;
            default:
              reason = workInProgressSuspendedReason, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, reason);
          }
        }
        workLoopSync();
        exitStatus = workInProgressRootExitStatus;
        break;
      } catch (thrownValue$165) {
        handleThrow(root, thrownValue$165);
      }
    while (1);
  lanes && root.shellSuspendCounter++;
  lastContextDependency = currentlyRenderingFiber$1 = null;
  executionContext = prevExecutionContext;
  ReactSharedInternals2.H = prevDispatcher;
  ReactSharedInternals2.A = prevAsyncDispatcher;
  workInProgress === null && (workInProgressRoot = null, workInProgressRootRenderLanes = 0, finishQueueingConcurrentUpdates());
  return exitStatus;
}
function workLoopSync() {
  for (;workInProgress !== null; )
    performUnitOfWork(workInProgress);
}
function renderRootConcurrent(root, lanes) {
  var prevExecutionContext = executionContext;
  executionContext |= 2;
  var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
  workInProgressRoot !== root || workInProgressRootRenderLanes !== lanes ? (workInProgressTransitions = null, workInProgressRootRenderTargetTime = now() + 500, prepareFreshStack(root, lanes)) : workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root, lanes);
  a:
    do
      try {
        if (workInProgressSuspendedReason !== 0 && workInProgress !== null) {
          lanes = workInProgress;
          var thrownValue = workInProgressThrownValue;
          b:
            switch (workInProgressSuspendedReason) {
              case 1:
                workInProgressSuspendedReason = 0;
                workInProgressThrownValue = null;
                throwAndUnwindWorkLoop(root, lanes, thrownValue, 1);
                break;
              case 2:
              case 9:
                if (isThenableResolved(thrownValue)) {
                  workInProgressSuspendedReason = 0;
                  workInProgressThrownValue = null;
                  replaySuspendedUnitOfWork(lanes);
                  break;
                }
                lanes = function() {
                  workInProgressSuspendedReason !== 2 && workInProgressSuspendedReason !== 9 || workInProgressRoot !== root || (workInProgressSuspendedReason = 7);
                  ensureRootIsScheduled(root);
                };
                thrownValue.then(lanes, lanes);
                break a;
              case 3:
                workInProgressSuspendedReason = 7;
                break a;
              case 4:
                workInProgressSuspendedReason = 5;
                break a;
              case 7:
                isThenableResolved(thrownValue) ? (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, replaySuspendedUnitOfWork(lanes)) : (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root, lanes, thrownValue, 7));
                break;
              case 5:
                var resource = null;
                switch (workInProgress.tag) {
                  case 26:
                    resource = workInProgress.memoizedState;
                  case 5:
                  case 27:
                    var hostFiber = workInProgress;
                    if (resource ? preloadResource(resource) : hostFiber.stateNode.complete) {
                      workInProgressSuspendedReason = 0;
                      workInProgressThrownValue = null;
                      var sibling = hostFiber.sibling;
                      if (sibling !== null)
                        workInProgress = sibling;
                      else {
                        var returnFiber = hostFiber.return;
                        returnFiber !== null ? (workInProgress = returnFiber, completeUnitOfWork(returnFiber)) : workInProgress = null;
                      }
                      break b;
                    }
                }
                workInProgressSuspendedReason = 0;
                workInProgressThrownValue = null;
                throwAndUnwindWorkLoop(root, lanes, thrownValue, 5);
                break;
              case 6:
                workInProgressSuspendedReason = 0;
                workInProgressThrownValue = null;
                throwAndUnwindWorkLoop(root, lanes, thrownValue, 6);
                break;
              case 8:
                resetWorkInProgressStack();
                workInProgressRootExitStatus = 6;
                break a;
              default:
                throw Error(formatProdErrorMessage2(462));
            }
        }
        workLoopConcurrentByScheduler();
        break;
      } catch (thrownValue$167) {
        handleThrow(root, thrownValue$167);
      }
    while (1);
  lastContextDependency = currentlyRenderingFiber$1 = null;
  ReactSharedInternals2.H = prevDispatcher;
  ReactSharedInternals2.A = prevAsyncDispatcher;
  executionContext = prevExecutionContext;
  if (workInProgress !== null)
    return 0;
  workInProgressRoot = null;
  workInProgressRootRenderLanes = 0;
  finishQueueingConcurrentUpdates();
  return workInProgressRootExitStatus;
}
function workLoopConcurrentByScheduler() {
  for (;workInProgress !== null && !shouldYield(); )
    performUnitOfWork(workInProgress);
}
function performUnitOfWork(unitOfWork) {
  var next = beginWork(unitOfWork.alternate, unitOfWork, entangledRenderLanes);
  unitOfWork.memoizedProps = unitOfWork.pendingProps;
  next === null ? completeUnitOfWork(unitOfWork) : workInProgress = next;
}
function replaySuspendedUnitOfWork(unitOfWork) {
  var next = unitOfWork;
  var current = next.alternate;
  switch (next.tag) {
    case 15:
    case 0:
      next = replayFunctionComponent(current, next, next.pendingProps, next.type, undefined, workInProgressRootRenderLanes);
      break;
    case 11:
      next = replayFunctionComponent(current, next, next.pendingProps, next.type.render, next.ref, workInProgressRootRenderLanes);
      break;
    case 5:
      resetHooksOnUnwind(next);
    default:
      unwindInterruptedWork(current, next), next = workInProgress = resetWorkInProgress(next, entangledRenderLanes), next = beginWork(current, next, entangledRenderLanes);
  }
  unitOfWork.memoizedProps = unitOfWork.pendingProps;
  next === null ? completeUnitOfWork(unitOfWork) : workInProgress = next;
}
function throwAndUnwindWorkLoop(root, unitOfWork, thrownValue, suspendedReason) {
  lastContextDependency = currentlyRenderingFiber$1 = null;
  resetHooksOnUnwind(unitOfWork);
  thenableState$1 = null;
  thenableIndexCounter$1 = 0;
  var returnFiber = unitOfWork.return;
  try {
    if (throwException(root, returnFiber, unitOfWork, thrownValue, workInProgressRootRenderLanes)) {
      workInProgressRootExitStatus = 1;
      logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current));
      workInProgress = null;
      return;
    }
  } catch (error) {
    if (returnFiber !== null)
      throw workInProgress = returnFiber, error;
    workInProgressRootExitStatus = 1;
    logUncaughtError(root, createCapturedValueAtFiber(thrownValue, root.current));
    workInProgress = null;
    return;
  }
  if (unitOfWork.flags & 32768) {
    if (isHydrating || suspendedReason === 1)
      root = true;
    else if (workInProgressRootIsPrerendering || (workInProgressRootRenderLanes & 536870912) !== 0)
      root = false;
    else if (workInProgressRootDidSkipSuspendedSiblings = root = true, suspendedReason === 2 || suspendedReason === 9 || suspendedReason === 3 || suspendedReason === 6)
      suspendedReason = suspenseHandlerStackCursor.current, suspendedReason !== null && suspendedReason.tag === 13 && (suspendedReason.flags |= 16384);
    unwindUnitOfWork(unitOfWork, root);
  } else
    completeUnitOfWork(unitOfWork);
}
function completeUnitOfWork(unitOfWork) {
  var completedWork = unitOfWork;
  do {
    if ((completedWork.flags & 32768) !== 0) {
      unwindUnitOfWork(completedWork, workInProgressRootDidSkipSuspendedSiblings);
      return;
    }
    unitOfWork = completedWork.return;
    var next = completeWork(completedWork.alternate, completedWork, entangledRenderLanes);
    if (next !== null) {
      workInProgress = next;
      return;
    }
    completedWork = completedWork.sibling;
    if (completedWork !== null) {
      workInProgress = completedWork;
      return;
    }
    workInProgress = completedWork = unitOfWork;
  } while (completedWork !== null);
  workInProgressRootExitStatus === 0 && (workInProgressRootExitStatus = 5);
}
function unwindUnitOfWork(unitOfWork, skipSiblings) {
  do {
    var next = unwindWork(unitOfWork.alternate, unitOfWork);
    if (next !== null) {
      next.flags &= 32767;
      workInProgress = next;
      return;
    }
    next = unitOfWork.return;
    next !== null && (next.flags |= 32768, next.subtreeFlags = 0, next.deletions = null);
    if (!skipSiblings && (unitOfWork = unitOfWork.sibling, unitOfWork !== null)) {
      workInProgress = unitOfWork;
      return;
    }
    workInProgress = unitOfWork = next;
  } while (unitOfWork !== null);
  workInProgressRootExitStatus = 6;
  workInProgress = null;
}
function commitRoot(root, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes) {
  root.cancelPendingCommit = null;
  do
    flushPendingEffects();
  while (pendingEffectsStatus !== 0);
  if ((executionContext & 6) !== 0)
    throw Error(formatProdErrorMessage2(327));
  if (finishedWork !== null) {
    if (finishedWork === root.current)
      throw Error(formatProdErrorMessage2(177));
    didIncludeRenderPhaseUpdate = finishedWork.lanes | finishedWork.childLanes;
    didIncludeRenderPhaseUpdate |= concurrentlyUpdatedLanes;
    markRootFinished(root, lanes, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes);
    root === workInProgressRoot && (workInProgress = workInProgressRoot = null, workInProgressRootRenderLanes = 0);
    pendingFinishedWork = finishedWork;
    pendingEffectsRoot = root;
    pendingEffectsLanes = lanes;
    pendingEffectsRemainingLanes = didIncludeRenderPhaseUpdate;
    pendingPassiveTransitions = transitions;
    pendingRecoverableErrors = recoverableErrors;
    (finishedWork.subtreeFlags & 10256) !== 0 || (finishedWork.flags & 10256) !== 0 ? (root.callbackNode = null, root.callbackPriority = 0, scheduleCallback$1(NormalPriority$1, function() {
      flushPassiveEffects();
      return null;
    })) : (root.callbackNode = null, root.callbackPriority = 0);
    recoverableErrors = (finishedWork.flags & 13878) !== 0;
    if ((finishedWork.subtreeFlags & 13878) !== 0 || recoverableErrors) {
      recoverableErrors = ReactSharedInternals2.T;
      ReactSharedInternals2.T = null;
      transitions = ReactDOMSharedInternals.p;
      ReactDOMSharedInternals.p = 2;
      spawnedLane = executionContext;
      executionContext |= 4;
      try {
        commitBeforeMutationEffects(root, finishedWork, lanes);
      } finally {
        executionContext = spawnedLane, ReactDOMSharedInternals.p = transitions, ReactSharedInternals2.T = recoverableErrors;
      }
    }
    pendingEffectsStatus = 1;
    flushMutationEffects();
    flushLayoutEffects();
    flushSpawnedWork();
  }
}
function flushMutationEffects() {
  if (pendingEffectsStatus === 1) {
    pendingEffectsStatus = 0;
    var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootMutationHasEffect = (finishedWork.flags & 13878) !== 0;
    if ((finishedWork.subtreeFlags & 13878) !== 0 || rootMutationHasEffect) {
      rootMutationHasEffect = ReactSharedInternals2.T;
      ReactSharedInternals2.T = null;
      var previousPriority = ReactDOMSharedInternals.p;
      ReactDOMSharedInternals.p = 2;
      var prevExecutionContext = executionContext;
      executionContext |= 4;
      try {
        commitMutationEffectsOnFiber(finishedWork, root);
        var priorSelectionInformation = selectionInformation, curFocusedElem = getActiveElementDeep(root.containerInfo), { focusedElem: priorFocusedElem, selectionRange: priorSelectionRange } = priorSelectionInformation;
        if (curFocusedElem !== priorFocusedElem && priorFocusedElem && priorFocusedElem.ownerDocument && containsNode(priorFocusedElem.ownerDocument.documentElement, priorFocusedElem)) {
          if (priorSelectionRange !== null && hasSelectionCapabilities(priorFocusedElem)) {
            var { start, end } = priorSelectionRange;
            end === undefined && (end = start);
            if ("selectionStart" in priorFocusedElem)
              priorFocusedElem.selectionStart = start, priorFocusedElem.selectionEnd = Math.min(end, priorFocusedElem.value.length);
            else {
              var doc = priorFocusedElem.ownerDocument || document, win = doc && doc.defaultView || window;
              if (win.getSelection) {
                var selection = win.getSelection(), length = priorFocusedElem.textContent.length, start$jscomp$0 = Math.min(priorSelectionRange.start, length), end$jscomp$0 = priorSelectionRange.end === undefined ? start$jscomp$0 : Math.min(priorSelectionRange.end, length);
                !selection.extend && start$jscomp$0 > end$jscomp$0 && (curFocusedElem = end$jscomp$0, end$jscomp$0 = start$jscomp$0, start$jscomp$0 = curFocusedElem);
                var startMarker = getNodeForCharacterOffset(priorFocusedElem, start$jscomp$0), endMarker = getNodeForCharacterOffset(priorFocusedElem, end$jscomp$0);
                if (startMarker && endMarker && (selection.rangeCount !== 1 || selection.anchorNode !== startMarker.node || selection.anchorOffset !== startMarker.offset || selection.focusNode !== endMarker.node || selection.focusOffset !== endMarker.offset)) {
                  var range = doc.createRange();
                  range.setStart(startMarker.node, startMarker.offset);
                  selection.removeAllRanges();
                  start$jscomp$0 > end$jscomp$0 ? (selection.addRange(range), selection.extend(endMarker.node, endMarker.offset)) : (range.setEnd(endMarker.node, endMarker.offset), selection.addRange(range));
                }
              }
            }
          }
          doc = [];
          for (selection = priorFocusedElem;selection = selection.parentNode; )
            selection.nodeType === 1 && doc.push({
              element: selection,
              left: selection.scrollLeft,
              top: selection.scrollTop
            });
          typeof priorFocusedElem.focus === "function" && priorFocusedElem.focus();
          for (priorFocusedElem = 0;priorFocusedElem < doc.length; priorFocusedElem++) {
            var info = doc[priorFocusedElem];
            info.element.scrollLeft = info.left;
            info.element.scrollTop = info.top;
          }
        }
        _enabled = !!eventsEnabled;
        selectionInformation = eventsEnabled = null;
      } finally {
        executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals2.T = rootMutationHasEffect;
      }
    }
    root.current = finishedWork;
    pendingEffectsStatus = 2;
  }
}
function flushLayoutEffects() {
  if (pendingEffectsStatus === 2) {
    pendingEffectsStatus = 0;
    var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootHasLayoutEffect = (finishedWork.flags & 8772) !== 0;
    if ((finishedWork.subtreeFlags & 8772) !== 0 || rootHasLayoutEffect) {
      rootHasLayoutEffect = ReactSharedInternals2.T;
      ReactSharedInternals2.T = null;
      var previousPriority = ReactDOMSharedInternals.p;
      ReactDOMSharedInternals.p = 2;
      var prevExecutionContext = executionContext;
      executionContext |= 4;
      try {
        commitLayoutEffectOnFiber(root, finishedWork.alternate, finishedWork);
      } finally {
        executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals2.T = rootHasLayoutEffect;
      }
    }
    pendingEffectsStatus = 3;
  }
}
function flushSpawnedWork() {
  if (pendingEffectsStatus === 4 || pendingEffectsStatus === 3) {
    pendingEffectsStatus = 0;
    requestPaint();
    var root = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, recoverableErrors = pendingRecoverableErrors;
    (finishedWork.subtreeFlags & 10256) !== 0 || (finishedWork.flags & 10256) !== 0 ? pendingEffectsStatus = 5 : (pendingEffectsStatus = 0, pendingFinishedWork = pendingEffectsRoot = null, releaseRootPooledCache(root, root.pendingLanes));
    var remainingLanes = root.pendingLanes;
    remainingLanes === 0 && (legacyErrorBoundariesThatAlreadyFailed = null);
    lanesToEventPriority(lanes);
    finishedWork = finishedWork.stateNode;
    if (injectedHook && typeof injectedHook.onCommitFiberRoot === "function")
      try {
        injectedHook.onCommitFiberRoot(rendererID, finishedWork, undefined, (finishedWork.current.flags & 128) === 128);
      } catch (err) {}
    if (recoverableErrors !== null) {
      finishedWork = ReactSharedInternals2.T;
      remainingLanes = ReactDOMSharedInternals.p;
      ReactDOMSharedInternals.p = 2;
      ReactSharedInternals2.T = null;
      try {
        for (var onRecoverableError = root.onRecoverableError, i = 0;i < recoverableErrors.length; i++) {
          var recoverableError = recoverableErrors[i];
          onRecoverableError(recoverableError.value, {
            componentStack: recoverableError.stack
          });
        }
      } finally {
        ReactSharedInternals2.T = finishedWork, ReactDOMSharedInternals.p = remainingLanes;
      }
    }
    (pendingEffectsLanes & 3) !== 0 && flushPendingEffects();
    ensureRootIsScheduled(root);
    remainingLanes = root.pendingLanes;
    (lanes & 261930) !== 0 && (remainingLanes & 42) !== 0 ? root === rootWithNestedUpdates ? nestedUpdateCount++ : (nestedUpdateCount = 0, rootWithNestedUpdates = root) : nestedUpdateCount = 0;
    flushSyncWorkAcrossRoots_impl(0, false);
  }
}
function releaseRootPooledCache(root, remainingLanes) {
  (root.pooledCacheLanes &= remainingLanes) === 0 && (remainingLanes = root.pooledCache, remainingLanes != null && (root.pooledCache = null, releaseCache(remainingLanes)));
}
function flushPendingEffects() {
  flushMutationEffects();
  flushLayoutEffects();
  flushSpawnedWork();
  return flushPassiveEffects();
}
function flushPassiveEffects() {
  if (pendingEffectsStatus !== 5)
    return false;
  var root = pendingEffectsRoot, remainingLanes = pendingEffectsRemainingLanes;
  pendingEffectsRemainingLanes = 0;
  var renderPriority = lanesToEventPriority(pendingEffectsLanes), prevTransition = ReactSharedInternals2.T, previousPriority = ReactDOMSharedInternals.p;
  try {
    ReactDOMSharedInternals.p = 32 > renderPriority ? 32 : renderPriority;
    ReactSharedInternals2.T = null;
    renderPriority = pendingPassiveTransitions;
    pendingPassiveTransitions = null;
    var root$jscomp$0 = pendingEffectsRoot, lanes = pendingEffectsLanes;
    pendingEffectsStatus = 0;
    pendingFinishedWork = pendingEffectsRoot = null;
    pendingEffectsLanes = 0;
    if ((executionContext & 6) !== 0)
      throw Error(formatProdErrorMessage2(331));
    var prevExecutionContext = executionContext;
    executionContext |= 4;
    commitPassiveUnmountOnFiber(root$jscomp$0.current);
    commitPassiveMountOnFiber(root$jscomp$0, root$jscomp$0.current, lanes, renderPriority);
    executionContext = prevExecutionContext;
    flushSyncWorkAcrossRoots_impl(0, false);
    if (injectedHook && typeof injectedHook.onPostCommitFiberRoot === "function")
      try {
        injectedHook.onPostCommitFiberRoot(rendererID, root$jscomp$0);
      } catch (err) {}
    return true;
  } finally {
    ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals2.T = prevTransition, releaseRootPooledCache(root, remainingLanes);
  }
}
function captureCommitPhaseErrorOnRoot(rootFiber, sourceFiber, error) {
  sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
  sourceFiber = createRootErrorUpdate(rootFiber.stateNode, sourceFiber, 2);
  rootFiber = enqueueUpdate(rootFiber, sourceFiber, 2);
  rootFiber !== null && (markRootUpdated$1(rootFiber, 2), ensureRootIsScheduled(rootFiber));
}
function captureCommitPhaseError(sourceFiber, nearestMountedAncestor, error) {
  if (sourceFiber.tag === 3)
    captureCommitPhaseErrorOnRoot(sourceFiber, sourceFiber, error);
  else
    for (;nearestMountedAncestor !== null; ) {
      if (nearestMountedAncestor.tag === 3) {
        captureCommitPhaseErrorOnRoot(nearestMountedAncestor, sourceFiber, error);
        break;
      } else if (nearestMountedAncestor.tag === 1) {
        var instance = nearestMountedAncestor.stateNode;
        if (typeof nearestMountedAncestor.type.getDerivedStateFromError === "function" || typeof instance.componentDidCatch === "function" && (legacyErrorBoundariesThatAlreadyFailed === null || !legacyErrorBoundariesThatAlreadyFailed.has(instance))) {
          sourceFiber = createCapturedValueAtFiber(error, sourceFiber);
          error = createClassErrorUpdate(2);
          instance = enqueueUpdate(nearestMountedAncestor, error, 2);
          instance !== null && (initializeClassErrorUpdate(error, instance, nearestMountedAncestor, sourceFiber), markRootUpdated$1(instance, 2), ensureRootIsScheduled(instance));
          break;
        }
      }
      nearestMountedAncestor = nearestMountedAncestor.return;
    }
}
function attachPingListener(root, wakeable, lanes) {
  var pingCache = root.pingCache;
  if (pingCache === null) {
    pingCache = root.pingCache = new PossiblyWeakMap;
    var threadIDs = new Set;
    pingCache.set(wakeable, threadIDs);
  } else
    threadIDs = pingCache.get(wakeable), threadIDs === undefined && (threadIDs = new Set, pingCache.set(wakeable, threadIDs));
  threadIDs.has(lanes) || (workInProgressRootDidAttachPingListener = true, threadIDs.add(lanes), root = pingSuspendedRoot.bind(null, root, wakeable, lanes), wakeable.then(root, root));
}
function pingSuspendedRoot(root, wakeable, pingedLanes) {
  var pingCache = root.pingCache;
  pingCache !== null && pingCache.delete(wakeable);
  root.pingedLanes |= root.suspendedLanes & pingedLanes;
  root.warmLanes &= ~pingedLanes;
  workInProgressRoot === root && (workInProgressRootRenderLanes & pingedLanes) === pingedLanes && (workInProgressRootExitStatus === 4 || workInProgressRootExitStatus === 3 && (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes && 300 > now() - globalMostRecentFallbackTime ? (executionContext & 2) === 0 && prepareFreshStack(root, 0) : workInProgressRootPingedLanes |= pingedLanes, workInProgressSuspendedRetryLanes === workInProgressRootRenderLanes && (workInProgressSuspendedRetryLanes = 0));
  ensureRootIsScheduled(root);
}
function retryTimedOutBoundary(boundaryFiber, retryLane) {
  retryLane === 0 && (retryLane = claimNextRetryLane());
  boundaryFiber = enqueueConcurrentRenderForLane(boundaryFiber, retryLane);
  boundaryFiber !== null && (markRootUpdated$1(boundaryFiber, retryLane), ensureRootIsScheduled(boundaryFiber));
}
function retryDehydratedSuspenseBoundary(boundaryFiber) {
  var suspenseState = boundaryFiber.memoizedState, retryLane = 0;
  suspenseState !== null && (retryLane = suspenseState.retryLane);
  retryTimedOutBoundary(boundaryFiber, retryLane);
}
function resolveRetryWakeable(boundaryFiber, wakeable) {
  var retryLane = 0;
  switch (boundaryFiber.tag) {
    case 31:
    case 13:
      var retryCache = boundaryFiber.stateNode;
      var suspenseState = boundaryFiber.memoizedState;
      suspenseState !== null && (retryLane = suspenseState.retryLane);
      break;
    case 19:
      retryCache = boundaryFiber.stateNode;
      break;
    case 22:
      retryCache = boundaryFiber.stateNode._retryCache;
      break;
    default:
      throw Error(formatProdErrorMessage2(314));
  }
  retryCache !== null && retryCache.delete(wakeable);
  retryTimedOutBoundary(boundaryFiber, retryLane);
}
function scheduleCallback$1(priorityLevel, callback) {
  return scheduleCallback$3(priorityLevel, callback);
}
function ensureRootIsScheduled(root) {
  root !== lastScheduledRoot && root.next === null && (lastScheduledRoot === null ? firstScheduledRoot = lastScheduledRoot = root : lastScheduledRoot = lastScheduledRoot.next = root);
  mightHavePendingSyncWork = true;
  didScheduleMicrotask || (didScheduleMicrotask = true, scheduleImmediateRootScheduleTask());
}
function flushSyncWorkAcrossRoots_impl(syncTransitionLanes, onlyLegacy) {
  if (!isFlushingWork && mightHavePendingSyncWork) {
    isFlushingWork = true;
    do {
      var didPerformSomeWork = false;
      for (var root$170 = firstScheduledRoot;root$170 !== null; ) {
        if (!onlyLegacy)
          if (syncTransitionLanes !== 0) {
            var pendingLanes = root$170.pendingLanes;
            if (pendingLanes === 0)
              var JSCompiler_inline_result = 0;
            else {
              var suspendedLanes = root$170.suspendedLanes, pingedLanes = root$170.pingedLanes;
              JSCompiler_inline_result = (1 << 31 - clz32(42 | syncTransitionLanes) + 1) - 1;
              JSCompiler_inline_result &= pendingLanes & ~(suspendedLanes & ~pingedLanes);
              JSCompiler_inline_result = JSCompiler_inline_result & 201326741 ? JSCompiler_inline_result & 201326741 | 1 : JSCompiler_inline_result ? JSCompiler_inline_result | 2 : 0;
            }
            JSCompiler_inline_result !== 0 && (didPerformSomeWork = true, performSyncWorkOnRoot(root$170, JSCompiler_inline_result));
          } else
            JSCompiler_inline_result = workInProgressRootRenderLanes, JSCompiler_inline_result = getNextLanes(root$170, root$170 === workInProgressRoot ? JSCompiler_inline_result : 0, root$170.cancelPendingCommit !== null || root$170.timeoutHandle !== -1), (JSCompiler_inline_result & 3) === 0 || checkIfRootIsPrerendering(root$170, JSCompiler_inline_result) || (didPerformSomeWork = true, performSyncWorkOnRoot(root$170, JSCompiler_inline_result));
        root$170 = root$170.next;
      }
    } while (didPerformSomeWork);
    isFlushingWork = false;
  }
}
function processRootScheduleInImmediateTask() {
  processRootScheduleInMicrotask();
}
function processRootScheduleInMicrotask() {
  mightHavePendingSyncWork = didScheduleMicrotask = false;
  var syncTransitionLanes = 0;
  currentEventTransitionLane !== 0 && shouldAttemptEagerTransition() && (syncTransitionLanes = currentEventTransitionLane);
  for (var currentTime = now(), prev = null, root = firstScheduledRoot;root !== null; ) {
    var next = root.next, nextLanes = scheduleTaskForRootDuringMicrotask(root, currentTime);
    if (nextLanes === 0)
      root.next = null, prev === null ? firstScheduledRoot = next : prev.next = next, next === null && (lastScheduledRoot = prev);
    else if (prev = root, syncTransitionLanes !== 0 || (nextLanes & 3) !== 0)
      mightHavePendingSyncWork = true;
    root = next;
  }
  pendingEffectsStatus !== 0 && pendingEffectsStatus !== 5 || flushSyncWorkAcrossRoots_impl(syncTransitionLanes, false);
  currentEventTransitionLane !== 0 && (currentEventTransitionLane = 0);
}
function scheduleTaskForRootDuringMicrotask(root, currentTime) {
  for (var { suspendedLanes, pingedLanes, expirationTimes } = root, lanes = root.pendingLanes & -62914561;0 < lanes; ) {
    var index$5 = 31 - clz32(lanes), lane = 1 << index$5, expirationTime = expirationTimes[index$5];
    if (expirationTime === -1) {
      if ((lane & suspendedLanes) === 0 || (lane & pingedLanes) !== 0)
        expirationTimes[index$5] = computeExpirationTime(lane, currentTime);
    } else
      expirationTime <= currentTime && (root.expiredLanes |= lane);
    lanes &= ~lane;
  }
  currentTime = workInProgressRoot;
  suspendedLanes = workInProgressRootRenderLanes;
  suspendedLanes = getNextLanes(root, root === currentTime ? suspendedLanes : 0, root.cancelPendingCommit !== null || root.timeoutHandle !== -1);
  pingedLanes = root.callbackNode;
  if (suspendedLanes === 0 || root === currentTime && (workInProgressSuspendedReason === 2 || workInProgressSuspendedReason === 9) || root.cancelPendingCommit !== null)
    return pingedLanes !== null && pingedLanes !== null && cancelCallback$1(pingedLanes), root.callbackNode = null, root.callbackPriority = 0;
  if ((suspendedLanes & 3) === 0 || checkIfRootIsPrerendering(root, suspendedLanes)) {
    currentTime = suspendedLanes & -suspendedLanes;
    if (currentTime === root.callbackPriority)
      return currentTime;
    pingedLanes !== null && cancelCallback$1(pingedLanes);
    switch (lanesToEventPriority(suspendedLanes)) {
      case 2:
      case 8:
        suspendedLanes = UserBlockingPriority;
        break;
      case 32:
        suspendedLanes = NormalPriority$1;
        break;
      case 268435456:
        suspendedLanes = IdlePriority;
        break;
      default:
        suspendedLanes = NormalPriority$1;
    }
    pingedLanes = performWorkOnRootViaSchedulerTask.bind(null, root);
    suspendedLanes = scheduleCallback$3(suspendedLanes, pingedLanes);
    root.callbackPriority = currentTime;
    root.callbackNode = suspendedLanes;
    return currentTime;
  }
  pingedLanes !== null && pingedLanes !== null && cancelCallback$1(pingedLanes);
  root.callbackPriority = 2;
  root.callbackNode = null;
  return 2;
}
function performWorkOnRootViaSchedulerTask(root, didTimeout) {
  if (pendingEffectsStatus !== 0 && pendingEffectsStatus !== 5)
    return root.callbackNode = null, root.callbackPriority = 0, null;
  var originalCallbackNode = root.callbackNode;
  if (flushPendingEffects() && root.callbackNode !== originalCallbackNode)
    return null;
  var workInProgressRootRenderLanes$jscomp$0 = workInProgressRootRenderLanes;
  workInProgressRootRenderLanes$jscomp$0 = getNextLanes(root, root === workInProgressRoot ? workInProgressRootRenderLanes$jscomp$0 : 0, root.cancelPendingCommit !== null || root.timeoutHandle !== -1);
  if (workInProgressRootRenderLanes$jscomp$0 === 0)
    return null;
  performWorkOnRoot(root, workInProgressRootRenderLanes$jscomp$0, didTimeout);
  scheduleTaskForRootDuringMicrotask(root, now());
  return root.callbackNode != null && root.callbackNode === originalCallbackNode ? performWorkOnRootViaSchedulerTask.bind(null, root) : null;
}
function performSyncWorkOnRoot(root, lanes) {
  if (flushPendingEffects())
    return null;
  performWorkOnRoot(root, lanes, true);
}
function scheduleImmediateRootScheduleTask() {
  scheduleMicrotask(function() {
    (executionContext & 6) !== 0 ? scheduleCallback$3(ImmediatePriority, processRootScheduleInImmediateTask) : processRootScheduleInMicrotask();
  });
}
function requestTransitionLane() {
  if (currentEventTransitionLane === 0) {
    var actionScopeLane = currentEntangledLane;
    actionScopeLane === 0 && (actionScopeLane = nextTransitionUpdateLane, nextTransitionUpdateLane <<= 1, (nextTransitionUpdateLane & 261888) === 0 && (nextTransitionUpdateLane = 256));
    currentEventTransitionLane = actionScopeLane;
  }
  return currentEventTransitionLane;
}
function coerceFormActionProp(actionProp) {
  return actionProp == null || typeof actionProp === "symbol" || typeof actionProp === "boolean" ? null : typeof actionProp === "function" ? actionProp : sanitizeURL("" + actionProp);
}
function createFormDataWithSubmitter(form, submitter) {
  var temp = submitter.ownerDocument.createElement("input");
  temp.name = submitter.name;
  temp.value = submitter.value;
  form.id && temp.setAttribute("form", form.id);
  submitter.parentNode.insertBefore(temp, submitter);
  form = new FormData(form);
  temp.parentNode.removeChild(temp);
  return form;
}
function extractEvents$1(dispatchQueue, domEventName, maybeTargetInst, nativeEvent, nativeEventTarget) {
  if (domEventName === "submit" && maybeTargetInst && maybeTargetInst.stateNode === nativeEventTarget) {
    var action = coerceFormActionProp((nativeEventTarget[internalPropsKey] || null).action), submitter = nativeEvent.submitter;
    submitter && (domEventName = (domEventName = submitter[internalPropsKey] || null) ? coerceFormActionProp(domEventName.formAction) : submitter.getAttribute("formAction"), domEventName !== null && (action = domEventName, submitter = null));
    var event = new SyntheticEvent("action", "action", null, nativeEvent, nativeEventTarget);
    dispatchQueue.push({
      event,
      listeners: [
        {
          instance: null,
          listener: function() {
            if (nativeEvent.defaultPrevented) {
              if (currentEventTransitionLane !== 0) {
                var formData = submitter ? createFormDataWithSubmitter(nativeEventTarget, submitter) : new FormData(nativeEventTarget);
                startHostTransition(maybeTargetInst, {
                  pending: true,
                  data: formData,
                  method: nativeEventTarget.method,
                  action
                }, null, formData);
              }
            } else
              typeof action === "function" && (event.preventDefault(), formData = submitter ? createFormDataWithSubmitter(nativeEventTarget, submitter) : new FormData(nativeEventTarget), startHostTransition(maybeTargetInst, {
                pending: true,
                data: formData,
                method: nativeEventTarget.method,
                action
              }, action, formData));
          },
          currentTarget: nativeEventTarget
        }
      ]
    });
  }
}
function processDispatchQueue(dispatchQueue, eventSystemFlags) {
  eventSystemFlags = (eventSystemFlags & 4) !== 0;
  for (var i = 0;i < dispatchQueue.length; i++) {
    var _dispatchQueue$i = dispatchQueue[i], event = _dispatchQueue$i.event;
    _dispatchQueue$i = _dispatchQueue$i.listeners;
    a: {
      var previousInstance = undefined;
      if (eventSystemFlags)
        for (var i$jscomp$0 = _dispatchQueue$i.length - 1;0 <= i$jscomp$0; i$jscomp$0--) {
          var _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0], instance = _dispatchListeners$i.instance, currentTarget = _dispatchListeners$i.currentTarget;
          _dispatchListeners$i = _dispatchListeners$i.listener;
          if (instance !== previousInstance && event.isPropagationStopped())
            break a;
          previousInstance = _dispatchListeners$i;
          event.currentTarget = currentTarget;
          try {
            previousInstance(event);
          } catch (error) {
            reportGlobalError(error);
          }
          event.currentTarget = null;
          previousInstance = instance;
        }
      else
        for (i$jscomp$0 = 0;i$jscomp$0 < _dispatchQueue$i.length; i$jscomp$0++) {
          _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0];
          instance = _dispatchListeners$i.instance;
          currentTarget = _dispatchListeners$i.currentTarget;
          _dispatchListeners$i = _dispatchListeners$i.listener;
          if (instance !== previousInstance && event.isPropagationStopped())
            break a;
          previousInstance = _dispatchListeners$i;
          event.currentTarget = currentTarget;
          try {
            previousInstance(event);
          } catch (error) {
            reportGlobalError(error);
          }
          event.currentTarget = null;
          previousInstance = instance;
        }
    }
  }
}
function listenToNonDelegatedEvent(domEventName, targetElement) {
  var JSCompiler_inline_result = targetElement[internalEventHandlersKey];
  JSCompiler_inline_result === undefined && (JSCompiler_inline_result = targetElement[internalEventHandlersKey] = new Set);
  var listenerSetKey = domEventName + "__bubble";
  JSCompiler_inline_result.has(listenerSetKey) || (addTrappedEventListener(targetElement, domEventName, 2, false), JSCompiler_inline_result.add(listenerSetKey));
}
function listenToNativeEvent(domEventName, isCapturePhaseListener, target) {
  var eventSystemFlags = 0;
  isCapturePhaseListener && (eventSystemFlags |= 4);
  addTrappedEventListener(target, domEventName, eventSystemFlags, isCapturePhaseListener);
}
function listenToAllSupportedEvents(rootContainerElement) {
  if (!rootContainerElement[listeningMarker]) {
    rootContainerElement[listeningMarker] = true;
    allNativeEvents.forEach(function(domEventName) {
      domEventName !== "selectionchange" && (nonDelegatedEvents.has(domEventName) || listenToNativeEvent(domEventName, false, rootContainerElement), listenToNativeEvent(domEventName, true, rootContainerElement));
    });
    var ownerDocument = rootContainerElement.nodeType === 9 ? rootContainerElement : rootContainerElement.ownerDocument;
    ownerDocument === null || ownerDocument[listeningMarker] || (ownerDocument[listeningMarker] = true, listenToNativeEvent("selectionchange", false, ownerDocument));
  }
}
function addTrappedEventListener(targetContainer, domEventName, eventSystemFlags, isCapturePhaseListener) {
  switch (getEventPriority(domEventName)) {
    case 2:
      var listenerWrapper = dispatchDiscreteEvent;
      break;
    case 8:
      listenerWrapper = dispatchContinuousEvent;
      break;
    default:
      listenerWrapper = dispatchEvent;
  }
  eventSystemFlags = listenerWrapper.bind(null, domEventName, eventSystemFlags, targetContainer);
  listenerWrapper = undefined;
  !passiveBrowserEventsSupported || domEventName !== "touchstart" && domEventName !== "touchmove" && domEventName !== "wheel" || (listenerWrapper = true);
  isCapturePhaseListener ? listenerWrapper !== undefined ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
    capture: true,
    passive: listenerWrapper
  }) : targetContainer.addEventListener(domEventName, eventSystemFlags, true) : listenerWrapper !== undefined ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
    passive: listenerWrapper
  }) : targetContainer.addEventListener(domEventName, eventSystemFlags, false);
}
function dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, targetInst$jscomp$0, targetContainer) {
  var ancestorInst = targetInst$jscomp$0;
  if ((eventSystemFlags & 1) === 0 && (eventSystemFlags & 2) === 0 && targetInst$jscomp$0 !== null)
    a:
      for (;; ) {
        if (targetInst$jscomp$0 === null)
          return;
        var nodeTag = targetInst$jscomp$0.tag;
        if (nodeTag === 3 || nodeTag === 4) {
          var container = targetInst$jscomp$0.stateNode.containerInfo;
          if (container === targetContainer)
            break;
          if (nodeTag === 4)
            for (nodeTag = targetInst$jscomp$0.return;nodeTag !== null; ) {
              var grandTag = nodeTag.tag;
              if ((grandTag === 3 || grandTag === 4) && nodeTag.stateNode.containerInfo === targetContainer)
                return;
              nodeTag = nodeTag.return;
            }
          for (;container !== null; ) {
            nodeTag = getClosestInstanceFromNode(container);
            if (nodeTag === null)
              return;
            grandTag = nodeTag.tag;
            if (grandTag === 5 || grandTag === 6 || grandTag === 26 || grandTag === 27) {
              targetInst$jscomp$0 = ancestorInst = nodeTag;
              continue a;
            }
            container = container.parentNode;
          }
        }
        targetInst$jscomp$0 = targetInst$jscomp$0.return;
      }
  batchedUpdates$1(function() {
    var targetInst = ancestorInst, nativeEventTarget = getEventTarget(nativeEvent), dispatchQueue = [];
    a: {
      var reactName = topLevelEventsToReactNames.get(domEventName);
      if (reactName !== undefined) {
        var SyntheticEventCtor = SyntheticEvent, reactEventType = domEventName;
        switch (domEventName) {
          case "keypress":
            if (getEventCharCode(nativeEvent) === 0)
              break a;
          case "keydown":
          case "keyup":
            SyntheticEventCtor = SyntheticKeyboardEvent;
            break;
          case "focusin":
            reactEventType = "focus";
            SyntheticEventCtor = SyntheticFocusEvent;
            break;
          case "focusout":
            reactEventType = "blur";
            SyntheticEventCtor = SyntheticFocusEvent;
            break;
          case "beforeblur":
          case "afterblur":
            SyntheticEventCtor = SyntheticFocusEvent;
            break;
          case "click":
            if (nativeEvent.button === 2)
              break a;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            SyntheticEventCtor = SyntheticMouseEvent;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            SyntheticEventCtor = SyntheticDragEvent;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            SyntheticEventCtor = SyntheticTouchEvent;
            break;
          case ANIMATION_END:
          case ANIMATION_ITERATION:
          case ANIMATION_START:
            SyntheticEventCtor = SyntheticAnimationEvent;
            break;
          case TRANSITION_END:
            SyntheticEventCtor = SyntheticTransitionEvent;
            break;
          case "scroll":
          case "scrollend":
            SyntheticEventCtor = SyntheticUIEvent;
            break;
          case "wheel":
            SyntheticEventCtor = SyntheticWheelEvent;
            break;
          case "copy":
          case "cut":
          case "paste":
            SyntheticEventCtor = SyntheticClipboardEvent;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            SyntheticEventCtor = SyntheticPointerEvent;
            break;
          case "toggle":
          case "beforetoggle":
            SyntheticEventCtor = SyntheticToggleEvent;
        }
        var inCapturePhase = (eventSystemFlags & 4) !== 0, accumulateTargetOnly = !inCapturePhase && (domEventName === "scroll" || domEventName === "scrollend"), reactEventName = inCapturePhase ? reactName !== null ? reactName + "Capture" : null : reactName;
        inCapturePhase = [];
        for (var instance = targetInst, lastHostComponent;instance !== null; ) {
          var _instance = instance;
          lastHostComponent = _instance.stateNode;
          _instance = _instance.tag;
          _instance !== 5 && _instance !== 26 && _instance !== 27 || lastHostComponent === null || reactEventName === null || (_instance = getListener(instance, reactEventName), _instance != null && inCapturePhase.push(createDispatchListener(instance, _instance, lastHostComponent)));
          if (accumulateTargetOnly)
            break;
          instance = instance.return;
        }
        0 < inCapturePhase.length && (reactName = new SyntheticEventCtor(reactName, reactEventType, null, nativeEvent, nativeEventTarget), dispatchQueue.push({ event: reactName, listeners: inCapturePhase }));
      }
    }
    if ((eventSystemFlags & 7) === 0) {
      a: {
        reactName = domEventName === "mouseover" || domEventName === "pointerover";
        SyntheticEventCtor = domEventName === "mouseout" || domEventName === "pointerout";
        if (reactName && nativeEvent !== currentReplayingEvent && (reactEventType = nativeEvent.relatedTarget || nativeEvent.fromElement) && (getClosestInstanceFromNode(reactEventType) || reactEventType[internalContainerInstanceKey]))
          break a;
        if (SyntheticEventCtor || reactName) {
          reactName = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget : (reactName = nativeEventTarget.ownerDocument) ? reactName.defaultView || reactName.parentWindow : window;
          if (SyntheticEventCtor) {
            if (reactEventType = nativeEvent.relatedTarget || nativeEvent.toElement, SyntheticEventCtor = targetInst, reactEventType = reactEventType ? getClosestInstanceFromNode(reactEventType) : null, reactEventType !== null && (accumulateTargetOnly = getNearestMountedFiber(reactEventType), inCapturePhase = reactEventType.tag, reactEventType !== accumulateTargetOnly || inCapturePhase !== 5 && inCapturePhase !== 27 && inCapturePhase !== 6))
              reactEventType = null;
          } else
            SyntheticEventCtor = null, reactEventType = targetInst;
          if (SyntheticEventCtor !== reactEventType) {
            inCapturePhase = SyntheticMouseEvent;
            _instance = "onMouseLeave";
            reactEventName = "onMouseEnter";
            instance = "mouse";
            if (domEventName === "pointerout" || domEventName === "pointerover")
              inCapturePhase = SyntheticPointerEvent, _instance = "onPointerLeave", reactEventName = "onPointerEnter", instance = "pointer";
            accumulateTargetOnly = SyntheticEventCtor == null ? reactName : getNodeFromInstance(SyntheticEventCtor);
            lastHostComponent = reactEventType == null ? reactName : getNodeFromInstance(reactEventType);
            reactName = new inCapturePhase(_instance, instance + "leave", SyntheticEventCtor, nativeEvent, nativeEventTarget);
            reactName.target = accumulateTargetOnly;
            reactName.relatedTarget = lastHostComponent;
            _instance = null;
            getClosestInstanceFromNode(nativeEventTarget) === targetInst && (inCapturePhase = new inCapturePhase(reactEventName, instance + "enter", reactEventType, nativeEvent, nativeEventTarget), inCapturePhase.target = lastHostComponent, inCapturePhase.relatedTarget = accumulateTargetOnly, _instance = inCapturePhase);
            accumulateTargetOnly = _instance;
            if (SyntheticEventCtor && reactEventType)
              b: {
                inCapturePhase = getParent;
                reactEventName = SyntheticEventCtor;
                instance = reactEventType;
                lastHostComponent = 0;
                for (_instance = reactEventName;_instance; _instance = inCapturePhase(_instance))
                  lastHostComponent++;
                _instance = 0;
                for (var tempB = instance;tempB; tempB = inCapturePhase(tempB))
                  _instance++;
                for (;0 < lastHostComponent - _instance; )
                  reactEventName = inCapturePhase(reactEventName), lastHostComponent--;
                for (;0 < _instance - lastHostComponent; )
                  instance = inCapturePhase(instance), _instance--;
                for (;lastHostComponent--; ) {
                  if (reactEventName === instance || instance !== null && reactEventName === instance.alternate) {
                    inCapturePhase = reactEventName;
                    break b;
                  }
                  reactEventName = inCapturePhase(reactEventName);
                  instance = inCapturePhase(instance);
                }
                inCapturePhase = null;
              }
            else
              inCapturePhase = null;
            SyntheticEventCtor !== null && accumulateEnterLeaveListenersForEvent(dispatchQueue, reactName, SyntheticEventCtor, inCapturePhase, false);
            reactEventType !== null && accumulateTargetOnly !== null && accumulateEnterLeaveListenersForEvent(dispatchQueue, accumulateTargetOnly, reactEventType, inCapturePhase, true);
          }
        }
      }
      a: {
        reactName = targetInst ? getNodeFromInstance(targetInst) : window;
        SyntheticEventCtor = reactName.nodeName && reactName.nodeName.toLowerCase();
        if (SyntheticEventCtor === "select" || SyntheticEventCtor === "input" && reactName.type === "file")
          var getTargetInstFunc = getTargetInstForChangeEvent;
        else if (isTextInputElement(reactName))
          if (isInputEventSupported)
            getTargetInstFunc = getTargetInstForInputOrChangeEvent;
          else {
            getTargetInstFunc = getTargetInstForInputEventPolyfill;
            var handleEventFunc = handleEventsForInputEventPolyfill;
          }
        else
          SyntheticEventCtor = reactName.nodeName, !SyntheticEventCtor || SyntheticEventCtor.toLowerCase() !== "input" || reactName.type !== "checkbox" && reactName.type !== "radio" ? targetInst && isCustomElement(targetInst.elementType) && (getTargetInstFunc = getTargetInstForChangeEvent) : getTargetInstFunc = getTargetInstForClickEvent;
        if (getTargetInstFunc && (getTargetInstFunc = getTargetInstFunc(domEventName, targetInst))) {
          createAndAccumulateChangeEvent(dispatchQueue, getTargetInstFunc, nativeEvent, nativeEventTarget);
          break a;
        }
        handleEventFunc && handleEventFunc(domEventName, reactName, targetInst);
        domEventName === "focusout" && targetInst && reactName.type === "number" && targetInst.memoizedProps.value != null && setDefaultValue(reactName, "number", reactName.value);
      }
      handleEventFunc = targetInst ? getNodeFromInstance(targetInst) : window;
      switch (domEventName) {
        case "focusin":
          if (isTextInputElement(handleEventFunc) || handleEventFunc.contentEditable === "true")
            activeElement = handleEventFunc, activeElementInst = targetInst, lastSelection = null;
          break;
        case "focusout":
          lastSelection = activeElementInst = activeElement = null;
          break;
        case "mousedown":
          mouseDown = true;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          mouseDown = false;
          constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
          break;
        case "selectionchange":
          if (skipSelectionChangeEvent)
            break;
        case "keydown":
        case "keyup":
          constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
      }
      var fallbackData;
      if (canUseCompositionEvent)
        b: {
          switch (domEventName) {
            case "compositionstart":
              var eventType = "onCompositionStart";
              break b;
            case "compositionend":
              eventType = "onCompositionEnd";
              break b;
            case "compositionupdate":
              eventType = "onCompositionUpdate";
              break b;
          }
          eventType = undefined;
        }
      else
        isComposing ? isFallbackCompositionEnd(domEventName, nativeEvent) && (eventType = "onCompositionEnd") : domEventName === "keydown" && nativeEvent.keyCode === 229 && (eventType = "onCompositionStart");
      eventType && (useFallbackCompositionData && nativeEvent.locale !== "ko" && (isComposing || eventType !== "onCompositionStart" ? eventType === "onCompositionEnd" && isComposing && (fallbackData = getData()) : (root = nativeEventTarget, startText = ("value" in root) ? root.value : root.textContent, isComposing = true)), handleEventFunc = accumulateTwoPhaseListeners(targetInst, eventType), 0 < handleEventFunc.length && (eventType = new SyntheticCompositionEvent(eventType, domEventName, null, nativeEvent, nativeEventTarget), dispatchQueue.push({ event: eventType, listeners: handleEventFunc }), fallbackData ? eventType.data = fallbackData : (fallbackData = getDataFromCustomEvent(nativeEvent), fallbackData !== null && (eventType.data = fallbackData))));
      if (fallbackData = canUseTextInputEvent ? getNativeBeforeInputChars(domEventName, nativeEvent) : getFallbackBeforeInputChars(domEventName, nativeEvent))
        eventType = accumulateTwoPhaseListeners(targetInst, "onBeforeInput"), 0 < eventType.length && (handleEventFunc = new SyntheticCompositionEvent("onBeforeInput", "beforeinput", null, nativeEvent, nativeEventTarget), dispatchQueue.push({
          event: handleEventFunc,
          listeners: eventType
        }), handleEventFunc.data = fallbackData);
      extractEvents$1(dispatchQueue, domEventName, targetInst, nativeEvent, nativeEventTarget);
    }
    processDispatchQueue(dispatchQueue, eventSystemFlags);
  });
}
function createDispatchListener(instance, listener, currentTarget) {
  return {
    instance,
    listener,
    currentTarget
  };
}
function accumulateTwoPhaseListeners(targetFiber, reactName) {
  for (var captureName = reactName + "Capture", listeners = [];targetFiber !== null; ) {
    var _instance2 = targetFiber, stateNode = _instance2.stateNode;
    _instance2 = _instance2.tag;
    _instance2 !== 5 && _instance2 !== 26 && _instance2 !== 27 || stateNode === null || (_instance2 = getListener(targetFiber, captureName), _instance2 != null && listeners.unshift(createDispatchListener(targetFiber, _instance2, stateNode)), _instance2 = getListener(targetFiber, reactName), _instance2 != null && listeners.push(createDispatchListener(targetFiber, _instance2, stateNode)));
    if (targetFiber.tag === 3)
      return listeners;
    targetFiber = targetFiber.return;
  }
  return [];
}
function getParent(inst) {
  if (inst === null)
    return null;
  do
    inst = inst.return;
  while (inst && inst.tag !== 5 && inst.tag !== 27);
  return inst ? inst : null;
}
function accumulateEnterLeaveListenersForEvent(dispatchQueue, event, target, common, inCapturePhase) {
  for (var registrationName = event._reactName, listeners = [];target !== null && target !== common; ) {
    var _instance3 = target, alternate = _instance3.alternate, stateNode = _instance3.stateNode;
    _instance3 = _instance3.tag;
    if (alternate !== null && alternate === common)
      break;
    _instance3 !== 5 && _instance3 !== 26 && _instance3 !== 27 || stateNode === null || (alternate = stateNode, inCapturePhase ? (stateNode = getListener(target, registrationName), stateNode != null && listeners.unshift(createDispatchListener(target, stateNode, alternate))) : inCapturePhase || (stateNode = getListener(target, registrationName), stateNode != null && listeners.push(createDispatchListener(target, stateNode, alternate))));
    target = target.return;
  }
  listeners.length !== 0 && dispatchQueue.push({ event, listeners });
}
function normalizeMarkupForTextOrAttribute(markup) {
  return (typeof markup === "string" ? markup : "" + markup).replace(NORMALIZE_NEWLINES_REGEX, `
`).replace(NORMALIZE_NULL_AND_REPLACEMENT_REGEX, "");
}
function checkForUnmatchedText(serverText, clientText) {
  clientText = normalizeMarkupForTextOrAttribute(clientText);
  return normalizeMarkupForTextOrAttribute(serverText) === clientText ? true : false;
}
function setProp(domElement, tag, key, value, props, prevValue) {
  switch (key) {
    case "children":
      typeof value === "string" ? tag === "body" || tag === "textarea" && value === "" || setTextContent(domElement, value) : (typeof value === "number" || typeof value === "bigint") && tag !== "body" && setTextContent(domElement, "" + value);
      break;
    case "className":
      setValueForKnownAttribute(domElement, "class", value);
      break;
    case "tabIndex":
      setValueForKnownAttribute(domElement, "tabindex", value);
      break;
    case "dir":
    case "role":
    case "viewBox":
    case "width":
    case "height":
      setValueForKnownAttribute(domElement, key, value);
      break;
    case "style":
      setValueForStyles(domElement, value, prevValue);
      break;
    case "data":
      if (tag !== "object") {
        setValueForKnownAttribute(domElement, "data", value);
        break;
      }
    case "src":
    case "href":
      if (value === "" && (tag !== "a" || key !== "href")) {
        domElement.removeAttribute(key);
        break;
      }
      if (value == null || typeof value === "function" || typeof value === "symbol" || typeof value === "boolean") {
        domElement.removeAttribute(key);
        break;
      }
      value = sanitizeURL("" + value);
      domElement.setAttribute(key, value);
      break;
    case "action":
    case "formAction":
      if (typeof value === "function") {
        domElement.setAttribute(key, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
        break;
      } else
        typeof prevValue === "function" && (key === "formAction" ? (tag !== "input" && setProp(domElement, tag, "name", props.name, props, null), setProp(domElement, tag, "formEncType", props.formEncType, props, null), setProp(domElement, tag, "formMethod", props.formMethod, props, null), setProp(domElement, tag, "formTarget", props.formTarget, props, null)) : (setProp(domElement, tag, "encType", props.encType, props, null), setProp(domElement, tag, "method", props.method, props, null), setProp(domElement, tag, "target", props.target, props, null)));
      if (value == null || typeof value === "symbol" || typeof value === "boolean") {
        domElement.removeAttribute(key);
        break;
      }
      value = sanitizeURL("" + value);
      domElement.setAttribute(key, value);
      break;
    case "onClick":
      value != null && (domElement.onclick = noop$1);
      break;
    case "onScroll":
      value != null && listenToNonDelegatedEvent("scroll", domElement);
      break;
    case "onScrollEnd":
      value != null && listenToNonDelegatedEvent("scrollend", domElement);
      break;
    case "dangerouslySetInnerHTML":
      if (value != null) {
        if (typeof value !== "object" || !("__html" in value))
          throw Error(formatProdErrorMessage2(61));
        key = value.__html;
        if (key != null) {
          if (props.children != null)
            throw Error(formatProdErrorMessage2(60));
          domElement.innerHTML = key;
        }
      }
      break;
    case "multiple":
      domElement.multiple = value && typeof value !== "function" && typeof value !== "symbol";
      break;
    case "muted":
      domElement.muted = value && typeof value !== "function" && typeof value !== "symbol";
      break;
    case "suppressContentEditableWarning":
    case "suppressHydrationWarning":
    case "defaultValue":
    case "defaultChecked":
    case "innerHTML":
    case "ref":
      break;
    case "autoFocus":
      break;
    case "xlinkHref":
      if (value == null || typeof value === "function" || typeof value === "boolean" || typeof value === "symbol") {
        domElement.removeAttribute("xlink:href");
        break;
      }
      key = sanitizeURL("" + value);
      domElement.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", key);
      break;
    case "contentEditable":
    case "spellCheck":
    case "draggable":
    case "value":
    case "autoReverse":
    case "externalResourcesRequired":
    case "focusable":
    case "preserveAlpha":
      value != null && typeof value !== "function" && typeof value !== "symbol" ? domElement.setAttribute(key, "" + value) : domElement.removeAttribute(key);
      break;
    case "inert":
    case "allowFullScreen":
    case "async":
    case "autoPlay":
    case "controls":
    case "default":
    case "defer":
    case "disabled":
    case "disablePictureInPicture":
    case "disableRemotePlayback":
    case "formNoValidate":
    case "hidden":
    case "loop":
    case "noModule":
    case "noValidate":
    case "open":
    case "playsInline":
    case "readOnly":
    case "required":
    case "reversed":
    case "scoped":
    case "seamless":
    case "itemScope":
      value && typeof value !== "function" && typeof value !== "symbol" ? domElement.setAttribute(key, "") : domElement.removeAttribute(key);
      break;
    case "capture":
    case "download":
      value === true ? domElement.setAttribute(key, "") : value !== false && value != null && typeof value !== "function" && typeof value !== "symbol" ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
      break;
    case "cols":
    case "rows":
    case "size":
    case "span":
      value != null && typeof value !== "function" && typeof value !== "symbol" && !isNaN(value) && 1 <= value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
      break;
    case "rowSpan":
    case "start":
      value == null || typeof value === "function" || typeof value === "symbol" || isNaN(value) ? domElement.removeAttribute(key) : domElement.setAttribute(key, value);
      break;
    case "popover":
      listenToNonDelegatedEvent("beforetoggle", domElement);
      listenToNonDelegatedEvent("toggle", domElement);
      setValueForAttribute(domElement, "popover", value);
      break;
    case "xlinkActuate":
      setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:actuate", value);
      break;
    case "xlinkArcrole":
      setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:arcrole", value);
      break;
    case "xlinkRole":
      setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:role", value);
      break;
    case "xlinkShow":
      setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:show", value);
      break;
    case "xlinkTitle":
      setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:title", value);
      break;
    case "xlinkType":
      setValueForNamespacedAttribute(domElement, "http://www.w3.org/1999/xlink", "xlink:type", value);
      break;
    case "xmlBase":
      setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:base", value);
      break;
    case "xmlLang":
      setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:lang", value);
      break;
    case "xmlSpace":
      setValueForNamespacedAttribute(domElement, "http://www.w3.org/XML/1998/namespace", "xml:space", value);
      break;
    case "is":
      setValueForAttribute(domElement, "is", value);
      break;
    case "innerText":
    case "textContent":
      break;
    default:
      if (!(2 < key.length) || key[0] !== "o" && key[0] !== "O" || key[1] !== "n" && key[1] !== "N")
        key = aliases.get(key) || key, setValueForAttribute(domElement, key, value);
  }
}
function setPropOnCustomElement(domElement, tag, key, value, props, prevValue) {
  switch (key) {
    case "style":
      setValueForStyles(domElement, value, prevValue);
      break;
    case "dangerouslySetInnerHTML":
      if (value != null) {
        if (typeof value !== "object" || !("__html" in value))
          throw Error(formatProdErrorMessage2(61));
        key = value.__html;
        if (key != null) {
          if (props.children != null)
            throw Error(formatProdErrorMessage2(60));
          domElement.innerHTML = key;
        }
      }
      break;
    case "children":
      typeof value === "string" ? setTextContent(domElement, value) : (typeof value === "number" || typeof value === "bigint") && setTextContent(domElement, "" + value);
      break;
    case "onScroll":
      value != null && listenToNonDelegatedEvent("scroll", domElement);
      break;
    case "onScrollEnd":
      value != null && listenToNonDelegatedEvent("scrollend", domElement);
      break;
    case "onClick":
      value != null && (domElement.onclick = noop$1);
      break;
    case "suppressContentEditableWarning":
    case "suppressHydrationWarning":
    case "innerHTML":
    case "ref":
      break;
    case "innerText":
    case "textContent":
      break;
    default:
      if (!registrationNameDependencies.hasOwnProperty(key))
        a: {
          if (key[0] === "o" && key[1] === "n" && (props = key.endsWith("Capture"), tag = key.slice(2, props ? key.length - 7 : undefined), prevValue = domElement[internalPropsKey] || null, prevValue = prevValue != null ? prevValue[key] : null, typeof prevValue === "function" && domElement.removeEventListener(tag, prevValue, props), typeof value === "function")) {
            typeof prevValue !== "function" && prevValue !== null && (key in domElement ? domElement[key] = null : domElement.hasAttribute(key) && domElement.removeAttribute(key));
            domElement.addEventListener(tag, value, props);
            break a;
          }
          key in domElement ? domElement[key] = value : value === true ? domElement.setAttribute(key, "") : setValueForAttribute(domElement, key, value);
        }
  }
}
function setInitialProperties(domElement, tag, props) {
  switch (tag) {
    case "div":
    case "span":
    case "svg":
    case "path":
    case "a":
    case "g":
    case "p":
    case "li":
      break;
    case "img":
      listenToNonDelegatedEvent("error", domElement);
      listenToNonDelegatedEvent("load", domElement);
      var hasSrc = false, hasSrcSet = false, propKey;
      for (propKey in props)
        if (props.hasOwnProperty(propKey)) {
          var propValue = props[propKey];
          if (propValue != null)
            switch (propKey) {
              case "src":
                hasSrc = true;
                break;
              case "srcSet":
                hasSrcSet = true;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(formatProdErrorMessage2(137, tag));
              default:
                setProp(domElement, tag, propKey, propValue, props, null);
            }
        }
      hasSrcSet && setProp(domElement, tag, "srcSet", props.srcSet, props, null);
      hasSrc && setProp(domElement, tag, "src", props.src, props, null);
      return;
    case "input":
      listenToNonDelegatedEvent("invalid", domElement);
      var defaultValue = propKey = propValue = hasSrcSet = null, checked = null, defaultChecked = null;
      for (hasSrc in props)
        if (props.hasOwnProperty(hasSrc)) {
          var propValue$184 = props[hasSrc];
          if (propValue$184 != null)
            switch (hasSrc) {
              case "name":
                hasSrcSet = propValue$184;
                break;
              case "type":
                propValue = propValue$184;
                break;
              case "checked":
                checked = propValue$184;
                break;
              case "defaultChecked":
                defaultChecked = propValue$184;
                break;
              case "value":
                propKey = propValue$184;
                break;
              case "defaultValue":
                defaultValue = propValue$184;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (propValue$184 != null)
                  throw Error(formatProdErrorMessage2(137, tag));
                break;
              default:
                setProp(domElement, tag, hasSrc, propValue$184, props, null);
            }
        }
      initInput(domElement, propKey, defaultValue, checked, defaultChecked, propValue, hasSrcSet, false);
      return;
    case "select":
      listenToNonDelegatedEvent("invalid", domElement);
      hasSrc = propValue = propKey = null;
      for (hasSrcSet in props)
        if (props.hasOwnProperty(hasSrcSet) && (defaultValue = props[hasSrcSet], defaultValue != null))
          switch (hasSrcSet) {
            case "value":
              propKey = defaultValue;
              break;
            case "defaultValue":
              propValue = defaultValue;
              break;
            case "multiple":
              hasSrc = defaultValue;
            default:
              setProp(domElement, tag, hasSrcSet, defaultValue, props, null);
          }
      tag = propKey;
      props = propValue;
      domElement.multiple = !!hasSrc;
      tag != null ? updateOptions(domElement, !!hasSrc, tag, false) : props != null && updateOptions(domElement, !!hasSrc, props, true);
      return;
    case "textarea":
      listenToNonDelegatedEvent("invalid", domElement);
      propKey = hasSrcSet = hasSrc = null;
      for (propValue in props)
        if (props.hasOwnProperty(propValue) && (defaultValue = props[propValue], defaultValue != null))
          switch (propValue) {
            case "value":
              hasSrc = defaultValue;
              break;
            case "defaultValue":
              hasSrcSet = defaultValue;
              break;
            case "children":
              propKey = defaultValue;
              break;
            case "dangerouslySetInnerHTML":
              if (defaultValue != null)
                throw Error(formatProdErrorMessage2(91));
              break;
            default:
              setProp(domElement, tag, propValue, defaultValue, props, null);
          }
      initTextarea(domElement, hasSrc, hasSrcSet, propKey);
      return;
    case "option":
      for (checked in props)
        if (props.hasOwnProperty(checked) && (hasSrc = props[checked], hasSrc != null))
          switch (checked) {
            case "selected":
              domElement.selected = hasSrc && typeof hasSrc !== "function" && typeof hasSrc !== "symbol";
              break;
            default:
              setProp(domElement, tag, checked, hasSrc, props, null);
          }
      return;
    case "dialog":
      listenToNonDelegatedEvent("beforetoggle", domElement);
      listenToNonDelegatedEvent("toggle", domElement);
      listenToNonDelegatedEvent("cancel", domElement);
      listenToNonDelegatedEvent("close", domElement);
      break;
    case "iframe":
    case "object":
      listenToNonDelegatedEvent("load", domElement);
      break;
    case "video":
    case "audio":
      for (hasSrc = 0;hasSrc < mediaEventTypes.length; hasSrc++)
        listenToNonDelegatedEvent(mediaEventTypes[hasSrc], domElement);
      break;
    case "image":
      listenToNonDelegatedEvent("error", domElement);
      listenToNonDelegatedEvent("load", domElement);
      break;
    case "details":
      listenToNonDelegatedEvent("toggle", domElement);
      break;
    case "embed":
    case "source":
    case "link":
      listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
    case "area":
    case "base":
    case "br":
    case "col":
    case "hr":
    case "keygen":
    case "meta":
    case "param":
    case "track":
    case "wbr":
    case "menuitem":
      for (defaultChecked in props)
        if (props.hasOwnProperty(defaultChecked) && (hasSrc = props[defaultChecked], hasSrc != null))
          switch (defaultChecked) {
            case "children":
            case "dangerouslySetInnerHTML":
              throw Error(formatProdErrorMessage2(137, tag));
            default:
              setProp(domElement, tag, defaultChecked, hasSrc, props, null);
          }
      return;
    default:
      if (isCustomElement(tag)) {
        for (propValue$184 in props)
          props.hasOwnProperty(propValue$184) && (hasSrc = props[propValue$184], hasSrc !== undefined && setPropOnCustomElement(domElement, tag, propValue$184, hasSrc, props, undefined));
        return;
      }
  }
  for (defaultValue in props)
    props.hasOwnProperty(defaultValue) && (hasSrc = props[defaultValue], hasSrc != null && setProp(domElement, tag, defaultValue, hasSrc, props, null));
}
function updateProperties(domElement, tag, lastProps, nextProps) {
  switch (tag) {
    case "div":
    case "span":
    case "svg":
    case "path":
    case "a":
    case "g":
    case "p":
    case "li":
      break;
    case "input":
      var name = null, type = null, value = null, defaultValue = null, lastDefaultValue = null, checked = null, defaultChecked = null;
      for (propKey in lastProps) {
        var lastProp = lastProps[propKey];
        if (lastProps.hasOwnProperty(propKey) && lastProp != null)
          switch (propKey) {
            case "checked":
              break;
            case "value":
              break;
            case "defaultValue":
              lastDefaultValue = lastProp;
            default:
              nextProps.hasOwnProperty(propKey) || setProp(domElement, tag, propKey, null, nextProps, lastProp);
          }
      }
      for (var propKey$201 in nextProps) {
        var propKey = nextProps[propKey$201];
        lastProp = lastProps[propKey$201];
        if (nextProps.hasOwnProperty(propKey$201) && (propKey != null || lastProp != null))
          switch (propKey$201) {
            case "type":
              type = propKey;
              break;
            case "name":
              name = propKey;
              break;
            case "checked":
              checked = propKey;
              break;
            case "defaultChecked":
              defaultChecked = propKey;
              break;
            case "value":
              value = propKey;
              break;
            case "defaultValue":
              defaultValue = propKey;
              break;
            case "children":
            case "dangerouslySetInnerHTML":
              if (propKey != null)
                throw Error(formatProdErrorMessage2(137, tag));
              break;
            default:
              propKey !== lastProp && setProp(domElement, tag, propKey$201, propKey, nextProps, lastProp);
          }
      }
      updateInput(domElement, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name);
      return;
    case "select":
      propKey = value = defaultValue = propKey$201 = null;
      for (type in lastProps)
        if (lastDefaultValue = lastProps[type], lastProps.hasOwnProperty(type) && lastDefaultValue != null)
          switch (type) {
            case "value":
              break;
            case "multiple":
              propKey = lastDefaultValue;
            default:
              nextProps.hasOwnProperty(type) || setProp(domElement, tag, type, null, nextProps, lastDefaultValue);
          }
      for (name in nextProps)
        if (type = nextProps[name], lastDefaultValue = lastProps[name], nextProps.hasOwnProperty(name) && (type != null || lastDefaultValue != null))
          switch (name) {
            case "value":
              propKey$201 = type;
              break;
            case "defaultValue":
              defaultValue = type;
              break;
            case "multiple":
              value = type;
            default:
              type !== lastDefaultValue && setProp(domElement, tag, name, type, nextProps, lastDefaultValue);
          }
      tag = defaultValue;
      lastProps = value;
      nextProps = propKey;
      propKey$201 != null ? updateOptions(domElement, !!lastProps, propKey$201, false) : !!nextProps !== !!lastProps && (tag != null ? updateOptions(domElement, !!lastProps, tag, true) : updateOptions(domElement, !!lastProps, lastProps ? [] : "", false));
      return;
    case "textarea":
      propKey = propKey$201 = null;
      for (defaultValue in lastProps)
        if (name = lastProps[defaultValue], lastProps.hasOwnProperty(defaultValue) && name != null && !nextProps.hasOwnProperty(defaultValue))
          switch (defaultValue) {
            case "value":
              break;
            case "children":
              break;
            default:
              setProp(domElement, tag, defaultValue, null, nextProps, name);
          }
      for (value in nextProps)
        if (name = nextProps[value], type = lastProps[value], nextProps.hasOwnProperty(value) && (name != null || type != null))
          switch (value) {
            case "value":
              propKey$201 = name;
              break;
            case "defaultValue":
              propKey = name;
              break;
            case "children":
              break;
            case "dangerouslySetInnerHTML":
              if (name != null)
                throw Error(formatProdErrorMessage2(91));
              break;
            default:
              name !== type && setProp(domElement, tag, value, name, nextProps, type);
          }
      updateTextarea(domElement, propKey$201, propKey);
      return;
    case "option":
      for (var propKey$217 in lastProps)
        if (propKey$201 = lastProps[propKey$217], lastProps.hasOwnProperty(propKey$217) && propKey$201 != null && !nextProps.hasOwnProperty(propKey$217))
          switch (propKey$217) {
            case "selected":
              domElement.selected = false;
              break;
            default:
              setProp(domElement, tag, propKey$217, null, nextProps, propKey$201);
          }
      for (lastDefaultValue in nextProps)
        if (propKey$201 = nextProps[lastDefaultValue], propKey = lastProps[lastDefaultValue], nextProps.hasOwnProperty(lastDefaultValue) && propKey$201 !== propKey && (propKey$201 != null || propKey != null))
          switch (lastDefaultValue) {
            case "selected":
              domElement.selected = propKey$201 && typeof propKey$201 !== "function" && typeof propKey$201 !== "symbol";
              break;
            default:
              setProp(domElement, tag, lastDefaultValue, propKey$201, nextProps, propKey);
          }
      return;
    case "img":
    case "link":
    case "area":
    case "base":
    case "br":
    case "col":
    case "embed":
    case "hr":
    case "keygen":
    case "meta":
    case "param":
    case "source":
    case "track":
    case "wbr":
    case "menuitem":
      for (var propKey$222 in lastProps)
        propKey$201 = lastProps[propKey$222], lastProps.hasOwnProperty(propKey$222) && propKey$201 != null && !nextProps.hasOwnProperty(propKey$222) && setProp(domElement, tag, propKey$222, null, nextProps, propKey$201);
      for (checked in nextProps)
        if (propKey$201 = nextProps[checked], propKey = lastProps[checked], nextProps.hasOwnProperty(checked) && propKey$201 !== propKey && (propKey$201 != null || propKey != null))
          switch (checked) {
            case "children":
            case "dangerouslySetInnerHTML":
              if (propKey$201 != null)
                throw Error(formatProdErrorMessage2(137, tag));
              break;
            default:
              setProp(domElement, tag, checked, propKey$201, nextProps, propKey);
          }
      return;
    default:
      if (isCustomElement(tag)) {
        for (var propKey$227 in lastProps)
          propKey$201 = lastProps[propKey$227], lastProps.hasOwnProperty(propKey$227) && propKey$201 !== undefined && !nextProps.hasOwnProperty(propKey$227) && setPropOnCustomElement(domElement, tag, propKey$227, undefined, nextProps, propKey$201);
        for (defaultChecked in nextProps)
          propKey$201 = nextProps[defaultChecked], propKey = lastProps[defaultChecked], !nextProps.hasOwnProperty(defaultChecked) || propKey$201 === propKey || propKey$201 === undefined && propKey === undefined || setPropOnCustomElement(domElement, tag, defaultChecked, propKey$201, nextProps, propKey);
        return;
      }
  }
  for (var propKey$232 in lastProps)
    propKey$201 = lastProps[propKey$232], lastProps.hasOwnProperty(propKey$232) && propKey$201 != null && !nextProps.hasOwnProperty(propKey$232) && setProp(domElement, tag, propKey$232, null, nextProps, propKey$201);
  for (lastProp in nextProps)
    propKey$201 = nextProps[lastProp], propKey = lastProps[lastProp], !nextProps.hasOwnProperty(lastProp) || propKey$201 === propKey || propKey$201 == null && propKey == null || setProp(domElement, tag, lastProp, propKey$201, nextProps, propKey);
}
function isLikelyStaticResource(initiatorType) {
  switch (initiatorType) {
    case "css":
    case "script":
    case "font":
    case "img":
    case "image":
    case "input":
    case "link":
      return true;
    default:
      return false;
  }
}
function estimateBandwidth() {
  if (typeof performance.getEntriesByType === "function") {
    for (var count = 0, bits = 0, resourceEntries = performance.getEntriesByType("resource"), i = 0;i < resourceEntries.length; i++) {
      var entry = resourceEntries[i], { transferSize, initiatorType, duration } = entry;
      if (transferSize && duration && isLikelyStaticResource(initiatorType)) {
        initiatorType = 0;
        duration = entry.responseEnd;
        for (i += 1;i < resourceEntries.length; i++) {
          var overlapEntry = resourceEntries[i], overlapStartTime = overlapEntry.startTime;
          if (overlapStartTime > duration)
            break;
          var overlapTransferSize = overlapEntry.transferSize, overlapInitiatorType = overlapEntry.initiatorType;
          overlapTransferSize && isLikelyStaticResource(overlapInitiatorType) && (overlapEntry = overlapEntry.responseEnd, initiatorType += overlapTransferSize * (overlapEntry < duration ? 1 : (duration - overlapStartTime) / (overlapEntry - overlapStartTime)));
        }
        --i;
        bits += 8 * (transferSize + initiatorType) / (entry.duration / 1000);
        count++;
        if (10 < count)
          break;
      }
    }
    if (0 < count)
      return bits / count / 1e6;
  }
  return navigator.connection && (count = navigator.connection.downlink, typeof count === "number") ? count : 5;
}
function getOwnerDocumentFromRootContainer(rootContainerElement) {
  return rootContainerElement.nodeType === 9 ? rootContainerElement : rootContainerElement.ownerDocument;
}
function getOwnHostContext(namespaceURI) {
  switch (namespaceURI) {
    case "http://www.w3.org/2000/svg":
      return 1;
    case "http://www.w3.org/1998/Math/MathML":
      return 2;
    default:
      return 0;
  }
}
function getChildHostContextProd(parentNamespace, type) {
  if (parentNamespace === 0)
    switch (type) {
      case "svg":
        return 1;
      case "math":
        return 2;
      default:
        return 0;
    }
  return parentNamespace === 1 && type === "foreignObject" ? 0 : parentNamespace;
}
function shouldSetTextContent(type, props) {
  return type === "textarea" || type === "noscript" || typeof props.children === "string" || typeof props.children === "number" || typeof props.children === "bigint" || typeof props.dangerouslySetInnerHTML === "object" && props.dangerouslySetInnerHTML !== null && props.dangerouslySetInnerHTML.__html != null;
}
function shouldAttemptEagerTransition() {
  var event = window.event;
  if (event && event.type === "popstate") {
    if (event === currentPopstateTransitionEvent)
      return false;
    currentPopstateTransitionEvent = event;
    return true;
  }
  currentPopstateTransitionEvent = null;
  return false;
}
function handleErrorInNextTick(error) {
  setTimeout(function() {
    throw error;
  });
}
function isSingletonScope(type) {
  return type === "head";
}
function clearHydrationBoundary(parentInstance, hydrationInstance) {
  var node = hydrationInstance, depth = 0;
  do {
    var nextNode = node.nextSibling;
    parentInstance.removeChild(node);
    if (nextNode && nextNode.nodeType === 8)
      if (node = nextNode.data, node === "/$" || node === "/&") {
        if (depth === 0) {
          parentInstance.removeChild(nextNode);
          retryIfBlockedOn(hydrationInstance);
          return;
        }
        depth--;
      } else if (node === "$" || node === "$?" || node === "$~" || node === "$!" || node === "&")
        depth++;
      else if (node === "html")
        releaseSingletonInstance(parentInstance.ownerDocument.documentElement);
      else if (node === "head") {
        node = parentInstance.ownerDocument.head;
        releaseSingletonInstance(node);
        for (var node$jscomp$0 = node.firstChild;node$jscomp$0; ) {
          var nextNode$jscomp$0 = node$jscomp$0.nextSibling, nodeName = node$jscomp$0.nodeName;
          node$jscomp$0[internalHoistableMarker] || nodeName === "SCRIPT" || nodeName === "STYLE" || nodeName === "LINK" && node$jscomp$0.rel.toLowerCase() === "stylesheet" || node.removeChild(node$jscomp$0);
          node$jscomp$0 = nextNode$jscomp$0;
        }
      } else
        node === "body" && releaseSingletonInstance(parentInstance.ownerDocument.body);
    node = nextNode;
  } while (node);
  retryIfBlockedOn(hydrationInstance);
}
function hideOrUnhideDehydratedBoundary(suspenseInstance, isHidden) {
  var node = suspenseInstance;
  suspenseInstance = 0;
  do {
    var nextNode = node.nextSibling;
    node.nodeType === 1 ? isHidden ? (node._stashedDisplay = node.style.display, node.style.display = "none") : (node.style.display = node._stashedDisplay || "", node.getAttribute("style") === "" && node.removeAttribute("style")) : node.nodeType === 3 && (isHidden ? (node._stashedText = node.nodeValue, node.nodeValue = "") : node.nodeValue = node._stashedText || "");
    if (nextNode && nextNode.nodeType === 8)
      if (node = nextNode.data, node === "/$")
        if (suspenseInstance === 0)
          break;
        else
          suspenseInstance--;
      else
        node !== "$" && node !== "$?" && node !== "$~" && node !== "$!" || suspenseInstance++;
    node = nextNode;
  } while (node);
}
function clearContainerSparingly(container) {
  var nextNode = container.firstChild;
  nextNode && nextNode.nodeType === 10 && (nextNode = nextNode.nextSibling);
  for (;nextNode; ) {
    var node = nextNode;
    nextNode = nextNode.nextSibling;
    switch (node.nodeName) {
      case "HTML":
      case "HEAD":
      case "BODY":
        clearContainerSparingly(node);
        detachDeletedInstance(node);
        continue;
      case "SCRIPT":
      case "STYLE":
        continue;
      case "LINK":
        if (node.rel.toLowerCase() === "stylesheet")
          continue;
    }
    container.removeChild(node);
  }
}
function canHydrateInstance(instance, type, props, inRootOrSingleton) {
  for (;instance.nodeType === 1; ) {
    var anyProps = props;
    if (instance.nodeName.toLowerCase() !== type.toLowerCase()) {
      if (!inRootOrSingleton && (instance.nodeName !== "INPUT" || instance.type !== "hidden"))
        break;
    } else if (!inRootOrSingleton)
      if (type === "input" && instance.type === "hidden") {
        var name = anyProps.name == null ? null : "" + anyProps.name;
        if (anyProps.type === "hidden" && instance.getAttribute("name") === name)
          return instance;
      } else
        return instance;
    else if (!instance[internalHoistableMarker])
      switch (type) {
        case "meta":
          if (!instance.hasAttribute("itemprop"))
            break;
          return instance;
        case "link":
          name = instance.getAttribute("rel");
          if (name === "stylesheet" && instance.hasAttribute("data-precedence"))
            break;
          else if (name !== anyProps.rel || instance.getAttribute("href") !== (anyProps.href == null || anyProps.href === "" ? null : anyProps.href) || instance.getAttribute("crossorigin") !== (anyProps.crossOrigin == null ? null : anyProps.crossOrigin) || instance.getAttribute("title") !== (anyProps.title == null ? null : anyProps.title))
            break;
          return instance;
        case "style":
          if (instance.hasAttribute("data-precedence"))
            break;
          return instance;
        case "script":
          name = instance.getAttribute("src");
          if ((name !== (anyProps.src == null ? null : anyProps.src) || instance.getAttribute("type") !== (anyProps.type == null ? null : anyProps.type) || instance.getAttribute("crossorigin") !== (anyProps.crossOrigin == null ? null : anyProps.crossOrigin)) && name && instance.hasAttribute("async") && !instance.hasAttribute("itemprop"))
            break;
          return instance;
        default:
          return instance;
      }
    instance = getNextHydratable(instance.nextSibling);
    if (instance === null)
      break;
  }
  return null;
}
function canHydrateTextInstance(instance, text, inRootOrSingleton) {
  if (text === "")
    return null;
  for (;instance.nodeType !== 3; ) {
    if ((instance.nodeType !== 1 || instance.nodeName !== "INPUT" || instance.type !== "hidden") && !inRootOrSingleton)
      return null;
    instance = getNextHydratable(instance.nextSibling);
    if (instance === null)
      return null;
  }
  return instance;
}
function canHydrateHydrationBoundary(instance, inRootOrSingleton) {
  for (;instance.nodeType !== 8; ) {
    if ((instance.nodeType !== 1 || instance.nodeName !== "INPUT" || instance.type !== "hidden") && !inRootOrSingleton)
      return null;
    instance = getNextHydratable(instance.nextSibling);
    if (instance === null)
      return null;
  }
  return instance;
}
function isSuspenseInstancePending(instance) {
  return instance.data === "$?" || instance.data === "$~";
}
function isSuspenseInstanceFallback(instance) {
  return instance.data === "$!" || instance.data === "$?" && instance.ownerDocument.readyState !== "loading";
}
function registerSuspenseInstanceRetry(instance, callback) {
  var ownerDocument = instance.ownerDocument;
  if (instance.data === "$~")
    instance._reactRetry = callback;
  else if (instance.data !== "$?" || ownerDocument.readyState !== "loading")
    callback();
  else {
    var listener = function() {
      callback();
      ownerDocument.removeEventListener("DOMContentLoaded", listener);
    };
    ownerDocument.addEventListener("DOMContentLoaded", listener);
    instance._reactRetry = listener;
  }
}
function getNextHydratable(node) {
  for (;node != null; node = node.nextSibling) {
    var nodeType = node.nodeType;
    if (nodeType === 1 || nodeType === 3)
      break;
    if (nodeType === 8) {
      nodeType = node.data;
      if (nodeType === "$" || nodeType === "$!" || nodeType === "$?" || nodeType === "$~" || nodeType === "&" || nodeType === "F!" || nodeType === "F")
        break;
      if (nodeType === "/$" || nodeType === "/&")
        return null;
    }
  }
  return node;
}
function getNextHydratableInstanceAfterHydrationBoundary(hydrationInstance) {
  hydrationInstance = hydrationInstance.nextSibling;
  for (var depth = 0;hydrationInstance; ) {
    if (hydrationInstance.nodeType === 8) {
      var data = hydrationInstance.data;
      if (data === "/$" || data === "/&") {
        if (depth === 0)
          return getNextHydratable(hydrationInstance.nextSibling);
        depth--;
      } else
        data !== "$" && data !== "$!" && data !== "$?" && data !== "$~" && data !== "&" || depth++;
    }
    hydrationInstance = hydrationInstance.nextSibling;
  }
  return null;
}
function getParentHydrationBoundary(targetInstance) {
  targetInstance = targetInstance.previousSibling;
  for (var depth = 0;targetInstance; ) {
    if (targetInstance.nodeType === 8) {
      var data = targetInstance.data;
      if (data === "$" || data === "$!" || data === "$?" || data === "$~" || data === "&") {
        if (depth === 0)
          return targetInstance;
        depth--;
      } else
        data !== "/$" && data !== "/&" || depth++;
    }
    targetInstance = targetInstance.previousSibling;
  }
  return null;
}
function resolveSingletonInstance(type, props, rootContainerInstance) {
  props = getOwnerDocumentFromRootContainer(rootContainerInstance);
  switch (type) {
    case "html":
      type = props.documentElement;
      if (!type)
        throw Error(formatProdErrorMessage2(452));
      return type;
    case "head":
      type = props.head;
      if (!type)
        throw Error(formatProdErrorMessage2(453));
      return type;
    case "body":
      type = props.body;
      if (!type)
        throw Error(formatProdErrorMessage2(454));
      return type;
    default:
      throw Error(formatProdErrorMessage2(451));
  }
}
function releaseSingletonInstance(instance) {
  for (var attributes = instance.attributes;attributes.length; )
    instance.removeAttributeNode(attributes[0]);
  detachDeletedInstance(instance);
}
function getHoistableRoot(container) {
  return typeof container.getRootNode === "function" ? container.getRootNode() : container.nodeType === 9 ? container : container.ownerDocument;
}
function flushSyncWork() {
  var previousWasRendering = previousDispatcher.f(), wasRendering = flushSyncWork$1();
  return previousWasRendering || wasRendering;
}
function requestFormReset(form) {
  var formInst = getInstanceFromNode(form);
  formInst !== null && formInst.tag === 5 && formInst.type === "form" ? requestFormReset$1(formInst) : previousDispatcher.r(form);
}
function preconnectAs(rel, href, crossOrigin) {
  var ownerDocument = globalDocument;
  if (ownerDocument && typeof href === "string" && href) {
    var limitedEscapedHref = escapeSelectorAttributeValueInsideDoubleQuotes(href);
    limitedEscapedHref = 'link[rel="' + rel + '"][href="' + limitedEscapedHref + '"]';
    typeof crossOrigin === "string" && (limitedEscapedHref += '[crossorigin="' + crossOrigin + '"]');
    preconnectsSet.has(limitedEscapedHref) || (preconnectsSet.add(limitedEscapedHref), rel = { rel, crossOrigin, href }, ownerDocument.querySelector(limitedEscapedHref) === null && (href = ownerDocument.createElement("link"), setInitialProperties(href, "link", rel), markNodeAsHoistable(href), ownerDocument.head.appendChild(href)));
  }
}
function prefetchDNS(href) {
  previousDispatcher.D(href);
  preconnectAs("dns-prefetch", href, null);
}
function preconnect(href, crossOrigin) {
  previousDispatcher.C(href, crossOrigin);
  preconnectAs("preconnect", href, crossOrigin);
}
function preload(href, as, options) {
  previousDispatcher.L(href, as, options);
  var ownerDocument = globalDocument;
  if (ownerDocument && href && as) {
    var preloadSelector = 'link[rel="preload"][as="' + escapeSelectorAttributeValueInsideDoubleQuotes(as) + '"]';
    as === "image" ? options && options.imageSrcSet ? (preloadSelector += '[imagesrcset="' + escapeSelectorAttributeValueInsideDoubleQuotes(options.imageSrcSet) + '"]', typeof options.imageSizes === "string" && (preloadSelector += '[imagesizes="' + escapeSelectorAttributeValueInsideDoubleQuotes(options.imageSizes) + '"]')) : preloadSelector += '[href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]' : preloadSelector += '[href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]';
    var key = preloadSelector;
    switch (as) {
      case "style":
        key = getStyleKey(href);
        break;
      case "script":
        key = getScriptKey(href);
    }
    preloadPropsMap.has(key) || (href = assign({
      rel: "preload",
      href: as === "image" && options && options.imageSrcSet ? undefined : href,
      as
    }, options), preloadPropsMap.set(key, href), ownerDocument.querySelector(preloadSelector) !== null || as === "style" && ownerDocument.querySelector(getStylesheetSelectorFromKey(key)) || as === "script" && ownerDocument.querySelector(getScriptSelectorFromKey(key)) || (as = ownerDocument.createElement("link"), setInitialProperties(as, "link", href), markNodeAsHoistable(as), ownerDocument.head.appendChild(as)));
  }
}
function preloadModule(href, options) {
  previousDispatcher.m(href, options);
  var ownerDocument = globalDocument;
  if (ownerDocument && href) {
    var as = options && typeof options.as === "string" ? options.as : "script", preloadSelector = 'link[rel="modulepreload"][as="' + escapeSelectorAttributeValueInsideDoubleQuotes(as) + '"][href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]', key = preloadSelector;
    switch (as) {
      case "audioworklet":
      case "paintworklet":
      case "serviceworker":
      case "sharedworker":
      case "worker":
      case "script":
        key = getScriptKey(href);
    }
    if (!preloadPropsMap.has(key) && (href = assign({ rel: "modulepreload", href }, options), preloadPropsMap.set(key, href), ownerDocument.querySelector(preloadSelector) === null)) {
      switch (as) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          if (ownerDocument.querySelector(getScriptSelectorFromKey(key)))
            return;
      }
      as = ownerDocument.createElement("link");
      setInitialProperties(as, "link", href);
      markNodeAsHoistable(as);
      ownerDocument.head.appendChild(as);
    }
  }
}
function preinitStyle(href, precedence, options) {
  previousDispatcher.S(href, precedence, options);
  var ownerDocument = globalDocument;
  if (ownerDocument && href) {
    var styles = getResourcesFromRoot(ownerDocument).hoistableStyles, key = getStyleKey(href);
    precedence = precedence || "default";
    var resource = styles.get(key);
    if (!resource) {
      var state = { loading: 0, preload: null };
      if (resource = ownerDocument.querySelector(getStylesheetSelectorFromKey(key)))
        state.loading = 5;
      else {
        href = assign({ rel: "stylesheet", href, "data-precedence": precedence }, options);
        (options = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(href, options);
        var link = resource = ownerDocument.createElement("link");
        markNodeAsHoistable(link);
        setInitialProperties(link, "link", href);
        link._p = new Promise(function(resolve, reject) {
          link.onload = resolve;
          link.onerror = reject;
        });
        link.addEventListener("load", function() {
          state.loading |= 1;
        });
        link.addEventListener("error", function() {
          state.loading |= 2;
        });
        state.loading |= 4;
        insertStylesheet(resource, precedence, ownerDocument);
      }
      resource = {
        type: "stylesheet",
        instance: resource,
        count: 1,
        state
      };
      styles.set(key, resource);
    }
  }
}
function preinitScript(src, options) {
  previousDispatcher.X(src, options);
  var ownerDocument = globalDocument;
  if (ownerDocument && src) {
    var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
    resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({ src, async: true }, options), (options = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
      type: "script",
      instance: resource,
      count: 1,
      state: null
    }, scripts.set(key, resource));
  }
}
function preinitModuleScript(src, options) {
  previousDispatcher.M(src, options);
  var ownerDocument = globalDocument;
  if (ownerDocument && src) {
    var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
    resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({ src, async: true, type: "module" }, options), (options = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
      type: "script",
      instance: resource,
      count: 1,
      state: null
    }, scripts.set(key, resource));
  }
}
function getResource(type, currentProps, pendingProps, currentResource) {
  var JSCompiler_inline_result = (JSCompiler_inline_result = rootInstanceStackCursor.current) ? getHoistableRoot(JSCompiler_inline_result) : null;
  if (!JSCompiler_inline_result)
    throw Error(formatProdErrorMessage2(446));
  switch (type) {
    case "meta":
    case "title":
      return null;
    case "style":
      return typeof pendingProps.precedence === "string" && typeof pendingProps.href === "string" ? (currentProps = getStyleKey(pendingProps.href), pendingProps = getResourcesFromRoot(JSCompiler_inline_result).hoistableStyles, currentResource = pendingProps.get(currentProps), currentResource || (currentResource = {
        type: "style",
        instance: null,
        count: 0,
        state: null
      }, pendingProps.set(currentProps, currentResource)), currentResource) : { type: "void", instance: null, count: 0, state: null };
    case "link":
      if (pendingProps.rel === "stylesheet" && typeof pendingProps.href === "string" && typeof pendingProps.precedence === "string") {
        type = getStyleKey(pendingProps.href);
        var styles$243 = getResourcesFromRoot(JSCompiler_inline_result).hoistableStyles, resource$244 = styles$243.get(type);
        resource$244 || (JSCompiler_inline_result = JSCompiler_inline_result.ownerDocument || JSCompiler_inline_result, resource$244 = {
          type: "stylesheet",
          instance: null,
          count: 0,
          state: { loading: 0, preload: null }
        }, styles$243.set(type, resource$244), (styles$243 = JSCompiler_inline_result.querySelector(getStylesheetSelectorFromKey(type))) && !styles$243._p && (resource$244.instance = styles$243, resource$244.state.loading = 5), preloadPropsMap.has(type) || (pendingProps = {
          rel: "preload",
          as: "style",
          href: pendingProps.href,
          crossOrigin: pendingProps.crossOrigin,
          integrity: pendingProps.integrity,
          media: pendingProps.media,
          hrefLang: pendingProps.hrefLang,
          referrerPolicy: pendingProps.referrerPolicy
        }, preloadPropsMap.set(type, pendingProps), styles$243 || preloadStylesheet(JSCompiler_inline_result, type, pendingProps, resource$244.state)));
        if (currentProps && currentResource === null)
          throw Error(formatProdErrorMessage2(528, ""));
        return resource$244;
      }
      if (currentProps && currentResource !== null)
        throw Error(formatProdErrorMessage2(529, ""));
      return null;
    case "script":
      return currentProps = pendingProps.async, pendingProps = pendingProps.src, typeof pendingProps === "string" && currentProps && typeof currentProps !== "function" && typeof currentProps !== "symbol" ? (currentProps = getScriptKey(pendingProps), pendingProps = getResourcesFromRoot(JSCompiler_inline_result).hoistableScripts, currentResource = pendingProps.get(currentProps), currentResource || (currentResource = {
        type: "script",
        instance: null,
        count: 0,
        state: null
      }, pendingProps.set(currentProps, currentResource)), currentResource) : { type: "void", instance: null, count: 0, state: null };
    default:
      throw Error(formatProdErrorMessage2(444, type));
  }
}
function getStyleKey(href) {
  return 'href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"';
}
function getStylesheetSelectorFromKey(key) {
  return 'link[rel="stylesheet"][' + key + "]";
}
function stylesheetPropsFromRawProps(rawProps) {
  return assign({}, rawProps, {
    "data-precedence": rawProps.precedence,
    precedence: null
  });
}
function preloadStylesheet(ownerDocument, key, preloadProps, state) {
  ownerDocument.querySelector('link[rel="preload"][as="style"][' + key + "]") ? state.loading = 1 : (key = ownerDocument.createElement("link"), state.preload = key, key.addEventListener("load", function() {
    return state.loading |= 1;
  }), key.addEventListener("error", function() {
    return state.loading |= 2;
  }), setInitialProperties(key, "link", preloadProps), markNodeAsHoistable(key), ownerDocument.head.appendChild(key));
}
function getScriptKey(src) {
  return '[src="' + escapeSelectorAttributeValueInsideDoubleQuotes(src) + '"]';
}
function getScriptSelectorFromKey(key) {
  return "script[async]" + key;
}
function acquireResource(hoistableRoot, resource, props) {
  resource.count++;
  if (resource.instance === null)
    switch (resource.type) {
      case "style":
        var instance = hoistableRoot.querySelector('style[data-href~="' + escapeSelectorAttributeValueInsideDoubleQuotes(props.href) + '"]');
        if (instance)
          return resource.instance = instance, markNodeAsHoistable(instance), instance;
        var styleProps = assign({}, props, {
          "data-href": props.href,
          "data-precedence": props.precedence,
          href: null,
          precedence: null
        });
        instance = (hoistableRoot.ownerDocument || hoistableRoot).createElement("style");
        markNodeAsHoistable(instance);
        setInitialProperties(instance, "style", styleProps);
        insertStylesheet(instance, props.precedence, hoistableRoot);
        return resource.instance = instance;
      case "stylesheet":
        styleProps = getStyleKey(props.href);
        var instance$249 = hoistableRoot.querySelector(getStylesheetSelectorFromKey(styleProps));
        if (instance$249)
          return resource.state.loading |= 4, resource.instance = instance$249, markNodeAsHoistable(instance$249), instance$249;
        instance = stylesheetPropsFromRawProps(props);
        (styleProps = preloadPropsMap.get(styleProps)) && adoptPreloadPropsForStylesheet(instance, styleProps);
        instance$249 = (hoistableRoot.ownerDocument || hoistableRoot).createElement("link");
        markNodeAsHoistable(instance$249);
        var linkInstance = instance$249;
        linkInstance._p = new Promise(function(resolve, reject) {
          linkInstance.onload = resolve;
          linkInstance.onerror = reject;
        });
        setInitialProperties(instance$249, "link", instance);
        resource.state.loading |= 4;
        insertStylesheet(instance$249, props.precedence, hoistableRoot);
        return resource.instance = instance$249;
      case "script":
        instance$249 = getScriptKey(props.src);
        if (styleProps = hoistableRoot.querySelector(getScriptSelectorFromKey(instance$249)))
          return resource.instance = styleProps, markNodeAsHoistable(styleProps), styleProps;
        instance = props;
        if (styleProps = preloadPropsMap.get(instance$249))
          instance = assign({}, props), adoptPreloadPropsForScript(instance, styleProps);
        hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
        styleProps = hoistableRoot.createElement("script");
        markNodeAsHoistable(styleProps);
        setInitialProperties(styleProps, "link", instance);
        hoistableRoot.head.appendChild(styleProps);
        return resource.instance = styleProps;
      case "void":
        return null;
      default:
        throw Error(formatProdErrorMessage2(443, resource.type));
    }
  else
    resource.type === "stylesheet" && (resource.state.loading & 4) === 0 && (instance = resource.instance, resource.state.loading |= 4, insertStylesheet(instance, props.precedence, hoistableRoot));
  return resource.instance;
}
function insertStylesheet(instance, precedence, root) {
  for (var nodes = root.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), last = nodes.length ? nodes[nodes.length - 1] : null, prior = last, i = 0;i < nodes.length; i++) {
    var node = nodes[i];
    if (node.dataset.precedence === precedence)
      prior = node;
    else if (prior !== last)
      break;
  }
  prior ? prior.parentNode.insertBefore(instance, prior.nextSibling) : (precedence = root.nodeType === 9 ? root.head : root, precedence.insertBefore(instance, precedence.firstChild));
}
function adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps) {
  stylesheetProps.crossOrigin == null && (stylesheetProps.crossOrigin = preloadProps.crossOrigin);
  stylesheetProps.referrerPolicy == null && (stylesheetProps.referrerPolicy = preloadProps.referrerPolicy);
  stylesheetProps.title == null && (stylesheetProps.title = preloadProps.title);
}
function adoptPreloadPropsForScript(scriptProps, preloadProps) {
  scriptProps.crossOrigin == null && (scriptProps.crossOrigin = preloadProps.crossOrigin);
  scriptProps.referrerPolicy == null && (scriptProps.referrerPolicy = preloadProps.referrerPolicy);
  scriptProps.integrity == null && (scriptProps.integrity = preloadProps.integrity);
}
function getHydratableHoistableCache(type, keyAttribute, ownerDocument) {
  if (tagCaches === null) {
    var cache = new Map;
    var caches = tagCaches = new Map;
    caches.set(ownerDocument, cache);
  } else
    caches = tagCaches, cache = caches.get(ownerDocument), cache || (cache = new Map, caches.set(ownerDocument, cache));
  if (cache.has(type))
    return cache;
  cache.set(type, null);
  ownerDocument = ownerDocument.getElementsByTagName(type);
  for (caches = 0;caches < ownerDocument.length; caches++) {
    var node = ownerDocument[caches];
    if (!(node[internalHoistableMarker] || node[internalInstanceKey] || type === "link" && node.getAttribute("rel") === "stylesheet") && node.namespaceURI !== "http://www.w3.org/2000/svg") {
      var nodeKey = node.getAttribute(keyAttribute) || "";
      nodeKey = type + nodeKey;
      var existing = cache.get(nodeKey);
      existing ? existing.push(node) : cache.set(nodeKey, [node]);
    }
  }
  return cache;
}
function mountHoistable(hoistableRoot, type, instance) {
  hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
  hoistableRoot.head.insertBefore(instance, type === "title" ? hoistableRoot.querySelector("head > title") : null);
}
function isHostHoistableType(type, props, hostContext) {
  if (hostContext === 1 || props.itemProp != null)
    return false;
  switch (type) {
    case "meta":
    case "title":
      return true;
    case "style":
      if (typeof props.precedence !== "string" || typeof props.href !== "string" || props.href === "")
        break;
      return true;
    case "link":
      if (typeof props.rel !== "string" || typeof props.href !== "string" || props.href === "" || props.onLoad || props.onError)
        break;
      switch (props.rel) {
        case "stylesheet":
          return type = props.disabled, typeof props.precedence === "string" && type == null;
        default:
          return true;
      }
    case "script":
      if (props.async && typeof props.async !== "function" && typeof props.async !== "symbol" && !props.onLoad && !props.onError && props.src && typeof props.src === "string")
        return true;
  }
  return false;
}
function preloadResource(resource) {
  return resource.type === "stylesheet" && (resource.state.loading & 3) === 0 ? false : true;
}
function suspendResource(state, hoistableRoot, resource, props) {
  if (resource.type === "stylesheet" && (typeof props.media !== "string" || matchMedia(props.media).matches !== false) && (resource.state.loading & 4) === 0) {
    if (resource.instance === null) {
      var key = getStyleKey(props.href), instance = hoistableRoot.querySelector(getStylesheetSelectorFromKey(key));
      if (instance) {
        hoistableRoot = instance._p;
        hoistableRoot !== null && typeof hoistableRoot === "object" && typeof hoistableRoot.then === "function" && (state.count++, state = onUnsuspend.bind(state), hoistableRoot.then(state, state));
        resource.state.loading |= 4;
        resource.instance = instance;
        markNodeAsHoistable(instance);
        return;
      }
      instance = hoistableRoot.ownerDocument || hoistableRoot;
      props = stylesheetPropsFromRawProps(props);
      (key = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(props, key);
      instance = instance.createElement("link");
      markNodeAsHoistable(instance);
      var linkInstance = instance;
      linkInstance._p = new Promise(function(resolve, reject) {
        linkInstance.onload = resolve;
        linkInstance.onerror = reject;
      });
      setInitialProperties(instance, "link", props);
      resource.instance = instance;
    }
    state.stylesheets === null && (state.stylesheets = new Map);
    state.stylesheets.set(resource, hoistableRoot);
    (hoistableRoot = resource.state.preload) && (resource.state.loading & 3) === 0 && (state.count++, resource = onUnsuspend.bind(state), hoistableRoot.addEventListener("load", resource), hoistableRoot.addEventListener("error", resource));
  }
}
function waitForCommitToBeReady(state, timeoutOffset) {
  state.stylesheets && state.count === 0 && insertSuspendedStylesheets(state, state.stylesheets);
  return 0 < state.count || 0 < state.imgCount ? function(commit) {
    var stylesheetTimer = setTimeout(function() {
      state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets);
      if (state.unsuspend) {
        var unsuspend = state.unsuspend;
        state.unsuspend = null;
        unsuspend();
      }
    }, 60000 + timeoutOffset);
    0 < state.imgBytes && estimatedBytesWithinLimit === 0 && (estimatedBytesWithinLimit = 62500 * estimateBandwidth());
    var imgTimer = setTimeout(function() {
      state.waitingForImages = false;
      if (state.count === 0 && (state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets), state.unsuspend)) {
        var unsuspend = state.unsuspend;
        state.unsuspend = null;
        unsuspend();
      }
    }, (state.imgBytes > estimatedBytesWithinLimit ? 50 : 800) + timeoutOffset);
    state.unsuspend = commit;
    return function() {
      state.unsuspend = null;
      clearTimeout(stylesheetTimer);
      clearTimeout(imgTimer);
    };
  } : null;
}
function onUnsuspend() {
  this.count--;
  if (this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
    if (this.stylesheets)
      insertSuspendedStylesheets(this, this.stylesheets);
    else if (this.unsuspend) {
      var unsuspend = this.unsuspend;
      this.unsuspend = null;
      unsuspend();
    }
  }
}
function insertSuspendedStylesheets(state, resources) {
  state.stylesheets = null;
  state.unsuspend !== null && (state.count++, precedencesByRoot = new Map, resources.forEach(insertStylesheetIntoRoot, state), precedencesByRoot = null, onUnsuspend.call(state));
}
function insertStylesheetIntoRoot(root, resource) {
  if (!(resource.state.loading & 4)) {
    var precedences = precedencesByRoot.get(root);
    if (precedences)
      var last = precedences.get(null);
    else {
      precedences = new Map;
      precedencesByRoot.set(root, precedences);
      for (var nodes = root.querySelectorAll("link[data-precedence],style[data-precedence]"), i = 0;i < nodes.length; i++) {
        var node = nodes[i];
        if (node.nodeName === "LINK" || node.getAttribute("media") !== "not all")
          precedences.set(node.dataset.precedence, node), last = node;
      }
      last && precedences.set(null, last);
    }
    nodes = resource.instance;
    node = nodes.getAttribute("data-precedence");
    i = precedences.get(node) || last;
    i === last && precedences.set(null, nodes);
    precedences.set(node, nodes);
    this.count++;
    last = onUnsuspend.bind(this);
    nodes.addEventListener("load", last);
    nodes.addEventListener("error", last);
    i ? i.parentNode.insertBefore(nodes, i.nextSibling) : (root = root.nodeType === 9 ? root.head : root, root.insertBefore(nodes, root.firstChild));
    resource.state.loading |= 4;
  }
}
function FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState) {
  this.tag = 1;
  this.containerInfo = containerInfo;
  this.pingCache = this.current = this.pendingChildren = null;
  this.timeoutHandle = -1;
  this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null;
  this.callbackPriority = 0;
  this.expirationTimes = createLaneMap(-1);
  this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
  this.entanglements = createLaneMap(0);
  this.hiddenUpdates = createLaneMap(null);
  this.identifierPrefix = identifierPrefix;
  this.onUncaughtError = onUncaughtError;
  this.onCaughtError = onCaughtError;
  this.onRecoverableError = onRecoverableError;
  this.pooledCache = null;
  this.pooledCacheLanes = 0;
  this.formState = formState;
  this.incompleteTransitions = new Map;
}
function createFiberRoot(containerInfo, tag, hydrate, initialChildren, hydrationCallbacks, isStrictMode, identifierPrefix, formState, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator) {
  containerInfo = new FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState);
  tag = 1;
  isStrictMode === true && (tag |= 24);
  isStrictMode = createFiberImplClass(3, null, null, tag);
  containerInfo.current = isStrictMode;
  isStrictMode.stateNode = containerInfo;
  tag = createCache();
  tag.refCount++;
  containerInfo.pooledCache = tag;
  tag.refCount++;
  isStrictMode.memoizedState = {
    element: initialChildren,
    isDehydrated: hydrate,
    cache: tag
  };
  initializeUpdateQueue(isStrictMode);
  return containerInfo;
}
function getContextForSubtree(parentComponent) {
  if (!parentComponent)
    return emptyContextObject;
  parentComponent = emptyContextObject;
  return parentComponent;
}
function updateContainerImpl(rootFiber, lane, element, container, parentComponent, callback) {
  parentComponent = getContextForSubtree(parentComponent);
  container.context === null ? container.context = parentComponent : container.pendingContext = parentComponent;
  container = createUpdate(lane);
  container.payload = { element };
  callback = callback === undefined ? null : callback;
  callback !== null && (container.callback = callback);
  element = enqueueUpdate(rootFiber, container, lane);
  element !== null && (scheduleUpdateOnFiber(element, rootFiber, lane), entangleTransitions(element, rootFiber, lane));
}
function markRetryLaneImpl(fiber, retryLane) {
  fiber = fiber.memoizedState;
  if (fiber !== null && fiber.dehydrated !== null) {
    var a = fiber.retryLane;
    fiber.retryLane = a !== 0 && a < retryLane ? a : retryLane;
  }
}
function markRetryLaneIfNotHydrated(fiber, retryLane) {
  markRetryLaneImpl(fiber, retryLane);
  (fiber = fiber.alternate) && markRetryLaneImpl(fiber, retryLane);
}
function attemptContinuousHydration(fiber) {
  if (fiber.tag === 13 || fiber.tag === 31) {
    var root = enqueueConcurrentRenderForLane(fiber, 67108864);
    root !== null && scheduleUpdateOnFiber(root, fiber, 67108864);
    markRetryLaneIfNotHydrated(fiber, 67108864);
  }
}
function attemptHydrationAtCurrentPriority(fiber) {
  if (fiber.tag === 13 || fiber.tag === 31) {
    var lane = requestUpdateLane();
    lane = getBumpedLaneForHydrationByLane(lane);
    var root = enqueueConcurrentRenderForLane(fiber, lane);
    root !== null && scheduleUpdateOnFiber(root, fiber, lane);
    markRetryLaneIfNotHydrated(fiber, lane);
  }
}
function dispatchDiscreteEvent(domEventName, eventSystemFlags, container, nativeEvent) {
  var prevTransition = ReactSharedInternals2.T;
  ReactSharedInternals2.T = null;
  var previousPriority = ReactDOMSharedInternals.p;
  try {
    ReactDOMSharedInternals.p = 2, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
  } finally {
    ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals2.T = prevTransition;
  }
}
function dispatchContinuousEvent(domEventName, eventSystemFlags, container, nativeEvent) {
  var prevTransition = ReactSharedInternals2.T;
  ReactSharedInternals2.T = null;
  var previousPriority = ReactDOMSharedInternals.p;
  try {
    ReactDOMSharedInternals.p = 8, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
  } finally {
    ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals2.T = prevTransition;
  }
}
function dispatchEvent(domEventName, eventSystemFlags, targetContainer, nativeEvent) {
  if (_enabled) {
    var blockedOn = findInstanceBlockingEvent(nativeEvent);
    if (blockedOn === null)
      dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, return_targetInst, targetContainer), clearIfContinuousEvent(domEventName, nativeEvent);
    else if (queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent))
      nativeEvent.stopPropagation();
    else if (clearIfContinuousEvent(domEventName, nativeEvent), eventSystemFlags & 4 && -1 < discreteReplayableEvents.indexOf(domEventName)) {
      for (;blockedOn !== null; ) {
        var fiber = getInstanceFromNode(blockedOn);
        if (fiber !== null)
          switch (fiber.tag) {
            case 3:
              fiber = fiber.stateNode;
              if (fiber.current.memoizedState.isDehydrated) {
                var lanes = getHighestPriorityLanes(fiber.pendingLanes);
                if (lanes !== 0) {
                  var root = fiber;
                  root.pendingLanes |= 2;
                  for (root.entangledLanes |= 2;lanes; ) {
                    var lane = 1 << 31 - clz32(lanes);
                    root.entanglements[1] |= lane;
                    lanes &= ~lane;
                  }
                  ensureRootIsScheduled(fiber);
                  (executionContext & 6) === 0 && (workInProgressRootRenderTargetTime = now() + 500, flushSyncWorkAcrossRoots_impl(0, false));
                }
              }
              break;
            case 31:
            case 13:
              root = enqueueConcurrentRenderForLane(fiber, 2), root !== null && scheduleUpdateOnFiber(root, fiber, 2), flushSyncWork$1(), markRetryLaneIfNotHydrated(fiber, 2);
          }
        fiber = findInstanceBlockingEvent(nativeEvent);
        fiber === null && dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, return_targetInst, targetContainer);
        if (fiber === blockedOn)
          break;
        blockedOn = fiber;
      }
      blockedOn !== null && nativeEvent.stopPropagation();
    } else
      dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, null, targetContainer);
  }
}
function findInstanceBlockingEvent(nativeEvent) {
  nativeEvent = getEventTarget(nativeEvent);
  return findInstanceBlockingTarget(nativeEvent);
}
function findInstanceBlockingTarget(targetNode) {
  return_targetInst = null;
  targetNode = getClosestInstanceFromNode(targetNode);
  if (targetNode !== null) {
    var nearestMounted = getNearestMountedFiber(targetNode);
    if (nearestMounted === null)
      targetNode = null;
    else {
      var tag = nearestMounted.tag;
      if (tag === 13) {
        targetNode = getSuspenseInstanceFromFiber(nearestMounted);
        if (targetNode !== null)
          return targetNode;
        targetNode = null;
      } else if (tag === 31) {
        targetNode = getActivityInstanceFromFiber(nearestMounted);
        if (targetNode !== null)
          return targetNode;
        targetNode = null;
      } else if (tag === 3) {
        if (nearestMounted.stateNode.current.memoizedState.isDehydrated)
          return nearestMounted.tag === 3 ? nearestMounted.stateNode.containerInfo : null;
        targetNode = null;
      } else
        nearestMounted !== targetNode && (targetNode = null);
    }
  }
  return_targetInst = targetNode;
  return null;
}
function getEventPriority(domEventName) {
  switch (domEventName) {
    case "beforetoggle":
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "toggle":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 2;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 8;
    case "message":
      switch (getCurrentPriorityLevel()) {
        case ImmediatePriority:
          return 2;
        case UserBlockingPriority:
          return 8;
        case NormalPriority$1:
        case LowPriority:
          return 32;
        case IdlePriority:
          return 268435456;
        default:
          return 32;
      }
    default:
      return 32;
  }
}
function clearIfContinuousEvent(domEventName, nativeEvent) {
  switch (domEventName) {
    case "focusin":
    case "focusout":
      queuedFocus = null;
      break;
    case "dragenter":
    case "dragleave":
      queuedDrag = null;
      break;
    case "mouseover":
    case "mouseout":
      queuedMouse = null;
      break;
    case "pointerover":
    case "pointerout":
      queuedPointers.delete(nativeEvent.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      queuedPointerCaptures.delete(nativeEvent.pointerId);
  }
}
function accumulateOrCreateContinuousQueuedReplayableEvent(existingQueuedEvent, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
  if (existingQueuedEvent === null || existingQueuedEvent.nativeEvent !== nativeEvent)
    return existingQueuedEvent = {
      blockedOn,
      domEventName,
      eventSystemFlags,
      nativeEvent,
      targetContainers: [targetContainer]
    }, blockedOn !== null && (blockedOn = getInstanceFromNode(blockedOn), blockedOn !== null && attemptContinuousHydration(blockedOn)), existingQueuedEvent;
  existingQueuedEvent.eventSystemFlags |= eventSystemFlags;
  blockedOn = existingQueuedEvent.targetContainers;
  targetContainer !== null && blockedOn.indexOf(targetContainer) === -1 && blockedOn.push(targetContainer);
  return existingQueuedEvent;
}
function queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
  switch (domEventName) {
    case "focusin":
      return queuedFocus = accumulateOrCreateContinuousQueuedReplayableEvent(queuedFocus, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), true;
    case "dragenter":
      return queuedDrag = accumulateOrCreateContinuousQueuedReplayableEvent(queuedDrag, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), true;
    case "mouseover":
      return queuedMouse = accumulateOrCreateContinuousQueuedReplayableEvent(queuedMouse, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent), true;
    case "pointerover":
      var pointerId = nativeEvent.pointerId;
      queuedPointers.set(pointerId, accumulateOrCreateContinuousQueuedReplayableEvent(queuedPointers.get(pointerId) || null, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent));
      return true;
    case "gotpointercapture":
      return pointerId = nativeEvent.pointerId, queuedPointerCaptures.set(pointerId, accumulateOrCreateContinuousQueuedReplayableEvent(queuedPointerCaptures.get(pointerId) || null, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent)), true;
  }
  return false;
}
function attemptExplicitHydrationTarget(queuedTarget) {
  var targetInst = getClosestInstanceFromNode(queuedTarget.target);
  if (targetInst !== null) {
    var nearestMounted = getNearestMountedFiber(targetInst);
    if (nearestMounted !== null) {
      if (targetInst = nearestMounted.tag, targetInst === 13) {
        if (targetInst = getSuspenseInstanceFromFiber(nearestMounted), targetInst !== null) {
          queuedTarget.blockedOn = targetInst;
          runWithPriority(queuedTarget.priority, function() {
            attemptHydrationAtCurrentPriority(nearestMounted);
          });
          return;
        }
      } else if (targetInst === 31) {
        if (targetInst = getActivityInstanceFromFiber(nearestMounted), targetInst !== null) {
          queuedTarget.blockedOn = targetInst;
          runWithPriority(queuedTarget.priority, function() {
            attemptHydrationAtCurrentPriority(nearestMounted);
          });
          return;
        }
      } else if (targetInst === 3 && nearestMounted.stateNode.current.memoizedState.isDehydrated) {
        queuedTarget.blockedOn = nearestMounted.tag === 3 ? nearestMounted.stateNode.containerInfo : null;
        return;
      }
    }
  }
  queuedTarget.blockedOn = null;
}
function attemptReplayContinuousQueuedEvent(queuedEvent) {
  if (queuedEvent.blockedOn !== null)
    return false;
  for (var targetContainers = queuedEvent.targetContainers;0 < targetContainers.length; ) {
    var nextBlockedOn = findInstanceBlockingEvent(queuedEvent.nativeEvent);
    if (nextBlockedOn === null) {
      nextBlockedOn = queuedEvent.nativeEvent;
      var nativeEventClone = new nextBlockedOn.constructor(nextBlockedOn.type, nextBlockedOn);
      currentReplayingEvent = nativeEventClone;
      nextBlockedOn.target.dispatchEvent(nativeEventClone);
      currentReplayingEvent = null;
    } else
      return targetContainers = getInstanceFromNode(nextBlockedOn), targetContainers !== null && attemptContinuousHydration(targetContainers), queuedEvent.blockedOn = nextBlockedOn, false;
    targetContainers.shift();
  }
  return true;
}
function attemptReplayContinuousQueuedEventInMap(queuedEvent, key, map) {
  attemptReplayContinuousQueuedEvent(queuedEvent) && map.delete(key);
}
function replayUnblockedEvents() {
  hasScheduledReplayAttempt = false;
  queuedFocus !== null && attemptReplayContinuousQueuedEvent(queuedFocus) && (queuedFocus = null);
  queuedDrag !== null && attemptReplayContinuousQueuedEvent(queuedDrag) && (queuedDrag = null);
  queuedMouse !== null && attemptReplayContinuousQueuedEvent(queuedMouse) && (queuedMouse = null);
  queuedPointers.forEach(attemptReplayContinuousQueuedEventInMap);
  queuedPointerCaptures.forEach(attemptReplayContinuousQueuedEventInMap);
}
function scheduleCallbackIfUnblocked(queuedEvent, unblocked) {
  queuedEvent.blockedOn === unblocked && (queuedEvent.blockedOn = null, hasScheduledReplayAttempt || (hasScheduledReplayAttempt = true, Scheduler.unstable_scheduleCallback(Scheduler.unstable_NormalPriority, replayUnblockedEvents)));
}
function scheduleReplayQueueIfNeeded(formReplayingQueue) {
  lastScheduledReplayQueue !== formReplayingQueue && (lastScheduledReplayQueue = formReplayingQueue, Scheduler.unstable_scheduleCallback(Scheduler.unstable_NormalPriority, function() {
    lastScheduledReplayQueue === formReplayingQueue && (lastScheduledReplayQueue = null);
    for (var i = 0;i < formReplayingQueue.length; i += 3) {
      var form = formReplayingQueue[i], submitterOrAction = formReplayingQueue[i + 1], formData = formReplayingQueue[i + 2];
      if (typeof submitterOrAction !== "function")
        if (findInstanceBlockingTarget(submitterOrAction || form) === null)
          continue;
        else
          break;
      var formInst = getInstanceFromNode(form);
      formInst !== null && (formReplayingQueue.splice(i, 3), i -= 3, startHostTransition(formInst, {
        pending: true,
        data: formData,
        method: form.method,
        action: submitterOrAction
      }, submitterOrAction, formData));
    }
  }));
}
function retryIfBlockedOn(unblocked) {
  function unblock(queuedEvent) {
    return scheduleCallbackIfUnblocked(queuedEvent, unblocked);
  }
  queuedFocus !== null && scheduleCallbackIfUnblocked(queuedFocus, unblocked);
  queuedDrag !== null && scheduleCallbackIfUnblocked(queuedDrag, unblocked);
  queuedMouse !== null && scheduleCallbackIfUnblocked(queuedMouse, unblocked);
  queuedPointers.forEach(unblock);
  queuedPointerCaptures.forEach(unblock);
  for (var i = 0;i < queuedExplicitHydrationTargets.length; i++) {
    var queuedTarget = queuedExplicitHydrationTargets[i];
    queuedTarget.blockedOn === unblocked && (queuedTarget.blockedOn = null);
  }
  for (;0 < queuedExplicitHydrationTargets.length && (i = queuedExplicitHydrationTargets[0], i.blockedOn === null); )
    attemptExplicitHydrationTarget(i), i.blockedOn === null && queuedExplicitHydrationTargets.shift();
  i = (unblocked.ownerDocument || unblocked).$$reactFormReplay;
  if (i != null)
    for (queuedTarget = 0;queuedTarget < i.length; queuedTarget += 3) {
      var form = i[queuedTarget], submitterOrAction = i[queuedTarget + 1], formProps = form[internalPropsKey] || null;
      if (typeof submitterOrAction === "function")
        formProps || scheduleReplayQueueIfNeeded(i);
      else if (formProps) {
        var action = null;
        if (submitterOrAction && submitterOrAction.hasAttribute("formAction"))
          if (form = submitterOrAction, formProps = submitterOrAction[internalPropsKey] || null)
            action = formProps.formAction;
          else {
            if (findInstanceBlockingTarget(form) !== null)
              continue;
          }
        else
          action = formProps.action;
        typeof action === "function" ? i[queuedTarget + 1] = action : (i.splice(queuedTarget, 3), queuedTarget -= 3);
        scheduleReplayQueueIfNeeded(i);
      }
    }
}
function defaultOnDefaultTransitionIndicator() {
  function handleNavigate(event) {
    event.canIntercept && event.info === "react-transition" && event.intercept({
      handler: function() {
        return new Promise(function(resolve) {
          return pendingResolve = resolve;
        });
      },
      focusReset: "manual",
      scroll: "manual"
    });
  }
  function handleNavigateComplete() {
    pendingResolve !== null && (pendingResolve(), pendingResolve = null);
    isCancelled || setTimeout(startFakeNavigation, 20);
  }
  function startFakeNavigation() {
    if (!isCancelled && !navigation.transition) {
      var currentEntry = navigation.currentEntry;
      currentEntry && currentEntry.url != null && navigation.navigate(currentEntry.url, {
        state: currentEntry.getState(),
        info: "react-transition",
        history: "replace"
      });
    }
  }
  if (typeof navigation === "object") {
    var isCancelled = false, pendingResolve = null;
    navigation.addEventListener("navigate", handleNavigate);
    navigation.addEventListener("navigatesuccess", handleNavigateComplete);
    navigation.addEventListener("navigateerror", handleNavigateComplete);
    setTimeout(startFakeNavigation, 100);
    return function() {
      isCancelled = true;
      navigation.removeEventListener("navigate", handleNavigate);
      navigation.removeEventListener("navigatesuccess", handleNavigateComplete);
      navigation.removeEventListener("navigateerror", handleNavigateComplete);
      pendingResolve !== null && (pendingResolve(), pendingResolve = null);
    };
  }
}
function ReactDOMRoot(internalRoot) {
  this._internalRoot = internalRoot;
}
function ReactDOMHydrationRoot(internalRoot) {
  this._internalRoot = internalRoot;
}
var Scheduler, React2, ReactDOM, assign, REACT_LEGACY_ELEMENT_TYPE, REACT_ELEMENT_TYPE, REACT_PORTAL_TYPE2, REACT_FRAGMENT_TYPE, REACT_STRICT_MODE_TYPE, REACT_PROFILER_TYPE, REACT_CONSUMER_TYPE, REACT_CONTEXT_TYPE, REACT_FORWARD_REF_TYPE, REACT_SUSPENSE_TYPE, REACT_SUSPENSE_LIST_TYPE, REACT_MEMO_TYPE, REACT_LAZY_TYPE, REACT_ACTIVITY_TYPE, REACT_MEMO_CACHE_SENTINEL, MAYBE_ITERATOR_SYMBOL, REACT_CLIENT_REFERENCE, isArrayImpl, ReactSharedInternals2, ReactDOMSharedInternals, sharedNotPendingObject, valueStack, index = -1, contextStackCursor, contextFiberStackCursor, rootInstanceStackCursor, hostTransitionProviderCursor, prefix, suffix, reentry = false, hasOwnProperty, scheduleCallback$3, cancelCallback$1, shouldYield, requestPaint, now, getCurrentPriorityLevel, ImmediatePriority, UserBlockingPriority, NormalPriority$1, LowPriority, IdlePriority, log$1, unstable_setDisableYieldValue2, rendererID = null, injectedHook = null, clz32, log2, LN2, nextTransitionUpdateLane = 256, nextTransitionDeferredLane = 262144, nextRetryLane = 4194304, randomKey, internalInstanceKey, internalPropsKey, internalContainerInstanceKey, internalEventHandlersKey, internalEventHandlerListenersKey, internalEventHandlesSetKey, internalRootNodeResourcesKey, internalHoistableMarker, allNativeEvents, registrationNameDependencies, VALID_ATTRIBUTE_NAME_REGEX, illegalAttributeNameCache, validatedAttributeNameCache, escapeSelectorAttributeValueInsideDoubleQuotesRegex, unitlessNumbers, aliases, isJavaScriptProtocol, currentReplayingEvent = null, restoreTarget = null, restoreQueue = null, isInsideEventHandler = false, canUseDOM, passiveBrowserEventsSupported = false, options, root = null, startText = null, fallbackText = null, EventInterface, SyntheticEvent, UIEventInterface, SyntheticUIEvent, lastMovementX, lastMovementY, lastMouseEvent, MouseEventInterface, SyntheticMouseEvent, DragEventInterface, SyntheticDragEvent, FocusEventInterface, SyntheticFocusEvent, AnimationEventInterface, SyntheticAnimationEvent, ClipboardEventInterface, SyntheticClipboardEvent, CompositionEventInterface, SyntheticCompositionEvent, normalizeKey, translateToKey, modifierKeyToProp, KeyboardEventInterface, SyntheticKeyboardEvent, PointerEventInterface, SyntheticPointerEvent, TouchEventInterface, SyntheticTouchEvent, TransitionEventInterface, SyntheticTransitionEvent, WheelEventInterface, SyntheticWheelEvent, ToggleEventInterface, SyntheticToggleEvent, END_KEYCODES, canUseCompositionEvent, documentMode = null, canUseTextInputEvent, useFallbackCompositionData, SPACEBAR_CHAR, hasSpaceKeypress = false, isComposing = false, supportedInputTypes, activeElement$1 = null, activeElementInst$1 = null, isInputEventSupported = false, JSCompiler_inline_result$jscomp$286, isSupported$jscomp$inline_427, element$jscomp$inline_428, objectIs, skipSelectionChangeEvent, activeElement = null, activeElementInst = null, lastSelection = null, mouseDown = false, vendorPrefixes, prefixedEventNames, style, ANIMATION_END, ANIMATION_ITERATION, ANIMATION_START, TRANSITION_RUN, TRANSITION_START, TRANSITION_CANCEL, TRANSITION_END, topLevelEventsToReactNames, simpleEventPluginEvents, reportGlobalError, concurrentQueues, concurrentQueuesIndex = 0, concurrentlyUpdatedLanes = 0, emptyContextObject, CapturedStacks, forkStack, forkStackIndex = 0, treeForkProvider = null, treeForkCount = 0, idStack, idStackIndex = 0, treeContextProvider = null, treeContextId = 1, treeContextOverflow = "", hydrationParentFiber = null, nextHydratableInstance = null, isHydrating = false, hydrationErrors = null, rootOrSingletonContext = false, HydrationMismatchException, valueCursor, currentlyRenderingFiber$1 = null, lastContextDependency = null, AbortControllerLocal, scheduleCallback$2, NormalPriority, CacheContext, currentEntangledListeners = null, currentEntangledPendingCount = 0, currentEntangledLane = 0, currentEntangledActionThenable = null, prevOnStartTransitionFinish, resumedCache, SuspenseException, SuspenseyCommitException, SuspenseActionException, noopSuspenseyCommitThenable, suspendedThenable = null, thenableState$1 = null, thenableIndexCounter$1 = 0, reconcileChildFibers, mountChildFibers, hasForceUpdate = false, didReadFromEntangledAsyncAction = false, currentTreeHiddenStackCursor, prevEntangledRenderLanesCursor, suspenseHandlerStackCursor, shellBoundary = null, suspenseStackCursor, renderLanes = 0, currentlyRenderingFiber = null, currentHook = null, workInProgressHook = null, didScheduleRenderPhaseUpdate = false, didScheduleRenderPhaseUpdateDuringThisPass = false, shouldDoubleInvokeUserFnsInHooksDEV = false, localIdCounter = 0, thenableIndexCounter = 0, thenableState = null, globalClientIdCounter = 0, ContextOnlyDispatcher, HooksDispatcherOnMount, HooksDispatcherOnUpdate, HooksDispatcherOnRerender, classComponentUpdater, SelectiveHydrationException, didReceiveUpdate = false, SUSPENDED_MARKER, offscreenSubtreeIsHidden = false, offscreenSubtreeWasHidden = false, needsFormReset = false, PossiblyWeakSet, nextEffect = null, hostParent = null, hostParentIsContainer = false, currentHoistableRoot = null, suspenseyCommitFlag = 8192, DefaultAsyncDispatcher, PossiblyWeakMap, executionContext = 0, workInProgressRoot = null, workInProgress = null, workInProgressRootRenderLanes = 0, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, workInProgressRootDidSkipSuspendedSiblings = false, workInProgressRootIsPrerendering = false, workInProgressRootDidAttachPingListener = false, entangledRenderLanes = 0, workInProgressRootExitStatus = 0, workInProgressRootSkippedLanes = 0, workInProgressRootInterleavedUpdatedLanes = 0, workInProgressRootPingedLanes = 0, workInProgressDeferredLane = 0, workInProgressSuspendedRetryLanes = 0, workInProgressRootConcurrentErrors = null, workInProgressRootRecoverableErrors = null, workInProgressRootDidIncludeRecursiveRenderUpdate = false, globalMostRecentFallbackTime = 0, globalMostRecentTransitionTime = 0, workInProgressRootRenderTargetTime = Infinity, workInProgressTransitions = null, legacyErrorBoundariesThatAlreadyFailed = null, pendingEffectsStatus = 0, pendingEffectsRoot = null, pendingFinishedWork = null, pendingEffectsLanes = 0, pendingEffectsRemainingLanes = 0, pendingPassiveTransitions = null, pendingRecoverableErrors = null, nestedUpdateCount = 0, rootWithNestedUpdates = null, firstScheduledRoot = null, lastScheduledRoot = null, didScheduleMicrotask = false, mightHavePendingSyncWork = false, isFlushingWork = false, currentEventTransitionLane = 0, eventName$jscomp$inline_1578, domEventName$jscomp$inline_1579, capitalizedEvent$jscomp$inline_1580, i$jscomp$inline_1577, mediaEventTypes, nonDelegatedEvents, listeningMarker, NORMALIZE_NEWLINES_REGEX, NORMALIZE_NULL_AND_REPLACEMENT_REGEX, eventsEnabled = null, selectionInformation = null, currentPopstateTransitionEvent = null, scheduleTimeout, cancelTimeout, localPromise, scheduleMicrotask, previousHydratableOnEnteringScopedSingleton = null, preloadPropsMap, preconnectsSet, previousDispatcher, globalDocument, tagCaches = null, estimatedBytesWithinLimit = 0, precedencesByRoot = null, HostTransitionContext, _enabled = true, return_targetInst = null, hasScheduledReplayAttempt = false, queuedFocus = null, queuedDrag = null, queuedMouse = null, queuedPointers, queuedPointerCaptures, queuedExplicitHydrationTargets, discreteReplayableEvents, lastScheduledReplayQueue = null, isomorphicReactPackageVersion$jscomp$inline_1840, internals$jscomp$inline_2347, hook$jscomp$inline_2348, $createRoot = function(container, options) {
  if (!isValidContainer(container))
    throw Error(formatProdErrorMessage2(299));
  var isStrictMode = false, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError;
  options !== null && options !== undefined && (options.unstable_strictMode === true && (isStrictMode = true), options.identifierPrefix !== undefined && (identifierPrefix = options.identifierPrefix), options.onUncaughtError !== undefined && (onUncaughtError = options.onUncaughtError), options.onCaughtError !== undefined && (onCaughtError = options.onCaughtError), options.onRecoverableError !== undefined && (onRecoverableError = options.onRecoverableError));
  options = createFiberRoot(container, 1, false, null, null, isStrictMode, identifierPrefix, null, onUncaughtError, onCaughtError, onRecoverableError, defaultOnDefaultTransitionIndicator);
  container[internalContainerInstanceKey] = options.current;
  listenToAllSupportedEvents(container);
  return new ReactDOMRoot(options);
}, $hydrateRoot = function(container, initialChildren, options) {
  if (!isValidContainer(container))
    throw Error(formatProdErrorMessage2(299));
  var isStrictMode = false, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError, formState = null;
  options !== null && options !== undefined && (options.unstable_strictMode === true && (isStrictMode = true), options.identifierPrefix !== undefined && (identifierPrefix = options.identifierPrefix), options.onUncaughtError !== undefined && (onUncaughtError = options.onUncaughtError), options.onCaughtError !== undefined && (onCaughtError = options.onCaughtError), options.onRecoverableError !== undefined && (onRecoverableError = options.onRecoverableError), options.formState !== undefined && (formState = options.formState));
  initialChildren = createFiberRoot(container, 1, true, initialChildren, options != null ? options : null, isStrictMode, identifierPrefix, formState, onUncaughtError, onCaughtError, onRecoverableError, defaultOnDefaultTransitionIndicator);
  initialChildren.context = getContextForSubtree(null);
  options = initialChildren.current;
  isStrictMode = requestUpdateLane();
  isStrictMode = getBumpedLaneForHydrationByLane(isStrictMode);
  identifierPrefix = createUpdate(isStrictMode);
  identifierPrefix.callback = null;
  enqueueUpdate(options, identifierPrefix, isStrictMode);
  options = isStrictMode;
  initialChildren.current.lanes = options;
  markRootUpdated$1(initialChildren, options);
  ensureRootIsScheduled(initialChildren);
  container[internalContainerInstanceKey] = initialChildren.current;
  listenToAllSupportedEvents(container);
  return new ReactDOMHydrationRoot(initialChildren);
}, $version2 = "19.2.5";
var init_react_dom_client_production = __esm(() => {
  Scheduler = __toESM(require_scheduler());
  React2 = __toESM(require_react());
  ReactDOM = __toESM(require_react_dom());
  assign = Object.assign;
  REACT_LEGACY_ELEMENT_TYPE = Symbol.for("react.element");
  REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
  REACT_PORTAL_TYPE2 = Symbol.for("react.portal");
  REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
  REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
  REACT_PROFILER_TYPE = Symbol.for("react.profiler");
  REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
  REACT_CONTEXT_TYPE = Symbol.for("react.context");
  REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
  REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
  REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list");
  REACT_MEMO_TYPE = Symbol.for("react.memo");
  REACT_LAZY_TYPE = Symbol.for("react.lazy");
  Symbol.for("react.scope");
  REACT_ACTIVITY_TYPE = Symbol.for("react.activity");
  Symbol.for("react.legacy_hidden");
  Symbol.for("react.tracing_marker");
  REACT_MEMO_CACHE_SENTINEL = Symbol.for("react.memo_cache_sentinel");
  Symbol.for("react.view_transition");
  MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
  REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference");
  isArrayImpl = Array.isArray;
  ReactSharedInternals2 = React2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  ReactDOMSharedInternals = ReactDOM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  sharedNotPendingObject = {
    pending: false,
    data: null,
    method: null,
    action: null
  };
  valueStack = [];
  contextStackCursor = createCursor(null);
  contextFiberStackCursor = createCursor(null);
  rootInstanceStackCursor = createCursor(null);
  hostTransitionProviderCursor = createCursor(null);
  hasOwnProperty = Object.prototype.hasOwnProperty;
  scheduleCallback$3 = Scheduler.unstable_scheduleCallback;
  cancelCallback$1 = Scheduler.unstable_cancelCallback;
  shouldYield = Scheduler.unstable_shouldYield;
  requestPaint = Scheduler.unstable_requestPaint;
  now = Scheduler.unstable_now;
  getCurrentPriorityLevel = Scheduler.unstable_getCurrentPriorityLevel;
  ImmediatePriority = Scheduler.unstable_ImmediatePriority;
  UserBlockingPriority = Scheduler.unstable_UserBlockingPriority;
  NormalPriority$1 = Scheduler.unstable_NormalPriority;
  LowPriority = Scheduler.unstable_LowPriority;
  IdlePriority = Scheduler.unstable_IdlePriority;
  log$1 = Scheduler.log;
  unstable_setDisableYieldValue2 = Scheduler.unstable_setDisableYieldValue;
  clz32 = Math.clz32 ? Math.clz32 : clz32Fallback;
  log2 = Math.log;
  LN2 = Math.LN2;
  randomKey = Math.random().toString(36).slice(2);
  internalInstanceKey = "__reactFiber$" + randomKey;
  internalPropsKey = "__reactProps$" + randomKey;
  internalContainerInstanceKey = "__reactContainer$" + randomKey;
  internalEventHandlersKey = "__reactEvents$" + randomKey;
  internalEventHandlerListenersKey = "__reactListeners$" + randomKey;
  internalEventHandlesSetKey = "__reactHandles$" + randomKey;
  internalRootNodeResourcesKey = "__reactResources$" + randomKey;
  internalHoistableMarker = "__reactMarker$" + randomKey;
  allNativeEvents = new Set;
  registrationNameDependencies = {};
  VALID_ATTRIBUTE_NAME_REGEX = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$");
  illegalAttributeNameCache = {};
  validatedAttributeNameCache = {};
  escapeSelectorAttributeValueInsideDoubleQuotesRegex = /[\n"\\]/g;
  unitlessNumbers = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));
  aliases = new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]);
  isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  canUseDOM = !(typeof window === "undefined" || typeof window.document === "undefined" || typeof window.document.createElement === "undefined");
  if (canUseDOM)
    try {
      options = {};
      Object.defineProperty(options, "passive", {
        get: function() {
          passiveBrowserEventsSupported = true;
        }
      });
      window.addEventListener("test", options, options);
      window.removeEventListener("test", options, options);
    } catch (e) {
      passiveBrowserEventsSupported = false;
    }
  EventInterface = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(event) {
      return event.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  };
  SyntheticEvent = createSyntheticEvent(EventInterface);
  UIEventInterface = assign({}, EventInterface, { view: 0, detail: 0 });
  SyntheticUIEvent = createSyntheticEvent(UIEventInterface);
  MouseEventInterface = assign({}, UIEventInterface, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: getEventModifierState,
    button: 0,
    buttons: 0,
    relatedTarget: function(event) {
      return event.relatedTarget === undefined ? event.fromElement === event.srcElement ? event.toElement : event.fromElement : event.relatedTarget;
    },
    movementX: function(event) {
      if ("movementX" in event)
        return event.movementX;
      event !== lastMouseEvent && (lastMouseEvent && event.type === "mousemove" ? (lastMovementX = event.screenX - lastMouseEvent.screenX, lastMovementY = event.screenY - lastMouseEvent.screenY) : lastMovementY = lastMovementX = 0, lastMouseEvent = event);
      return lastMovementX;
    },
    movementY: function(event) {
      return "movementY" in event ? event.movementY : lastMovementY;
    }
  });
  SyntheticMouseEvent = createSyntheticEvent(MouseEventInterface);
  DragEventInterface = assign({}, MouseEventInterface, { dataTransfer: 0 });
  SyntheticDragEvent = createSyntheticEvent(DragEventInterface);
  FocusEventInterface = assign({}, UIEventInterface, { relatedTarget: 0 });
  SyntheticFocusEvent = createSyntheticEvent(FocusEventInterface);
  AnimationEventInterface = assign({}, EventInterface, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  });
  SyntheticAnimationEvent = createSyntheticEvent(AnimationEventInterface);
  ClipboardEventInterface = assign({}, EventInterface, {
    clipboardData: function(event) {
      return "clipboardData" in event ? event.clipboardData : window.clipboardData;
    }
  });
  SyntheticClipboardEvent = createSyntheticEvent(ClipboardEventInterface);
  CompositionEventInterface = assign({}, EventInterface, { data: 0 });
  SyntheticCompositionEvent = createSyntheticEvent(CompositionEventInterface);
  normalizeKey = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  };
  translateToKey = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  };
  modifierKeyToProp = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  KeyboardEventInterface = assign({}, UIEventInterface, {
    key: function(nativeEvent) {
      if (nativeEvent.key) {
        var key = normalizeKey[nativeEvent.key] || nativeEvent.key;
        if (key !== "Unidentified")
          return key;
      }
      return nativeEvent.type === "keypress" ? (nativeEvent = getEventCharCode(nativeEvent), nativeEvent === 13 ? "Enter" : String.fromCharCode(nativeEvent)) : nativeEvent.type === "keydown" || nativeEvent.type === "keyup" ? translateToKey[nativeEvent.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: getEventModifierState,
    charCode: function(event) {
      return event.type === "keypress" ? getEventCharCode(event) : 0;
    },
    keyCode: function(event) {
      return event.type === "keydown" || event.type === "keyup" ? event.keyCode : 0;
    },
    which: function(event) {
      return event.type === "keypress" ? getEventCharCode(event) : event.type === "keydown" || event.type === "keyup" ? event.keyCode : 0;
    }
  });
  SyntheticKeyboardEvent = createSyntheticEvent(KeyboardEventInterface);
  PointerEventInterface = assign({}, MouseEventInterface, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  });
  SyntheticPointerEvent = createSyntheticEvent(PointerEventInterface);
  TouchEventInterface = assign({}, UIEventInterface, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: getEventModifierState
  });
  SyntheticTouchEvent = createSyntheticEvent(TouchEventInterface);
  TransitionEventInterface = assign({}, EventInterface, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  });
  SyntheticTransitionEvent = createSyntheticEvent(TransitionEventInterface);
  WheelEventInterface = assign({}, MouseEventInterface, {
    deltaX: function(event) {
      return "deltaX" in event ? event.deltaX : ("wheelDeltaX" in event) ? -event.wheelDeltaX : 0;
    },
    deltaY: function(event) {
      return "deltaY" in event ? event.deltaY : ("wheelDeltaY" in event) ? -event.wheelDeltaY : ("wheelDelta" in event) ? -event.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  });
  SyntheticWheelEvent = createSyntheticEvent(WheelEventInterface);
  ToggleEventInterface = assign({}, EventInterface, {
    newState: 0,
    oldState: 0
  });
  SyntheticToggleEvent = createSyntheticEvent(ToggleEventInterface);
  END_KEYCODES = [9, 13, 27, 32];
  canUseCompositionEvent = canUseDOM && "CompositionEvent" in window;
  canUseDOM && "documentMode" in document && (documentMode = document.documentMode);
  canUseTextInputEvent = canUseDOM && "TextEvent" in window && !documentMode;
  useFallbackCompositionData = canUseDOM && (!canUseCompositionEvent || documentMode && 8 < documentMode && 11 >= documentMode);
  SPACEBAR_CHAR = String.fromCharCode(32);
  supportedInputTypes = {
    color: true,
    date: true,
    datetime: true,
    "datetime-local": true,
    email: true,
    month: true,
    number: true,
    password: true,
    range: true,
    search: true,
    tel: true,
    text: true,
    time: true,
    url: true,
    week: true
  };
  if (canUseDOM) {
    if (canUseDOM) {
      isSupported$jscomp$inline_427 = "oninput" in document;
      if (!isSupported$jscomp$inline_427) {
        element$jscomp$inline_428 = document.createElement("div");
        element$jscomp$inline_428.setAttribute("oninput", "return;");
        isSupported$jscomp$inline_427 = typeof element$jscomp$inline_428.oninput === "function";
      }
      JSCompiler_inline_result$jscomp$286 = isSupported$jscomp$inline_427;
    } else
      JSCompiler_inline_result$jscomp$286 = false;
    isInputEventSupported = JSCompiler_inline_result$jscomp$286 && (!document.documentMode || 9 < document.documentMode);
  }
  objectIs = typeof Object.is === "function" ? Object.is : is;
  skipSelectionChangeEvent = canUseDOM && "documentMode" in document && 11 >= document.documentMode;
  vendorPrefixes = {
    animationend: makePrefixMap("Animation", "AnimationEnd"),
    animationiteration: makePrefixMap("Animation", "AnimationIteration"),
    animationstart: makePrefixMap("Animation", "AnimationStart"),
    transitionrun: makePrefixMap("Transition", "TransitionRun"),
    transitionstart: makePrefixMap("Transition", "TransitionStart"),
    transitioncancel: makePrefixMap("Transition", "TransitionCancel"),
    transitionend: makePrefixMap("Transition", "TransitionEnd")
  };
  prefixedEventNames = {};
  style = {};
  canUseDOM && (style = document.createElement("div").style, ("AnimationEvent" in window) || (delete vendorPrefixes.animationend.animation, delete vendorPrefixes.animationiteration.animation, delete vendorPrefixes.animationstart.animation), ("TransitionEvent" in window) || delete vendorPrefixes.transitionend.transition);
  ANIMATION_END = getVendorPrefixedEventName("animationend");
  ANIMATION_ITERATION = getVendorPrefixedEventName("animationiteration");
  ANIMATION_START = getVendorPrefixedEventName("animationstart");
  TRANSITION_RUN = getVendorPrefixedEventName("transitionrun");
  TRANSITION_START = getVendorPrefixedEventName("transitionstart");
  TRANSITION_CANCEL = getVendorPrefixedEventName("transitioncancel");
  TRANSITION_END = getVendorPrefixedEventName("transitionend");
  topLevelEventsToReactNames = new Map;
  simpleEventPluginEvents = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  simpleEventPluginEvents.push("scrollEnd");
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
  concurrentQueues = [];
  emptyContextObject = {};
  CapturedStacks = new WeakMap;
  forkStack = [];
  idStack = [];
  HydrationMismatchException = Error(formatProdErrorMessage2(519));
  valueCursor = createCursor(null);
  AbortControllerLocal = typeof AbortController !== "undefined" ? AbortController : function() {
    var listeners = [], signal = this.signal = {
      aborted: false,
      addEventListener: function(type, listener) {
        listeners.push(listener);
      }
    };
    this.abort = function() {
      signal.aborted = true;
      listeners.forEach(function(listener) {
        return listener();
      });
    };
  };
  scheduleCallback$2 = Scheduler.unstable_scheduleCallback;
  NormalPriority = Scheduler.unstable_NormalPriority;
  CacheContext = {
    $$typeof: REACT_CONTEXT_TYPE,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  prevOnStartTransitionFinish = ReactSharedInternals2.S;
  ReactSharedInternals2.S = function(transition, returnValue) {
    globalMostRecentTransitionTime = now();
    typeof returnValue === "object" && returnValue !== null && typeof returnValue.then === "function" && entangleAsyncAction(transition, returnValue);
    prevOnStartTransitionFinish !== null && prevOnStartTransitionFinish(transition, returnValue);
  };
  resumedCache = createCursor(null);
  SuspenseException = Error(formatProdErrorMessage2(460));
  SuspenseyCommitException = Error(formatProdErrorMessage2(474));
  SuspenseActionException = Error(formatProdErrorMessage2(542));
  noopSuspenseyCommitThenable = { then: function() {} };
  reconcileChildFibers = createChildReconciler(true);
  mountChildFibers = createChildReconciler(false);
  currentTreeHiddenStackCursor = createCursor(null);
  prevEntangledRenderLanesCursor = createCursor(0);
  suspenseHandlerStackCursor = createCursor(null);
  suspenseStackCursor = createCursor(0);
  ContextOnlyDispatcher = {
    readContext,
    use,
    useCallback: throwInvalidHookError,
    useContext: throwInvalidHookError,
    useEffect: throwInvalidHookError,
    useImperativeHandle: throwInvalidHookError,
    useLayoutEffect: throwInvalidHookError,
    useInsertionEffect: throwInvalidHookError,
    useMemo: throwInvalidHookError,
    useReducer: throwInvalidHookError,
    useRef: throwInvalidHookError,
    useState: throwInvalidHookError,
    useDebugValue: throwInvalidHookError,
    useDeferredValue: throwInvalidHookError,
    useTransition: throwInvalidHookError,
    useSyncExternalStore: throwInvalidHookError,
    useId: throwInvalidHookError,
    useHostTransitionStatus: throwInvalidHookError,
    useFormState: throwInvalidHookError,
    useActionState: throwInvalidHookError,
    useOptimistic: throwInvalidHookError,
    useMemoCache: throwInvalidHookError,
    useCacheRefresh: throwInvalidHookError
  };
  ContextOnlyDispatcher.useEffectEvent = throwInvalidHookError;
  HooksDispatcherOnMount = {
    readContext,
    use,
    useCallback: function(callback, deps) {
      mountWorkInProgressHook().memoizedState = [
        callback,
        deps === undefined ? null : deps
      ];
      return callback;
    },
    useContext: readContext,
    useEffect: mountEffect,
    useImperativeHandle: function(ref, create, deps) {
      deps = deps !== null && deps !== undefined ? deps.concat([ref]) : null;
      mountEffectImpl(4194308, 4, imperativeHandleEffect.bind(null, create, ref), deps);
    },
    useLayoutEffect: function(create, deps) {
      return mountEffectImpl(4194308, 4, create, deps);
    },
    useInsertionEffect: function(create, deps) {
      mountEffectImpl(4, 2, create, deps);
    },
    useMemo: function(nextCreate, deps) {
      var hook = mountWorkInProgressHook();
      deps = deps === undefined ? null : deps;
      var nextValue = nextCreate();
      if (shouldDoubleInvokeUserFnsInHooksDEV) {
        setIsStrictModeForDevtools(true);
        try {
          nextCreate();
        } finally {
          setIsStrictModeForDevtools(false);
        }
      }
      hook.memoizedState = [nextValue, deps];
      return nextValue;
    },
    useReducer: function(reducer, initialArg, init) {
      var hook = mountWorkInProgressHook();
      if (init !== undefined) {
        var initialState = init(initialArg);
        if (shouldDoubleInvokeUserFnsInHooksDEV) {
          setIsStrictModeForDevtools(true);
          try {
            init(initialArg);
          } finally {
            setIsStrictModeForDevtools(false);
          }
        }
      } else
        initialState = initialArg;
      hook.memoizedState = hook.baseState = initialState;
      reducer = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: reducer,
        lastRenderedState: initialState
      };
      hook.queue = reducer;
      reducer = reducer.dispatch = dispatchReducerAction.bind(null, currentlyRenderingFiber, reducer);
      return [hook.memoizedState, reducer];
    },
    useRef: function(initialValue) {
      var hook = mountWorkInProgressHook();
      initialValue = { current: initialValue };
      return hook.memoizedState = initialValue;
    },
    useState: function(initialState) {
      initialState = mountStateImpl(initialState);
      var queue = initialState.queue, dispatch = dispatchSetState.bind(null, currentlyRenderingFiber, queue);
      queue.dispatch = dispatch;
      return [initialState.memoizedState, dispatch];
    },
    useDebugValue: mountDebugValue,
    useDeferredValue: function(value, initialValue) {
      var hook = mountWorkInProgressHook();
      return mountDeferredValueImpl(hook, value, initialValue);
    },
    useTransition: function() {
      var stateHook = mountStateImpl(false);
      stateHook = startTransition.bind(null, currentlyRenderingFiber, stateHook.queue, true, false);
      mountWorkInProgressHook().memoizedState = stateHook;
      return [false, stateHook];
    },
    useSyncExternalStore: function(subscribe, getSnapshot, getServerSnapshot) {
      var fiber = currentlyRenderingFiber, hook = mountWorkInProgressHook();
      if (isHydrating) {
        if (getServerSnapshot === undefined)
          throw Error(formatProdErrorMessage2(407));
        getServerSnapshot = getServerSnapshot();
      } else {
        getServerSnapshot = getSnapshot();
        if (workInProgressRoot === null)
          throw Error(formatProdErrorMessage2(349));
        (workInProgressRootRenderLanes & 127) !== 0 || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
      }
      hook.memoizedState = getServerSnapshot;
      var inst = { value: getServerSnapshot, getSnapshot };
      hook.queue = inst;
      mountEffect(subscribeToStore.bind(null, fiber, inst, subscribe), [
        subscribe
      ]);
      fiber.flags |= 2048;
      pushSimpleEffect(9, { destroy: undefined }, updateStoreInstance.bind(null, fiber, inst, getServerSnapshot, getSnapshot), null);
      return getServerSnapshot;
    },
    useId: function() {
      var hook = mountWorkInProgressHook(), identifierPrefix = workInProgressRoot.identifierPrefix;
      if (isHydrating) {
        var JSCompiler_inline_result = treeContextOverflow;
        var idWithLeadingBit = treeContextId;
        JSCompiler_inline_result = (idWithLeadingBit & ~(1 << 32 - clz32(idWithLeadingBit) - 1)).toString(32) + JSCompiler_inline_result;
        identifierPrefix = "_" + identifierPrefix + "R_" + JSCompiler_inline_result;
        JSCompiler_inline_result = localIdCounter++;
        0 < JSCompiler_inline_result && (identifierPrefix += "H" + JSCompiler_inline_result.toString(32));
        identifierPrefix += "_";
      } else
        JSCompiler_inline_result = globalClientIdCounter++, identifierPrefix = "_" + identifierPrefix + "r_" + JSCompiler_inline_result.toString(32) + "_";
      return hook.memoizedState = identifierPrefix;
    },
    useHostTransitionStatus,
    useFormState: mountActionState,
    useActionState: mountActionState,
    useOptimistic: function(passthrough) {
      var hook = mountWorkInProgressHook();
      hook.memoizedState = hook.baseState = passthrough;
      var queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      hook.queue = queue;
      hook = dispatchOptimisticSetState.bind(null, currentlyRenderingFiber, true, queue);
      queue.dispatch = hook;
      return [passthrough, hook];
    },
    useMemoCache,
    useCacheRefresh: function() {
      return mountWorkInProgressHook().memoizedState = refreshCache.bind(null, currentlyRenderingFiber);
    },
    useEffectEvent: function(callback) {
      var hook = mountWorkInProgressHook(), ref = { impl: callback };
      hook.memoizedState = ref;
      return function() {
        if ((executionContext & 2) !== 0)
          throw Error(formatProdErrorMessage2(440));
        return ref.impl.apply(undefined, arguments);
      };
    }
  };
  HooksDispatcherOnUpdate = {
    readContext,
    use,
    useCallback: updateCallback,
    useContext: readContext,
    useEffect: updateEffect,
    useImperativeHandle: updateImperativeHandle,
    useInsertionEffect: updateInsertionEffect,
    useLayoutEffect: updateLayoutEffect,
    useMemo: updateMemo,
    useReducer: updateReducer,
    useRef: updateRef,
    useState: function() {
      return updateReducer(basicStateReducer);
    },
    useDebugValue: mountDebugValue,
    useDeferredValue: function(value, initialValue) {
      var hook = updateWorkInProgressHook();
      return updateDeferredValueImpl(hook, currentHook.memoizedState, value, initialValue);
    },
    useTransition: function() {
      var booleanOrThenable = updateReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
      return [
        typeof booleanOrThenable === "boolean" ? booleanOrThenable : useThenable(booleanOrThenable),
        start
      ];
    },
    useSyncExternalStore: updateSyncExternalStore,
    useId: updateId,
    useHostTransitionStatus,
    useFormState: updateActionState,
    useActionState: updateActionState,
    useOptimistic: function(passthrough, reducer) {
      var hook = updateWorkInProgressHook();
      return updateOptimisticImpl(hook, currentHook, passthrough, reducer);
    },
    useMemoCache,
    useCacheRefresh: updateRefresh
  };
  HooksDispatcherOnUpdate.useEffectEvent = updateEvent;
  HooksDispatcherOnRerender = {
    readContext,
    use,
    useCallback: updateCallback,
    useContext: readContext,
    useEffect: updateEffect,
    useImperativeHandle: updateImperativeHandle,
    useInsertionEffect: updateInsertionEffect,
    useLayoutEffect: updateLayoutEffect,
    useMemo: updateMemo,
    useReducer: rerenderReducer,
    useRef: updateRef,
    useState: function() {
      return rerenderReducer(basicStateReducer);
    },
    useDebugValue: mountDebugValue,
    useDeferredValue: function(value, initialValue) {
      var hook = updateWorkInProgressHook();
      return currentHook === null ? mountDeferredValueImpl(hook, value, initialValue) : updateDeferredValueImpl(hook, currentHook.memoizedState, value, initialValue);
    },
    useTransition: function() {
      var booleanOrThenable = rerenderReducer(basicStateReducer)[0], start = updateWorkInProgressHook().memoizedState;
      return [
        typeof booleanOrThenable === "boolean" ? booleanOrThenable : useThenable(booleanOrThenable),
        start
      ];
    },
    useSyncExternalStore: updateSyncExternalStore,
    useId: updateId,
    useHostTransitionStatus,
    useFormState: rerenderActionState,
    useActionState: rerenderActionState,
    useOptimistic: function(passthrough, reducer) {
      var hook = updateWorkInProgressHook();
      if (currentHook !== null)
        return updateOptimisticImpl(hook, currentHook, passthrough, reducer);
      hook.baseState = passthrough;
      return [passthrough, hook.queue.dispatch];
    },
    useMemoCache,
    useCacheRefresh: updateRefresh
  };
  HooksDispatcherOnRerender.useEffectEvent = updateEvent;
  classComponentUpdater = {
    enqueueSetState: function(inst, payload, callback) {
      inst = inst._reactInternals;
      var lane = requestUpdateLane(), update = createUpdate(lane);
      update.payload = payload;
      callback !== undefined && callback !== null && (update.callback = callback);
      payload = enqueueUpdate(inst, update, lane);
      payload !== null && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
    },
    enqueueReplaceState: function(inst, payload, callback) {
      inst = inst._reactInternals;
      var lane = requestUpdateLane(), update = createUpdate(lane);
      update.tag = 1;
      update.payload = payload;
      callback !== undefined && callback !== null && (update.callback = callback);
      payload = enqueueUpdate(inst, update, lane);
      payload !== null && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
    },
    enqueueForceUpdate: function(inst, callback) {
      inst = inst._reactInternals;
      var lane = requestUpdateLane(), update = createUpdate(lane);
      update.tag = 2;
      callback !== undefined && callback !== null && (update.callback = callback);
      callback = enqueueUpdate(inst, update, lane);
      callback !== null && (scheduleUpdateOnFiber(callback, inst, lane), entangleTransitions(callback, inst, lane));
    }
  };
  SelectiveHydrationException = Error(formatProdErrorMessage2(461));
  SUSPENDED_MARKER = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  PossiblyWeakSet = typeof WeakSet === "function" ? WeakSet : Set;
  DefaultAsyncDispatcher = {
    getCacheForType: function(resourceType) {
      var cache = readContext(CacheContext), cacheForType = cache.data.get(resourceType);
      cacheForType === undefined && (cacheForType = resourceType(), cache.data.set(resourceType, cacheForType));
      return cacheForType;
    },
    cacheSignal: function() {
      return readContext(CacheContext).controller.signal;
    }
  };
  PossiblyWeakMap = typeof WeakMap === "function" ? WeakMap : Map;
  for (i$jscomp$inline_1577 = 0;i$jscomp$inline_1577 < simpleEventPluginEvents.length; i$jscomp$inline_1577++) {
    eventName$jscomp$inline_1578 = simpleEventPluginEvents[i$jscomp$inline_1577], domEventName$jscomp$inline_1579 = eventName$jscomp$inline_1578.toLowerCase(), capitalizedEvent$jscomp$inline_1580 = eventName$jscomp$inline_1578[0].toUpperCase() + eventName$jscomp$inline_1578.slice(1);
    registerSimpleEvent(domEventName$jscomp$inline_1579, "on" + capitalizedEvent$jscomp$inline_1580);
  }
  registerSimpleEvent(ANIMATION_END, "onAnimationEnd");
  registerSimpleEvent(ANIMATION_ITERATION, "onAnimationIteration");
  registerSimpleEvent(ANIMATION_START, "onAnimationStart");
  registerSimpleEvent("dblclick", "onDoubleClick");
  registerSimpleEvent("focusin", "onFocus");
  registerSimpleEvent("focusout", "onBlur");
  registerSimpleEvent(TRANSITION_RUN, "onTransitionRun");
  registerSimpleEvent(TRANSITION_START, "onTransitionStart");
  registerSimpleEvent(TRANSITION_CANCEL, "onTransitionCancel");
  registerSimpleEvent(TRANSITION_END, "onTransitionEnd");
  registerDirectEvent("onMouseEnter", ["mouseout", "mouseover"]);
  registerDirectEvent("onMouseLeave", ["mouseout", "mouseover"]);
  registerDirectEvent("onPointerEnter", ["pointerout", "pointerover"]);
  registerDirectEvent("onPointerLeave", ["pointerout", "pointerover"]);
  registerTwoPhaseEvent("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
  registerTwoPhaseEvent("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
  registerTwoPhaseEvent("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]);
  registerTwoPhaseEvent("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
  registerTwoPhaseEvent("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
  registerTwoPhaseEvent("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  mediaEventTypes = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
  nonDelegatedEvents = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mediaEventTypes));
  listeningMarker = "_reactListening" + Math.random().toString(36).slice(2);
  NORMALIZE_NEWLINES_REGEX = /\r\n?/g;
  NORMALIZE_NULL_AND_REPLACEMENT_REGEX = /\u0000|\uFFFD/g;
  scheduleTimeout = typeof setTimeout === "function" ? setTimeout : undefined;
  cancelTimeout = typeof clearTimeout === "function" ? clearTimeout : undefined;
  localPromise = typeof Promise === "function" ? Promise : undefined;
  scheduleMicrotask = typeof queueMicrotask === "function" ? queueMicrotask : typeof localPromise !== "undefined" ? function(callback) {
    return localPromise.resolve(null).then(callback).catch(handleErrorInNextTick);
  } : scheduleTimeout;
  preloadPropsMap = new Map;
  preconnectsSet = new Set;
  previousDispatcher = ReactDOMSharedInternals.d;
  ReactDOMSharedInternals.d = {
    f: flushSyncWork,
    r: requestFormReset,
    D: prefetchDNS,
    C: preconnect,
    L: preload,
    m: preloadModule,
    X: preinitScript,
    S: preinitStyle,
    M: preinitModuleScript
  };
  globalDocument = typeof document === "undefined" ? null : document;
  HostTransitionContext = {
    $$typeof: REACT_CONTEXT_TYPE,
    Provider: null,
    Consumer: null,
    _currentValue: sharedNotPendingObject,
    _currentValue2: sharedNotPendingObject,
    _threadCount: 0
  };
  queuedPointers = new Map;
  queuedPointerCaptures = new Map;
  queuedExplicitHydrationTargets = [];
  discreteReplayableEvents = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");
  ReactDOMHydrationRoot.prototype.render = ReactDOMRoot.prototype.render = function(children) {
    var root = this._internalRoot;
    if (root === null)
      throw Error(formatProdErrorMessage2(409));
    var current = root.current, lane = requestUpdateLane();
    updateContainerImpl(current, lane, children, root, null, null);
  };
  ReactDOMHydrationRoot.prototype.unmount = ReactDOMRoot.prototype.unmount = function() {
    var root = this._internalRoot;
    if (root !== null) {
      this._internalRoot = null;
      var container = root.containerInfo;
      updateContainerImpl(root.current, 2, null, root, null, null);
      flushSyncWork$1();
      container[internalContainerInstanceKey] = null;
    }
  };
  ReactDOMHydrationRoot.prototype.unstable_scheduleHydration = function(target) {
    if (target) {
      var updatePriority = resolveUpdatePriority();
      target = { blockedOn: null, target, priority: updatePriority };
      for (var i = 0;i < queuedExplicitHydrationTargets.length && updatePriority !== 0 && updatePriority < queuedExplicitHydrationTargets[i].priority; i++)
        ;
      queuedExplicitHydrationTargets.splice(i, 0, target);
      i === 0 && attemptExplicitHydrationTarget(target);
    }
  };
  isomorphicReactPackageVersion$jscomp$inline_1840 = React2.version;
  if (isomorphicReactPackageVersion$jscomp$inline_1840 !== "19.2.5")
    throw Error(formatProdErrorMessage2(527, isomorphicReactPackageVersion$jscomp$inline_1840, "19.2.5"));
  ReactDOMSharedInternals.findDOMNode = function(componentOrElement) {
    var fiber = componentOrElement._reactInternals;
    if (fiber === undefined) {
      if (typeof componentOrElement.render === "function")
        throw Error(formatProdErrorMessage2(188));
      componentOrElement = Object.keys(componentOrElement).join(",");
      throw Error(formatProdErrorMessage2(268, componentOrElement));
    }
    componentOrElement = findCurrentFiberUsingSlowPath(fiber);
    componentOrElement = componentOrElement !== null ? findCurrentHostFiberImpl(componentOrElement) : null;
    componentOrElement = componentOrElement === null ? null : componentOrElement.stateNode;
    return componentOrElement;
  };
  internals$jscomp$inline_2347 = {
    bundleType: 0,
    version: "19.2.5",
    rendererPackageName: "react-dom",
    currentDispatcherRef: ReactSharedInternals2,
    reconcilerVersion: "19.2.5"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined") {
    hook$jscomp$inline_2348 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!hook$jscomp$inline_2348.isDisabled && hook$jscomp$inline_2348.supportsFiber)
      try {
        rendererID = hook$jscomp$inline_2348.inject(internals$jscomp$inline_2347), injectedHook = hook$jscomp$inline_2348;
      } catch (err) {}
  }
});

// ../../../../ts-spaces/financas-v2/node_modules/react-dom/client.js
var require_client = __commonJS(function(exports, module) {
  init_react_dom_client_production();
  function checkDCE() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
      return;
    }
    if (false) {}
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
    } catch (err) {
      console.error(err);
    }
  }
  if (true) {
    checkDCE();
    module.exports = exports_react_dom_client_production;
  }
});

// src/main.tsx
var import_react2 = __toESM(require_react());
var import_client = __toESM(require_client());

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/infiniteQueryBehavior.js
function infiniteQueryBehavior(pages) {
  return {
    onFetch: (context, query) => {
      const options = context.options;
      const direction = context.fetchOptions?.meta?.fetchMore?.direction;
      const oldPages = context.state.data?.pages || [];
      const oldPageParams = context.state.data?.pageParams || [];
      let result = { pages: [], pageParams: [] };
      let currentPage = 0;
      const fetchFn = async () => {
        let cancelled = false;
        const addSignalProperty = (object) => {
          addConsumeAwareSignal(object, () => context.signal, () => cancelled = true);
        };
        const queryFn = ensureQueryFn(context.options, context.fetchOptions);
        const fetchPage = async (data, param, previous) => {
          if (cancelled) {
            return Promise.reject(context.signal.reason);
          }
          if (param == null && data.pages.length) {
            return Promise.resolve(data);
          }
          const createQueryFnContext = () => {
            const queryFnContext2 = {
              client: context.client,
              queryKey: context.queryKey,
              pageParam: param,
              direction: previous ? "backward" : "forward",
              meta: context.options.meta
            };
            addSignalProperty(queryFnContext2);
            return queryFnContext2;
          };
          const queryFnContext = createQueryFnContext();
          const page = await queryFn(queryFnContext);
          const { maxPages } = context.options;
          const addTo = previous ? addToStart : addToEnd;
          return {
            pages: addTo(data.pages, page, maxPages),
            pageParams: addTo(data.pageParams, param, maxPages)
          };
        };
        if (direction && oldPages.length) {
          const previous = direction === "backward";
          const pageParamFn = previous ? getPreviousPageParam : getNextPageParam;
          const oldData = {
            pages: oldPages,
            pageParams: oldPageParams
          };
          const param = pageParamFn(options, oldData);
          result = await fetchPage(oldData, param, previous);
        } else {
          const remainingPages = pages ?? oldPages.length;
          do {
            const param = currentPage === 0 ? oldPageParams[0] ?? options.initialPageParam : getNextPageParam(options, result);
            if (currentPage > 0 && param == null) {
              break;
            }
            result = await fetchPage(result, param);
            currentPage++;
          } while (currentPage < remainingPages);
        }
        return result;
      };
      if (context.options.persister) {
        context.fetchFn = () => {
          return context.options.persister?.(fetchFn, {
            client: context.client,
            queryKey: context.queryKey,
            meta: context.options.meta,
            signal: context.signal
          }, query);
        };
      } else {
        context.fetchFn = fetchFn;
      }
    }
  };
}
function getNextPageParam(options, { pages, pageParams }) {
  const lastIndex = pages.length - 1;
  return pages.length > 0 ? options.getNextPageParam(pages[lastIndex], pages, pageParams[lastIndex], pageParams) : undefined;
}
function getPreviousPageParam(options, { pages, pageParams }) {
  return pages.length > 0 ? options.getPreviousPageParam?.(pages[0], pages, pageParams[0], pageParams) : undefined;
}

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/query.js
var Query = class extends Removable {
  #queryType;
  #initialState;
  #revertState;
  #cache;
  #client;
  #retryer;
  #defaultOptions;
  #abortSignalConsumed;
  constructor(config) {
    super();
    this.#abortSignalConsumed = false;
    this.#defaultOptions = config.defaultOptions;
    this.setOptions(config.options);
    this.observers = [];
    this.#client = config.client;
    this.#cache = this.#client.getQueryCache();
    this.queryKey = config.queryKey;
    this.queryHash = config.queryHash;
    this.#initialState = getDefaultState(this.options);
    this.state = config.state ?? this.#initialState;
    this.scheduleGc();
  }
  get meta() {
    return this.options.meta;
  }
  get queryType() {
    return this.#queryType;
  }
  get promise() {
    return this.#retryer?.promise;
  }
  setOptions(options) {
    this.options = { ...this.#defaultOptions, ...options };
    if (options?._type) {
      this.#queryType = options._type;
    }
    this.updateGcTime(this.options.gcTime);
    if (this.state && this.state.data === undefined) {
      const defaultState = getDefaultState(this.options);
      if (defaultState.data !== undefined) {
        this.setState(successState(defaultState.data, defaultState.dataUpdatedAt));
        this.#initialState = defaultState;
      }
    }
  }
  optionalRemove() {
    if (!this.observers.length && this.state.fetchStatus === "idle") {
      this.#cache.remove(this);
    }
  }
  setData(newData, options) {
    const data = replaceData(this.state.data, newData, this.options);
    this.#dispatch({
      data,
      type: "success",
      dataUpdatedAt: options?.updatedAt,
      manual: options?.manual
    });
    return data;
  }
  setState(state) {
    this.#dispatch({ type: "setState", state });
  }
  cancel(options) {
    const promise = this.#retryer?.promise;
    this.#retryer?.cancel(options);
    return promise ? promise.then(noop).catch(noop) : Promise.resolve();
  }
  destroy() {
    super.destroy();
    this.cancel({ silent: true });
  }
  get resetState() {
    return this.#initialState;
  }
  reset() {
    this.destroy();
    this.setState(this.resetState);
  }
  isActive() {
    return this.observers.some((observer) => resolveQueryBoolean(observer.options.enabled, this) !== false);
  }
  isDisabled() {
    if (this.getObserversCount() > 0) {
      return !this.isActive();
    }
    return this.options.queryFn === skipToken || !this.isFetched();
  }
  isFetched() {
    return this.state.dataUpdateCount + this.state.errorUpdateCount > 0;
  }
  isStatic() {
    if (this.getObserversCount() > 0) {
      return this.observers.some((observer) => resolveStaleTime(observer.options.staleTime, this) === "static");
    }
    return false;
  }
  isStale() {
    if (this.getObserversCount() > 0) {
      return this.observers.some((observer) => observer.getCurrentResult().isStale);
    }
    return this.state.data === undefined || this.state.isInvalidated;
  }
  isStaleByTime(staleTime = 0) {
    if (this.state.data === undefined) {
      return true;
    }
    if (staleTime === "static") {
      return false;
    }
    if (this.state.isInvalidated) {
      return true;
    }
    return !timeUntilStale(this.state.dataUpdatedAt, staleTime);
  }
  onFocus() {
    const observer = this.observers.find((x) => x.shouldFetchOnWindowFocus());
    observer?.refetch({ cancelRefetch: false });
    this.#retryer?.continue();
  }
  onOnline() {
    const observer = this.observers.find((x) => x.shouldFetchOnReconnect());
    observer?.refetch({ cancelRefetch: false });
    this.#retryer?.continue();
  }
  addObserver(observer) {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
      this.clearGcTimeout();
      this.#cache.notify({ type: "observerAdded", query: this, observer });
    }
  }
  removeObserver(observer) {
    if (this.observers.includes(observer)) {
      this.observers = this.observers.filter((x) => x !== observer);
      if (!this.observers.length) {
        if (this.#retryer) {
          if (this.#abortSignalConsumed || this.#isInitialPausedFetch()) {
            this.#retryer.cancel({ revert: true });
          } else {
            this.#retryer.cancelRetry();
          }
        }
        this.scheduleGc();
      }
      this.#cache.notify({ type: "observerRemoved", query: this, observer });
    }
  }
  getObserversCount() {
    return this.observers.length;
  }
  #isInitialPausedFetch() {
    return this.state.fetchStatus === "paused" && this.state.status === "pending";
  }
  invalidate() {
    if (!this.state.isInvalidated) {
      this.#dispatch({ type: "invalidate" });
    }
  }
  async fetch(options, fetchOptions) {
    if (this.state.fetchStatus !== "idle" && this.#retryer?.status() !== "rejected") {
      if (this.state.data !== undefined && fetchOptions?.cancelRefetch) {
        this.cancel({ silent: true });
      } else if (this.#retryer) {
        this.#retryer.continueRetry();
        return this.#retryer.promise;
      }
    }
    if (options) {
      this.setOptions(options);
    }
    if (!this.options.queryFn) {
      const observer = this.observers.find((x) => x.options.queryFn);
      if (observer) {
        this.setOptions(observer.options);
      }
    }
    if (false) {}
    const abortController = new AbortController;
    const addSignalProperty = (object) => {
      Object.defineProperty(object, "signal", {
        enumerable: true,
        get: () => {
          this.#abortSignalConsumed = true;
          return abortController.signal;
        }
      });
    };
    const fetchFn = () => {
      const queryFn = ensureQueryFn(this.options, fetchOptions);
      const createQueryFnContext = () => {
        const queryFnContext2 = {
          client: this.#client,
          queryKey: this.queryKey,
          meta: this.meta
        };
        addSignalProperty(queryFnContext2);
        return queryFnContext2;
      };
      const queryFnContext = createQueryFnContext();
      this.#abortSignalConsumed = false;
      if (this.options.persister) {
        return this.options.persister(queryFn, queryFnContext, this);
      }
      return queryFn(queryFnContext);
    };
    const createFetchContext = () => {
      const context2 = {
        fetchOptions,
        options: this.options,
        queryKey: this.queryKey,
        client: this.#client,
        state: this.state,
        fetchFn
      };
      addSignalProperty(context2);
      return context2;
    };
    const context = createFetchContext();
    const behavior = this.#queryType === "infinite" ? infiniteQueryBehavior(this.options.pages) : this.options.behavior;
    behavior?.onFetch(context, this);
    this.#revertState = this.state;
    if (this.state.fetchStatus === "idle" || this.state.fetchMeta !== context.fetchOptions?.meta) {
      this.#dispatch({ type: "fetch", meta: context.fetchOptions?.meta });
    }
    this.#retryer = createRetryer({
      initialPromise: fetchOptions?.initialPromise,
      fn: context.fetchFn,
      onCancel: (error) => {
        if (error instanceof CancelledError && error.revert) {
          this.setState({
            ...this.#revertState,
            fetchStatus: "idle"
          });
        }
        abortController.abort();
      },
      onFail: (failureCount, error) => {
        this.#dispatch({ type: "failed", failureCount, error });
      },
      onPause: () => {
        this.#dispatch({ type: "pause" });
      },
      onContinue: () => {
        this.#dispatch({ type: "continue" });
      },
      retry: context.options.retry,
      retryDelay: context.options.retryDelay,
      networkMode: context.options.networkMode,
      canRun: () => true
    });
    try {
      const data = await this.#retryer.start();
      if (data === undefined) {
        if (false) {}
        throw new Error(`${this.queryHash} data is undefined`);
      }
      this.setData(data);
      this.#cache.config.onSuccess?.(data, this);
      this.#cache.config.onSettled?.(data, this.state.error, this);
      return data;
    } catch (error) {
      if (error instanceof CancelledError) {
        if (error.silent) {
          return this.#retryer.promise;
        } else if (error.revert) {
          if (this.state.data === undefined) {
            throw error;
          }
          return this.state.data;
        }
      }
      this.#dispatch({
        type: "error",
        error
      });
      this.#cache.config.onError?.(error, this);
      this.#cache.config.onSettled?.(this.state.data, error, this);
      throw error;
    } finally {
      this.scheduleGc();
    }
  }
  #dispatch(action) {
    const reducer = (state) => {
      switch (action.type) {
        case "failed":
          return {
            ...state,
            fetchFailureCount: action.failureCount,
            fetchFailureReason: action.error
          };
        case "pause":
          return {
            ...state,
            fetchStatus: "paused"
          };
        case "continue":
          return {
            ...state,
            fetchStatus: "fetching"
          };
        case "fetch":
          return {
            ...state,
            ...fetchState(state.data, this.options),
            fetchMeta: action.meta ?? null
          };
        case "success":
          const newState = {
            ...state,
            ...successState(action.data, action.dataUpdatedAt),
            dataUpdateCount: state.dataUpdateCount + 1,
            ...!action.manual && {
              fetchStatus: "idle",
              fetchFailureCount: 0,
              fetchFailureReason: null
            }
          };
          this.#revertState = action.manual ? newState : undefined;
          return newState;
        case "error":
          const error = action.error;
          return {
            ...state,
            error,
            errorUpdateCount: state.errorUpdateCount + 1,
            errorUpdatedAt: Date.now(),
            fetchFailureCount: state.fetchFailureCount + 1,
            fetchFailureReason: error,
            fetchStatus: "idle",
            status: "error",
            isInvalidated: true
          };
        case "invalidate":
          return {
            ...state,
            isInvalidated: true
          };
        case "setState":
          return {
            ...state,
            ...action.state
          };
      }
    };
    this.state = reducer(this.state);
    notifyManager.batch(() => {
      this.observers.forEach((observer) => {
        observer.onQueryUpdate();
      });
      this.#cache.notify({ query: this, type: "updated", action });
    });
  }
};
function fetchState(data, options) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: canFetch(options.networkMode) ? "fetching" : "paused",
    ...data === undefined && {
      error: null,
      status: "pending"
    }
  };
}
function successState(data, dataUpdatedAt) {
  return {
    data,
    dataUpdatedAt: dataUpdatedAt ?? Date.now(),
    error: null,
    isInvalidated: false,
    status: "success"
  };
}
function getDefaultState(options) {
  const data = typeof options.initialData === "function" ? options.initialData() : options.initialData;
  const hasData = data !== undefined;
  const initialDataUpdatedAt = hasData ? typeof options.initialDataUpdatedAt === "function" ? options.initialDataUpdatedAt() : options.initialDataUpdatedAt : 0;
  return {
    data,
    dataUpdateCount: 0,
    dataUpdatedAt: hasData ? initialDataUpdatedAt ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: false,
    status: hasData ? "success" : "pending",
    fetchStatus: "idle"
  };
}

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/queryObserver.js
var QueryObserver = class extends Subscribable {
  constructor(client, options) {
    super();
    this.options = options;
    this.#client = client;
    this.#selectError = null;
    this.#currentThenable = pendingThenable();
    this.bindMethods();
    this.setOptions(options);
  }
  #client;
  #currentQuery = undefined;
  #currentQueryInitialState = undefined;
  #currentResult = undefined;
  #currentResultState;
  #currentResultOptions;
  #currentThenable;
  #selectError;
  #selectFn;
  #selectResult;
  #lastQueryWithDefinedData;
  #staleTimeoutId;
  #refetchIntervalId;
  #currentRefetchInterval;
  #trackedProps = /* @__PURE__ */ new Set;
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    if (this.listeners.size === 1) {
      this.#currentQuery.addObserver(this);
      if (shouldFetchOnMount(this.#currentQuery, this.options)) {
        this.#executeFetch();
      } else {
        this.updateResult();
      }
      this.#updateTimers();
    }
  }
  onUnsubscribe() {
    if (!this.hasListeners()) {
      this.destroy();
    }
  }
  shouldFetchOnReconnect() {
    return shouldFetchOn(this.#currentQuery, this.options, this.options.refetchOnReconnect);
  }
  shouldFetchOnWindowFocus() {
    return shouldFetchOn(this.#currentQuery, this.options, this.options.refetchOnWindowFocus);
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set;
    this.#clearStaleTimeout();
    this.#clearRefetchInterval();
    this.#currentQuery.removeObserver(this);
  }
  setOptions(options) {
    const prevOptions = this.options;
    const prevQuery = this.#currentQuery;
    this.options = this.#client.defaultQueryOptions(options);
    if (this.options.enabled !== undefined && typeof this.options.enabled !== "boolean" && typeof this.options.enabled !== "function" && typeof resolveQueryBoolean(this.options.enabled, this.#currentQuery) !== "boolean") {
      throw new Error("Expected enabled to be a boolean or a callback that returns a boolean");
    }
    this.#updateQuery();
    this.#currentQuery.setOptions(this.options);
    if (prevOptions._defaulted && !shallowEqualObjects(this.options, prevOptions)) {
      this.#client.getQueryCache().notify({
        type: "observerOptionsUpdated",
        query: this.#currentQuery,
        observer: this
      });
    }
    const mounted = this.hasListeners();
    if (mounted && shouldFetchOptionally(this.#currentQuery, prevQuery, this.options, prevOptions)) {
      this.#executeFetch();
    }
    this.updateResult();
    if (mounted && (this.#currentQuery !== prevQuery || resolveQueryBoolean(this.options.enabled, this.#currentQuery) !== resolveQueryBoolean(prevOptions.enabled, this.#currentQuery) || resolveStaleTime(this.options.staleTime, this.#currentQuery) !== resolveStaleTime(prevOptions.staleTime, this.#currentQuery))) {
      this.#updateStaleTimeout();
    }
    const nextRefetchInterval = this.#computeRefetchInterval();
    if (mounted && (this.#currentQuery !== prevQuery || resolveQueryBoolean(this.options.enabled, this.#currentQuery) !== resolveQueryBoolean(prevOptions.enabled, this.#currentQuery) || nextRefetchInterval !== this.#currentRefetchInterval)) {
      this.#updateRefetchInterval(nextRefetchInterval);
    }
  }
  getOptimisticResult(options) {
    const query = this.#client.getQueryCache().build(this.#client, options);
    const result = this.createResult(query, options);
    if (shouldAssignObserverCurrentProperties(this, result)) {
      this.#currentResult = result;
      this.#currentResultOptions = this.options;
      this.#currentResultState = this.#currentQuery.state;
    }
    return result;
  }
  getCurrentResult() {
    return this.#currentResult;
  }
  trackResult(result, onPropTracked) {
    return new Proxy(result, {
      get: (target, key) => {
        this.trackProp(key);
        onPropTracked?.(key);
        if (key === "promise") {
          this.trackProp("data");
          if (!this.options.experimental_prefetchInRender && this.#currentThenable.status === "pending") {
            this.#currentThenable.reject(new Error("experimental_prefetchInRender feature flag is not enabled"));
          }
        }
        return Reflect.get(target, key);
      }
    });
  }
  trackProp(key) {
    this.#trackedProps.add(key);
  }
  getCurrentQuery() {
    return this.#currentQuery;
  }
  refetch({ ...options } = {}) {
    return this.fetch({
      ...options
    });
  }
  fetchOptimistic(options) {
    const defaultedOptions = this.#client.defaultQueryOptions(options);
    const query = this.#client.getQueryCache().build(this.#client, defaultedOptions);
    return query.fetch().then(() => this.createResult(query, defaultedOptions));
  }
  fetch(fetchOptions) {
    return this.#executeFetch({
      ...fetchOptions,
      cancelRefetch: fetchOptions.cancelRefetch ?? true
    }).then(() => {
      this.updateResult();
      return this.#currentResult;
    });
  }
  #executeFetch(fetchOptions) {
    this.#updateQuery();
    let promise = this.#currentQuery.fetch(this.options, fetchOptions);
    if (!fetchOptions?.throwOnError) {
      promise = promise.catch(noop);
    }
    return promise;
  }
  #updateStaleTimeout() {
    this.#clearStaleTimeout();
    const staleTime = resolveStaleTime(this.options.staleTime, this.#currentQuery);
    if (environmentManager.isServer() || this.#currentResult.isStale || !isValidTimeout(staleTime)) {
      return;
    }
    const time = timeUntilStale(this.#currentResult.dataUpdatedAt, staleTime);
    const timeout = time + 1;
    this.#staleTimeoutId = timeoutManager.setTimeout(() => {
      if (!this.#currentResult.isStale) {
        this.updateResult();
      }
    }, timeout);
  }
  #computeRefetchInterval() {
    return (typeof this.options.refetchInterval === "function" ? this.options.refetchInterval(this.#currentQuery) : this.options.refetchInterval) ?? false;
  }
  #updateRefetchInterval(nextInterval) {
    this.#clearRefetchInterval();
    this.#currentRefetchInterval = nextInterval;
    if (environmentManager.isServer() || resolveQueryBoolean(this.options.enabled, this.#currentQuery) === false || !isValidTimeout(this.#currentRefetchInterval) || this.#currentRefetchInterval === 0) {
      return;
    }
    this.#refetchIntervalId = timeoutManager.setInterval(() => {
      if (this.options.refetchIntervalInBackground || focusManager.isFocused()) {
        this.#executeFetch();
      }
    }, this.#currentRefetchInterval);
  }
  #updateTimers() {
    this.#updateStaleTimeout();
    this.#updateRefetchInterval(this.#computeRefetchInterval());
  }
  #clearStaleTimeout() {
    if (this.#staleTimeoutId !== undefined) {
      timeoutManager.clearTimeout(this.#staleTimeoutId);
      this.#staleTimeoutId = undefined;
    }
  }
  #clearRefetchInterval() {
    if (this.#refetchIntervalId !== undefined) {
      timeoutManager.clearInterval(this.#refetchIntervalId);
      this.#refetchIntervalId = undefined;
    }
  }
  createResult(query, options) {
    const prevQuery = this.#currentQuery;
    const prevOptions = this.options;
    const prevResult = this.#currentResult;
    const prevResultState = this.#currentResultState;
    const prevResultOptions = this.#currentResultOptions;
    const queryChange = query !== prevQuery;
    const queryInitialState = queryChange ? query.state : this.#currentQueryInitialState;
    const { state } = query;
    let newState = { ...state };
    let isPlaceholderData = false;
    let data;
    if (options._optimisticResults) {
      const mounted = this.hasListeners();
      const fetchOnMount = !mounted && shouldFetchOnMount(query, options);
      const fetchOptionally = mounted && shouldFetchOptionally(query, prevQuery, options, prevOptions);
      if (fetchOnMount || fetchOptionally) {
        newState = {
          ...newState,
          ...fetchState(state.data, query.options)
        };
      }
      if (options._optimisticResults === "isRestoring") {
        newState.fetchStatus = "idle";
      }
    }
    let { error, errorUpdatedAt, status } = newState;
    data = newState.data;
    let skipSelect = false;
    if (options.placeholderData !== undefined && data === undefined && status === "pending") {
      let placeholderData;
      if (prevResult?.isPlaceholderData && options.placeholderData === prevResultOptions?.placeholderData) {
        placeholderData = prevResult.data;
        skipSelect = true;
      } else {
        placeholderData = typeof options.placeholderData === "function" ? options.placeholderData(this.#lastQueryWithDefinedData?.state.data, this.#lastQueryWithDefinedData) : options.placeholderData;
      }
      if (placeholderData !== undefined) {
        status = "success";
        data = replaceData(prevResult?.data, placeholderData, options);
        isPlaceholderData = true;
      }
    }
    if (options.select && data !== undefined && !skipSelect) {
      if (prevResult && data === prevResultState?.data && options.select === this.#selectFn) {
        data = this.#selectResult;
      } else {
        try {
          this.#selectFn = options.select;
          data = options.select(data);
          data = replaceData(prevResult?.data, data, options);
          this.#selectResult = data;
          this.#selectError = null;
        } catch (selectError) {
          this.#selectError = selectError;
        }
      }
    }
    if (this.#selectError) {
      error = this.#selectError;
      data = this.#selectResult;
      errorUpdatedAt = Date.now();
      status = "error";
    }
    const isFetching = newState.fetchStatus === "fetching";
    const isPending = status === "pending";
    const isError = status === "error";
    const isLoading = isPending && isFetching;
    const hasData = data !== undefined;
    const result = {
      status,
      fetchStatus: newState.fetchStatus,
      isPending,
      isSuccess: status === "success",
      isError,
      isInitialLoading: isLoading,
      isLoading,
      data,
      dataUpdatedAt: newState.dataUpdatedAt,
      error,
      errorUpdatedAt,
      failureCount: newState.fetchFailureCount,
      failureReason: newState.fetchFailureReason,
      errorUpdateCount: newState.errorUpdateCount,
      isFetched: query.isFetched(),
      isFetchedAfterMount: newState.dataUpdateCount > queryInitialState.dataUpdateCount || newState.errorUpdateCount > queryInitialState.errorUpdateCount,
      isFetching,
      isRefetching: isFetching && !isPending,
      isLoadingError: isError && !hasData,
      isPaused: newState.fetchStatus === "paused",
      isPlaceholderData,
      isRefetchError: isError && hasData,
      isStale: isStale(query, options),
      refetch: this.refetch,
      promise: this.#currentThenable,
      isEnabled: resolveQueryBoolean(options.enabled, query) !== false
    };
    const nextResult = result;
    if (this.options.experimental_prefetchInRender) {
      const hasResultData = nextResult.data !== undefined;
      const isErrorWithoutData = nextResult.status === "error" && !hasResultData;
      const finalizeThenableIfPossible = (thenable) => {
        if (isErrorWithoutData) {
          thenable.reject(nextResult.error);
        } else if (hasResultData) {
          thenable.resolve(nextResult.data);
        }
      };
      const recreateThenable = () => {
        const pending = this.#currentThenable = nextResult.promise = pendingThenable();
        finalizeThenableIfPossible(pending);
      };
      const prevThenable = this.#currentThenable;
      switch (prevThenable.status) {
        case "pending":
          if (query.queryHash === prevQuery.queryHash) {
            finalizeThenableIfPossible(prevThenable);
          }
          break;
        case "fulfilled":
          if (isErrorWithoutData || nextResult.data !== prevThenable.value) {
            recreateThenable();
          }
          break;
        case "rejected":
          if (!isErrorWithoutData || nextResult.error !== prevThenable.reason) {
            recreateThenable();
          }
          break;
      }
    }
    return nextResult;
  }
  updateResult() {
    const prevResult = this.#currentResult;
    const nextResult = this.createResult(this.#currentQuery, this.options);
    this.#currentResultState = this.#currentQuery.state;
    this.#currentResultOptions = this.options;
    if (this.#currentResultState.data !== undefined) {
      this.#lastQueryWithDefinedData = this.#currentQuery;
    }
    if (shallowEqualObjects(nextResult, prevResult)) {
      return;
    }
    this.#currentResult = nextResult;
    const shouldNotifyListeners = () => {
      if (!prevResult) {
        return true;
      }
      const { notifyOnChangeProps } = this.options;
      const notifyOnChangePropsValue = typeof notifyOnChangeProps === "function" ? notifyOnChangeProps() : notifyOnChangeProps;
      if (notifyOnChangePropsValue === "all" || !notifyOnChangePropsValue && !this.#trackedProps.size) {
        return true;
      }
      const includedProps = new Set(notifyOnChangePropsValue ?? this.#trackedProps);
      if (this.options.throwOnError) {
        includedProps.add("error");
      }
      return Object.keys(this.#currentResult).some((key) => {
        const typedKey = key;
        const changed = this.#currentResult[typedKey] !== prevResult[typedKey];
        return changed && includedProps.has(typedKey);
      });
    };
    this.#notify({ listeners: shouldNotifyListeners() });
  }
  #updateQuery() {
    const query = this.#client.getQueryCache().build(this.#client, this.options);
    if (query === this.#currentQuery) {
      return;
    }
    const prevQuery = this.#currentQuery;
    this.#currentQuery = query;
    this.#currentQueryInitialState = query.state;
    if (this.hasListeners()) {
      prevQuery?.removeObserver(this);
      query.addObserver(this);
    }
  }
  onQueryUpdate() {
    this.updateResult();
    if (this.hasListeners()) {
      this.#updateTimers();
    }
  }
  #notify(notifyOptions) {
    notifyManager.batch(() => {
      if (notifyOptions.listeners) {
        this.listeners.forEach((listener) => {
          listener(this.#currentResult);
        });
      }
      this.#client.getQueryCache().notify({
        query: this.#currentQuery,
        type: "observerResultsUpdated"
      });
    });
  }
};
function shouldLoadOnMount(query, options) {
  return resolveQueryBoolean(options.enabled, query) !== false && query.state.data === undefined && !(query.state.status === "error" && resolveQueryBoolean(options.retryOnMount, query) === false);
}
function shouldFetchOnMount(query, options) {
  return shouldLoadOnMount(query, options) || query.state.data !== undefined && shouldFetchOn(query, options, options.refetchOnMount);
}
function shouldFetchOn(query, options, field) {
  if (resolveQueryBoolean(options.enabled, query) !== false && resolveStaleTime(options.staleTime, query) !== "static") {
    const value = typeof field === "function" ? field(query) : field;
    return value === "always" || value !== false && isStale(query, options);
  }
  return false;
}
function shouldFetchOptionally(query, prevQuery, options, prevOptions) {
  return (query !== prevQuery || resolveQueryBoolean(prevOptions.enabled, query) === false) && (!options.suspense || query.state.status !== "error") && isStale(query, options);
}
function isStale(query, options) {
  return resolveQueryBoolean(options.enabled, query) !== false && query.isStaleByTime(resolveStaleTime(options.staleTime, query));
}
function shouldAssignObserverCurrentProperties(observer, optimisticResult) {
  if (!shallowEqualObjects(observer.getCurrentResult(), optimisticResult)) {
    return true;
  }
  return false;
}

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/mutationCache.js
var MutationCache = class extends Subscribable {
  constructor(config = {}) {
    super();
    this.config = config;
    this.#mutations = /* @__PURE__ */ new Set;
    this.#scopes = /* @__PURE__ */ new Map;
    this.#mutationId = 0;
  }
  #mutations;
  #scopes;
  #mutationId;
  build(client, options, state) {
    const mutation = new Mutation({
      client,
      mutationCache: this,
      mutationId: ++this.#mutationId,
      options: client.defaultMutationOptions(options),
      state
    });
    this.add(mutation);
    return mutation;
  }
  add(mutation) {
    this.#mutations.add(mutation);
    const scope = scopeFor(mutation);
    if (typeof scope === "string") {
      const scopedMutations = this.#scopes.get(scope);
      if (scopedMutations) {
        scopedMutations.push(mutation);
      } else {
        this.#scopes.set(scope, [mutation]);
      }
    }
    this.notify({ type: "added", mutation });
  }
  remove(mutation) {
    if (this.#mutations.delete(mutation)) {
      const scope = scopeFor(mutation);
      if (typeof scope === "string") {
        const scopedMutations = this.#scopes.get(scope);
        if (scopedMutations) {
          if (scopedMutations.length > 1) {
            const index = scopedMutations.indexOf(mutation);
            if (index !== -1) {
              scopedMutations.splice(index, 1);
            }
          } else if (scopedMutations[0] === mutation) {
            this.#scopes.delete(scope);
          }
        }
      }
    }
    this.notify({ type: "removed", mutation });
  }
  canRun(mutation) {
    const scope = scopeFor(mutation);
    if (typeof scope === "string") {
      const mutationsWithSameScope = this.#scopes.get(scope);
      const firstPendingMutation = mutationsWithSameScope?.find((m) => m.state.status === "pending");
      return !firstPendingMutation || firstPendingMutation === mutation;
    } else {
      return true;
    }
  }
  runNext(mutation) {
    const scope = scopeFor(mutation);
    if (typeof scope === "string") {
      const foundMutation = this.#scopes.get(scope)?.find((m) => m !== mutation && m.state.isPaused);
      return foundMutation?.continue() ?? Promise.resolve();
    } else {
      return Promise.resolve();
    }
  }
  clear() {
    notifyManager.batch(() => {
      this.#mutations.forEach((mutation) => {
        this.notify({ type: "removed", mutation });
      });
      this.#mutations.clear();
      this.#scopes.clear();
    });
  }
  getAll() {
    return Array.from(this.#mutations);
  }
  find(filters) {
    const defaultedFilters = { exact: true, ...filters };
    return this.getAll().find((mutation) => matchMutation(defaultedFilters, mutation));
  }
  findAll(filters = {}) {
    return this.getAll().filter((mutation) => matchMutation(filters, mutation));
  }
  notify(event) {
    notifyManager.batch(() => {
      this.listeners.forEach((listener) => {
        listener(event);
      });
    });
  }
  resumePausedMutations() {
    const pausedMutations = this.getAll().filter((x) => x.state.isPaused);
    return notifyManager.batch(() => Promise.all(pausedMutations.map((mutation) => mutation.continue().catch(noop))));
  }
};
function scopeFor(mutation) {
  return mutation.options.scope?.id;
}

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/queryCache.js
var QueryCache = class extends Subscribable {
  constructor(config = {}) {
    super();
    this.config = config;
    this.#queries = /* @__PURE__ */ new Map;
  }
  #queries;
  build(client, options, state) {
    const queryKey = options.queryKey;
    const queryHash = options.queryHash ?? hashQueryKeyByOptions(queryKey, options);
    let query = this.get(queryHash);
    if (!query) {
      query = new Query({
        client,
        queryKey,
        queryHash,
        options: client.defaultQueryOptions(options),
        state,
        defaultOptions: client.getQueryDefaults(queryKey)
      });
      this.add(query);
    }
    return query;
  }
  add(query) {
    if (!this.#queries.has(query.queryHash)) {
      this.#queries.set(query.queryHash, query);
      this.notify({
        type: "added",
        query
      });
    }
  }
  remove(query) {
    const queryInMap = this.#queries.get(query.queryHash);
    if (queryInMap) {
      query.destroy();
      if (queryInMap === query) {
        this.#queries.delete(query.queryHash);
      }
      this.notify({ type: "removed", query });
    }
  }
  clear() {
    notifyManager.batch(() => {
      this.getAll().forEach((query) => {
        this.remove(query);
      });
    });
  }
  get(queryHash) {
    return this.#queries.get(queryHash);
  }
  getAll() {
    return [...this.#queries.values()];
  }
  find(filters) {
    const defaultedFilters = { exact: true, ...filters };
    return this.getAll().find((query) => matchQuery(defaultedFilters, query));
  }
  findAll(filters = {}) {
    const queries = this.getAll();
    return Object.keys(filters).length > 0 ? queries.filter((query) => matchQuery(filters, query)) : queries;
  }
  notify(event) {
    notifyManager.batch(() => {
      this.listeners.forEach((listener) => {
        listener(event);
      });
    });
  }
  onFocus() {
    notifyManager.batch(() => {
      this.getAll().forEach((query) => {
        query.onFocus();
      });
    });
  }
  onOnline() {
    notifyManager.batch(() => {
      this.getAll().forEach((query) => {
        query.onOnline();
      });
    });
  }
};

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/query-core/build/modern/queryClient.js
var QueryClient = class {
  #queryCache;
  #mutationCache;
  #defaultOptions;
  #queryDefaults;
  #mutationDefaults;
  #mountCount;
  #unsubscribeFocus;
  #unsubscribeOnline;
  constructor(config = {}) {
    this.#queryCache = config.queryCache || new QueryCache;
    this.#mutationCache = config.mutationCache || new MutationCache;
    this.#defaultOptions = config.defaultOptions || {};
    this.#queryDefaults = /* @__PURE__ */ new Map;
    this.#mutationDefaults = /* @__PURE__ */ new Map;
    this.#mountCount = 0;
  }
  mount() {
    this.#mountCount++;
    if (this.#mountCount !== 1)
      return;
    this.#unsubscribeFocus = focusManager.subscribe(async (focused) => {
      if (focused) {
        await this.resumePausedMutations();
        this.#queryCache.onFocus();
      }
    });
    this.#unsubscribeOnline = onlineManager.subscribe(async (online) => {
      if (online) {
        await this.resumePausedMutations();
        this.#queryCache.onOnline();
      }
    });
  }
  unmount() {
    this.#mountCount--;
    if (this.#mountCount !== 0)
      return;
    this.#unsubscribeFocus?.();
    this.#unsubscribeFocus = undefined;
    this.#unsubscribeOnline?.();
    this.#unsubscribeOnline = undefined;
  }
  isFetching(filters) {
    return this.#queryCache.findAll({ ...filters, fetchStatus: "fetching" }).length;
  }
  isMutating(filters) {
    return this.#mutationCache.findAll({ ...filters, status: "pending" }).length;
  }
  getQueryData(queryKey) {
    const options = this.defaultQueryOptions({ queryKey });
    return this.#queryCache.get(options.queryHash)?.state.data;
  }
  ensureQueryData(options) {
    const defaultedOptions = this.defaultQueryOptions(options);
    const query = this.#queryCache.build(this, defaultedOptions);
    const cachedData = query.state.data;
    if (cachedData === undefined) {
      return this.fetchQuery(options);
    }
    if (options.revalidateIfStale && query.isStaleByTime(resolveStaleTime(defaultedOptions.staleTime, query))) {
      this.prefetchQuery(defaultedOptions);
    }
    return Promise.resolve(cachedData);
  }
  getQueriesData(filters) {
    return this.#queryCache.findAll(filters).map(({ queryKey, state }) => {
      const data = state.data;
      return [queryKey, data];
    });
  }
  setQueryData(queryKey, updater, options) {
    const defaultedOptions = this.defaultQueryOptions({ queryKey });
    const query = this.#queryCache.get(defaultedOptions.queryHash);
    const prevData = query?.state.data;
    const data = functionalUpdate(updater, prevData);
    if (data === undefined) {
      return;
    }
    return this.#queryCache.build(this, defaultedOptions).setData(data, { ...options, manual: true });
  }
  setQueriesData(filters, updater, options) {
    return notifyManager.batch(() => this.#queryCache.findAll(filters).map(({ queryKey }) => [
      queryKey,
      this.setQueryData(queryKey, updater, options)
    ]));
  }
  getQueryState(queryKey) {
    const options = this.defaultQueryOptions({ queryKey });
    return this.#queryCache.get(options.queryHash)?.state;
  }
  removeQueries(filters) {
    const queryCache = this.#queryCache;
    notifyManager.batch(() => {
      queryCache.findAll(filters).forEach((query) => {
        queryCache.remove(query);
      });
    });
  }
  resetQueries(filters, options) {
    const queryCache = this.#queryCache;
    return notifyManager.batch(() => {
      queryCache.findAll(filters).forEach((query) => {
        query.reset();
      });
      return this.refetchQueries({
        type: "active",
        ...filters
      }, options);
    });
  }
  cancelQueries(filters, cancelOptions = {}) {
    const defaultedCancelOptions = { revert: true, ...cancelOptions };
    const promises = notifyManager.batch(() => this.#queryCache.findAll(filters).map((query) => query.cancel(defaultedCancelOptions)));
    return Promise.all(promises).then(noop).catch(noop);
  }
  invalidateQueries(filters, options = {}) {
    return notifyManager.batch(() => {
      this.#queryCache.findAll(filters).forEach((query) => {
        query.invalidate();
      });
      if (filters?.refetchType === "none") {
        return Promise.resolve();
      }
      return this.refetchQueries({
        ...filters,
        type: filters?.refetchType ?? filters?.type ?? "active"
      }, options);
    });
  }
  refetchQueries(filters, options = {}) {
    const fetchOptions = {
      ...options,
      cancelRefetch: options.cancelRefetch ?? true
    };
    const promises = notifyManager.batch(() => this.#queryCache.findAll(filters).filter((query) => !query.isDisabled() && !query.isStatic()).map((query) => {
      let promise = query.fetch(undefined, fetchOptions);
      if (!fetchOptions.throwOnError) {
        promise = promise.catch(noop);
      }
      return query.state.fetchStatus === "paused" ? Promise.resolve() : promise;
    }));
    return Promise.all(promises).then(noop);
  }
  fetchQuery(options) {
    const defaultedOptions = this.defaultQueryOptions(options);
    if (defaultedOptions.retry === undefined) {
      defaultedOptions.retry = false;
    }
    const query = this.#queryCache.build(this, defaultedOptions);
    return query.isStaleByTime(resolveStaleTime(defaultedOptions.staleTime, query)) ? query.fetch(defaultedOptions) : Promise.resolve(query.state.data);
  }
  prefetchQuery(options) {
    return this.fetchQuery(options).then(noop).catch(noop);
  }
  fetchInfiniteQuery(options) {
    options._type = "infinite";
    return this.fetchQuery(options);
  }
  prefetchInfiniteQuery(options) {
    return this.fetchInfiniteQuery(options).then(noop).catch(noop);
  }
  ensureInfiniteQueryData(options) {
    options._type = "infinite";
    return this.ensureQueryData(options);
  }
  resumePausedMutations() {
    if (onlineManager.isOnline()) {
      return this.#mutationCache.resumePausedMutations();
    }
    return Promise.resolve();
  }
  getQueryCache() {
    return this.#queryCache;
  }
  getMutationCache() {
    return this.#mutationCache;
  }
  getDefaultOptions() {
    return this.#defaultOptions;
  }
  setDefaultOptions(options) {
    this.#defaultOptions = options;
  }
  setQueryDefaults(queryKey, options) {
    this.#queryDefaults.set(hashKey(queryKey), {
      queryKey,
      defaultOptions: options
    });
  }
  getQueryDefaults(queryKey) {
    const defaults = [...this.#queryDefaults.values()];
    const result = {};
    defaults.forEach((queryDefault) => {
      if (partialMatchKey(queryKey, queryDefault.queryKey)) {
        Object.assign(result, queryDefault.defaultOptions);
      }
    });
    return result;
  }
  setMutationDefaults(mutationKey, options) {
    this.#mutationDefaults.set(hashKey(mutationKey), {
      mutationKey,
      defaultOptions: options
    });
  }
  getMutationDefaults(mutationKey) {
    const defaults = [...this.#mutationDefaults.values()];
    const result = {};
    defaults.forEach((queryDefault) => {
      if (partialMatchKey(mutationKey, queryDefault.mutationKey)) {
        Object.assign(result, queryDefault.defaultOptions);
      }
    });
    return result;
  }
  defaultQueryOptions(options) {
    if (options._defaulted) {
      return options;
    }
    const defaultedOptions = {
      ...this.#defaultOptions.queries,
      ...this.getQueryDefaults(options.queryKey),
      ...options,
      _defaulted: true
    };
    if (!defaultedOptions.queryHash) {
      defaultedOptions.queryHash = hashQueryKeyByOptions(defaultedOptions.queryKey, defaultedOptions);
    }
    if (defaultedOptions.refetchOnReconnect === undefined) {
      defaultedOptions.refetchOnReconnect = defaultedOptions.networkMode !== "always";
    }
    if (defaultedOptions.throwOnError === undefined) {
      defaultedOptions.throwOnError = !!defaultedOptions.suspense;
    }
    if (!defaultedOptions.networkMode && defaultedOptions.persister) {
      defaultedOptions.networkMode = "offlineFirst";
    }
    if (defaultedOptions.queryFn === skipToken) {
      defaultedOptions.enabled = false;
    }
    return defaultedOptions;
  }
  defaultMutationOptions(options) {
    if (options?._defaulted) {
      return options;
    }
    return {
      ...this.#defaultOptions.mutations,
      ...options?.mutationKey && this.getMutationDefaults(options.mutationKey),
      ...options,
      _defaulted: true
    };
  }
  clear() {
    this.#queryCache.clear();
    this.#mutationCache.clear();
  }
};

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/react-query/build/modern/useBaseQuery.js
var React6 = __toESM(require_react(), 1);

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/react-query/build/modern/QueryErrorResetBoundary.js
var React3 = __toESM(require_react(), 1);
var import_jsx_runtime = __toESM(require_jsx_runtime(), 1);
"use client";
function createValue() {
  let isReset = false;
  return {
    clearReset: () => {
      isReset = false;
    },
    reset: () => {
      isReset = true;
    },
    isReset: () => {
      return isReset;
    }
  };
}
var QueryErrorResetBoundaryContext = React3.createContext(createValue());
var useQueryErrorResetBoundary = () => React3.useContext(QueryErrorResetBoundaryContext);

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/react-query/build/modern/errorBoundaryUtils.js
var React4 = __toESM(require_react(), 1);
"use client";
var ensurePreventErrorBoundaryRetry = (options, errorResetBoundary, query) => {
  const throwOnError = query?.state.error && typeof options.throwOnError === "function" ? shouldThrowError(options.throwOnError, [query.state.error, query]) : options.throwOnError;
  if (options.suspense || options.experimental_prefetchInRender || throwOnError) {
    if (!errorResetBoundary.isReset()) {
      options.retryOnMount = false;
    }
  }
};
var useClearResetErrorBoundary = (errorResetBoundary) => {
  React4.useEffect(() => {
    errorResetBoundary.clearReset();
  }, [errorResetBoundary]);
};
var getHasError = ({
  result,
  errorResetBoundary,
  throwOnError,
  query,
  suspense
}) => {
  return result.isError && !errorResetBoundary.isReset() && !result.isFetching && query && (suspense && result.data === undefined || shouldThrowError(throwOnError, [result.error, query]));
};

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/react-query/build/modern/IsRestoringProvider.js
var React5 = __toESM(require_react(), 1);
"use client";
var IsRestoringContext = React5.createContext(false);
var useIsRestoring = () => React5.useContext(IsRestoringContext);
var IsRestoringProvider = IsRestoringContext.Provider;

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/react-query/build/modern/suspense.js
var ensureSuspenseTimers = (defaultedOptions) => {
  if (defaultedOptions.suspense) {
    const MIN_SUSPENSE_TIME_MS = 1000;
    const clamp = (value) => value === "static" ? value : Math.max(value ?? MIN_SUSPENSE_TIME_MS, MIN_SUSPENSE_TIME_MS);
    const originalStaleTime = defaultedOptions.staleTime;
    defaultedOptions.staleTime = typeof originalStaleTime === "function" ? (...args) => clamp(originalStaleTime(...args)) : clamp(originalStaleTime);
    if (typeof defaultedOptions.gcTime === "number") {
      defaultedOptions.gcTime = Math.max(defaultedOptions.gcTime, MIN_SUSPENSE_TIME_MS);
    }
  }
};
var willFetch = (result, isRestoring) => result.isLoading && result.isFetching && !isRestoring;
var shouldSuspend = (defaultedOptions, result) => defaultedOptions?.suspense && result.isPending;
var fetchOptimistic = (defaultedOptions, observer, errorResetBoundary) => observer.fetchOptimistic(defaultedOptions).catch(() => {
  errorResetBoundary.clearReset();
});

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/react-query/build/modern/useBaseQuery.js
"use client";
function useBaseQuery(options, Observer, queryClient) {
  if (false) {}
  const isRestoring = useIsRestoring();
  const errorResetBoundary = useQueryErrorResetBoundary();
  const client = useQueryClient(queryClient);
  const defaultedOptions = client.defaultQueryOptions(options);
  client.getDefaultOptions().queries?._experimental_beforeQuery?.(defaultedOptions);
  const query = client.getQueryCache().get(defaultedOptions.queryHash);
  if (false) {}
  defaultedOptions._optimisticResults = isRestoring ? "isRestoring" : "optimistic";
  ensureSuspenseTimers(defaultedOptions);
  ensurePreventErrorBoundaryRetry(defaultedOptions, errorResetBoundary, query);
  useClearResetErrorBoundary(errorResetBoundary);
  const isNewCacheEntry = !client.getQueryCache().get(defaultedOptions.queryHash);
  const [observer] = React6.useState(() => new Observer(client, defaultedOptions));
  const result = observer.getOptimisticResult(defaultedOptions);
  const shouldSubscribe = !isRestoring && options.subscribed !== false;
  React6.useSyncExternalStore(React6.useCallback((onStoreChange) => {
    const unsubscribe = shouldSubscribe ? observer.subscribe(notifyManager.batchCalls(onStoreChange)) : noop;
    observer.updateResult();
    return unsubscribe;
  }, [observer, shouldSubscribe]), () => observer.getCurrentResult(), () => observer.getCurrentResult());
  React6.useEffect(() => {
    observer.setOptions(defaultedOptions);
  }, [defaultedOptions, observer]);
  if (shouldSuspend(defaultedOptions, result)) {
    throw fetchOptimistic(defaultedOptions, observer, errorResetBoundary);
  }
  if (getHasError({
    result,
    errorResetBoundary,
    throwOnError: defaultedOptions.throwOnError,
    query,
    suspense: defaultedOptions.suspense
  })) {
    throw result.error;
  }
  client.getDefaultOptions().queries?._experimental_afterQuery?.(defaultedOptions, result);
  if (defaultedOptions.experimental_prefetchInRender && !environmentManager.isServer() && willFetch(result, isRestoring)) {
    const promise = isNewCacheEntry ? fetchOptimistic(defaultedOptions, observer, errorResetBoundary) : query?.promise;
    promise?.catch(noop).finally(() => {
      observer.updateResult();
    });
  }
  return !defaultedOptions.notifyOnChangeProps ? observer.trackResult(result) : result;
}

// ../../../../ts-spaces/financas-v2/node_modules/@tanstack/react-query/build/modern/useQuery.js
"use client";
function useQuery(options, queryClient) {
  return useBaseQuery(options, QueryObserver, queryClient);
}

// src/App.tsx
var import_react = __toESM(require_react());

// src/local/ui-shims.tsx
var jsx_runtime = __toESM(require_jsx_runtime());
function SafeAreaTopScrim({
  backgroundColor
}) {
  return /* @__PURE__ */ jsx_runtime.jsx("div", {
    "aria-hidden": "true",
    style: {
      height: "env(safe-area-inset-top)",
      backgroundColor: backgroundColor ?? "transparent"
    }
  });
}
async function fileToBase64(file) {
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  const chunk = 32768;
  for (let i = 0;i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return { dataBase64: btoa(binary), mimeType: file.type };
}
function PdfViewer({
  src,
  ariaLabel,
  className
}) {
  return /* @__PURE__ */ jsx_runtime.jsx("iframe", {
    src,
    title: ariaLabel,
    "aria-label": ariaLabel,
    className,
    style: { border: 0 }
  });
}

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/circle-check.js
var CircleCheck = createLucideIcon("CircleCheck", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/ellipsis.js
var Ellipsis = createLucideIcon("Ellipsis", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/house.js
var House = createLucideIcon("House", [
  ["path", { d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8", key: "5wwlr5" }],
  [
    "path",
    {
      d: "M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
      key: "1d0kgt"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/utensils-crossed.js
var UtensilsCrossed = createLucideIcon("UtensilsCrossed", [
  ["path", { d: "m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8", key: "n7qcjb" }],
  [
    "path",
    { d: "M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7", key: "d0u48b" }
  ],
  ["path", { d: "m2.1 21.8 6.4-6.3", key: "yn04lh" }],
  ["path", { d: "m19 5-7 7", key: "194lzd" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/archive-restore.js
var ArchiveRestore = createLucideIcon("ArchiveRestore", [
  ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
  ["path", { d: "M4 8v11a2 2 0 0 0 2 2h2", key: "tvwodi" }],
  ["path", { d: "M20 8v11a2 2 0 0 1-2 2h-2", key: "1gkqxj" }],
  ["path", { d: "m9 15 3-3 3 3", key: "1pd0qc" }],
  ["path", { d: "M12 12v9", key: "192myk" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/archive.js
var Archive = createLucideIcon("Archive", [
  ["rect", { width: "20", height: "5", x: "2", y: "3", rx: "1", key: "1wp1u1" }],
  ["path", { d: "M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8", key: "1s80jp" }],
  ["path", { d: "M10 12h4", key: "a56b0p" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/arrow-left-right.js
var ArrowLeftRight = createLucideIcon("ArrowLeftRight", [
  ["path", { d: "M8 3 4 7l4 4", key: "9rb6wj" }],
  ["path", { d: "M4 7h16", key: "6tx8e3" }],
  ["path", { d: "m16 21 4-4-4-4", key: "siv7j2" }],
  ["path", { d: "M20 17H4", key: "h6l3hr" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/baby.js
var Baby = createLucideIcon("Baby", [
  ["path", { d: "M9 12h.01", key: "157uk2" }],
  ["path", { d: "M15 12h.01", key: "1k8ypt" }],
  ["path", { d: "M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5", key: "1u7htd" }],
  [
    "path",
    {
      d: "M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1",
      key: "5yv0yz"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/bell-ring.js
var BellRing = createLucideIcon("BellRing", [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  ["path", { d: "M22 8c0-2.3-.8-4.3-2-6", key: "5bb3ad" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ],
  ["path", { d: "M4 2C2.8 3.7 2 5.7 2 8", key: "tap9e0" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/bell.js
var Bell = createLucideIcon("Bell", [
  ["path", { d: "M10.268 21a2 2 0 0 0 3.464 0", key: "vwvbt9" }],
  [
    "path",
    {
      d: "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
      key: "11g9vi"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/briefcase.js
var Briefcase = createLucideIcon("Briefcase", [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/bus.js
var Bus = createLucideIcon("Bus", [
  ["path", { d: "M8 6v6", key: "18i7km" }],
  ["path", { d: "M15 6v6", key: "1sg6z9" }],
  ["path", { d: "M2 12h19.6", key: "de5uta" }],
  [
    "path",
    {
      d: "M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3",
      key: "1wwztk"
    }
  ],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }],
  ["path", { d: "M9 18h5", key: "lrx6i" }],
  ["circle", { cx: "16", cy: "18", r: "2", key: "1v4tcr" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/calendar-clock.js
var CalendarClock = createLucideIcon("CalendarClock", [
  ["path", { d: "M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5", key: "1osxxc" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M3 10h5", key: "r794hk" }],
  ["path", { d: "M17.5 17.5 16 16.3V14", key: "akvzfd" }],
  ["circle", { cx: "16", cy: "16", r: "6", key: "qoo3c4" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/car.js
var Car = createLucideIcon("Car", [
  [
    "path",
    {
      d: "M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",
      key: "5owen"
    }
  ],
  ["circle", { cx: "7", cy: "17", r: "2", key: "u2ysq9" }],
  ["path", { d: "M9 17h6", key: "r8uit2" }],
  ["circle", { cx: "17", cy: "17", r: "2", key: "axvx0g" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/check.js
var Check = createLucideIcon("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/chevron-down.js
var ChevronDown = createLucideIcon("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/chevron-left.js
var ChevronLeft = createLucideIcon("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/chevron-right.js
var ChevronRight = createLucideIcon("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/clapperboard.js
var Clapperboard = createLucideIcon("Clapperboard", [
  [
    "path",
    { d: "M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z", key: "1tn4o7" }
  ],
  ["path", { d: "m6.2 5.3 3.1 3.9", key: "iuk76l" }],
  ["path", { d: "m12.4 3.4 3.1 4", key: "6hsd6n" }],
  ["path", { d: "M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z", key: "ltgou9" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/clock-3.js
var Clock3 = createLucideIcon("Clock3", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16.5 12", key: "1aq6pp" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/credit-card.js
var CreditCard = createLucideIcon("CreditCard", [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/download.js
var Download = createLucideIcon("Download", [
  ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
  ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
  ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/dumbbell.js
var Dumbbell = createLucideIcon("Dumbbell", [
  ["path", { d: "M14.4 14.4 9.6 9.6", key: "ic80wn" }],
  [
    "path",
    {
      d: "M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z",
      key: "nnl7wr"
    }
  ],
  ["path", { d: "m21.5 21.5-1.4-1.4", key: "1f1ice" }],
  ["path", { d: "M3.9 3.9 2.5 2.5", key: "1evmna" }],
  [
    "path",
    {
      d: "M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z",
      key: "yhosts"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/fuel.js
var Fuel = createLucideIcon("Fuel", [
  ["line", { x1: "3", x2: "15", y1: "22", y2: "22", key: "xegly4" }],
  ["line", { x1: "4", x2: "14", y1: "9", y2: "9", key: "xcnuvu" }],
  ["path", { d: "M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18", key: "16j0yd" }],
  [
    "path",
    {
      d: "M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5",
      key: "7cu91f"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/gift.js
var Gift = createLucideIcon("Gift", [
  ["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" }],
  ["path", { d: "M12 8v13", key: "1c76mn" }],
  ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" }],
  [
    "path",
    {
      d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
      key: "1ihvrl"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/graduation-cap.js
var GraduationCap = createLucideIcon("GraduationCap", [
  [
    "path",
    {
      d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
      key: "j76jl0"
    }
  ],
  ["path", { d: "M22 10v6", key: "1lu8f3" }],
  ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5", key: "1r8lef" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/heart.js
var Heart = createLucideIcon("Heart", [
  [
    "path",
    {
      d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
      key: "c3ymky"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/landmark.js
var Landmark = createLucideIcon("Landmark", [
  ["line", { x1: "3", x2: "21", y1: "22", y2: "22", key: "j8o0r" }],
  ["line", { x1: "6", x2: "6", y1: "18", y2: "11", key: "10tf0k" }],
  ["line", { x1: "10", x2: "10", y1: "18", y2: "11", key: "54lgf6" }],
  ["line", { x1: "14", x2: "14", y1: "18", y2: "11", key: "380y" }],
  ["line", { x1: "18", x2: "18", y1: "18", y2: "11", key: "1kevvc" }],
  ["polygon", { points: "12 2 20 7 4 7", key: "jkujk7" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/lightbulb.js
var Lightbulb = createLucideIcon("Lightbulb", [
  [
    "path",
    {
      d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
      key: "1gvzjb"
    }
  ],
  ["path", { d: "M9 18h6", key: "x1upvd" }],
  ["path", { d: "M10 22h4", key: "ceow96" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/list-ordered.js
var ListOrdered = createLucideIcon("ListOrdered", [
  ["path", { d: "M10 12h11", key: "6m4ad9" }],
  ["path", { d: "M10 18h11", key: "11hvi2" }],
  ["path", { d: "M10 6h11", key: "c7qv1k" }],
  ["path", { d: "M4 10h2", key: "16xx2s" }],
  ["path", { d: "M4 6h1v4", key: "cnovpq" }],
  ["path", { d: "M6 18H4c0-1 2-2 2-3s-1-1.5-2-1", key: "m9a95d" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/paperclip.js
var Paperclip = createLucideIcon("Paperclip", [
  ["path", { d: "M13.234 20.252 21 12.3", key: "1cbrk9" }],
  [
    "path",
    {
      d: "m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486",
      key: "1pkts6"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/pause.js
var Pause = createLucideIcon("Pause", [
  ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
  ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/paw-print.js
var PawPrint = createLucideIcon("PawPrint", [
  ["circle", { cx: "11", cy: "4", r: "2", key: "vol9p0" }],
  ["circle", { cx: "18", cy: "8", r: "2", key: "17gozi" }],
  ["circle", { cx: "20", cy: "16", r: "2", key: "1v9bxh" }],
  [
    "path",
    {
      d: "M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z",
      key: "1ydw1z"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/pencil.js
var Pencil = createLucideIcon("Pencil", [
  [
    "path",
    {
      d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
      key: "1a8usu"
    }
  ],
  ["path", { d: "m15 5 4 4", key: "1mk7zo" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/piggy-bank.js
var PiggyBank = createLucideIcon("PiggyBank", [
  [
    "path",
    {
      d: "M19 5c-1.5 0-2.8 1.4-3 2-3.5-1.5-11-.3-11 5 0 1.8 0 3 2 4.5V20h4v-2h3v2h4v-4c1-.5 1.7-1 2-2h2v-4h-2c0-1-.5-1.5-1-2V5z",
      key: "1ivx2i"
    }
  ],
  ["path", { d: "M2 9v1c0 1.1.9 2 2 2h1", key: "nm575m" }],
  ["path", { d: "M16 11h.01", key: "xkw8gn" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/pill.js
var Pill = createLucideIcon("Pill", [
  [
    "path",
    { d: "m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z", key: "wa1lgi" }
  ],
  ["path", { d: "m8.5 8.5 7 7", key: "rvfmvr" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/plane.js
var Plane = createLucideIcon("Plane", [
  [
    "path",
    {
      d: "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z",
      key: "1v9wt8"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/play.js
var Play = createLucideIcon("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/plus.js
var Plus = createLucideIcon("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/receipt-text.js
var ReceiptText = createLucideIcon("ReceiptText", [
  [
    "path",
    { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
  ],
  ["path", { d: "M14 8H8", key: "1l3xfs" }],
  ["path", { d: "M16 12H8", key: "1fr5h0" }],
  ["path", { d: "M13 16H8", key: "wsln4y" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/receipt.js
var Receipt = createLucideIcon("Receipt", [
  [
    "path",
    { d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z", key: "q3az6g" }
  ],
  ["path", { d: "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8", key: "1h4pet" }],
  ["path", { d: "M12 17.5v-11", key: "1jc1ny" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/refresh-ccw.js
var RefreshCcw = createLucideIcon("RefreshCcw", [
  ["path", { d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "14sxne" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16", key: "1hlbsb" }],
  ["path", { d: "M16 16h5v5", key: "ccwih5" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/repeat.js
var Repeat = createLucideIcon("Repeat", [
  ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
  ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
  ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
  ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/scissors.js
var Scissors = createLucideIcon("Scissors", [
  ["circle", { cx: "6", cy: "6", r: "3", key: "1lh9wr" }],
  ["path", { d: "M8.12 8.12 12 12", key: "1alkpv" }],
  ["path", { d: "M20 4 8.12 15.88", key: "xgtan2" }],
  ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }],
  ["path", { d: "M14.8 14.8 20 20", key: "ptml3r" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/search.js
var Search = createLucideIcon("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/shirt.js
var Shirt = createLucideIcon("Shirt", [
  [
    "path",
    {
      d: "M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z",
      key: "1wgbhj"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/shopping-bag.js
var ShoppingBag = createLucideIcon("ShoppingBag", [
  ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/shopping-cart.js
var ShoppingCart = createLucideIcon("ShoppingCart", [
  ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
  ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
  [
    "path",
    {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      key: "9zh506"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/sliders-horizontal.js
var SlidersHorizontal = createLucideIcon("SlidersHorizontal", [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/smartphone.js
var Smartphone = createLucideIcon("Smartphone", [
  ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/tag.js
var Tag = createLucideIcon("Tag", [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/target.js
var Target = createLucideIcon("Target", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/trash-2.js
var Trash2 = createLucideIcon("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/trending-up.js
var TrendingUp = createLucideIcon("TrendingUp", [
  ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
  ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/users.js
var Users = createLucideIcon("Users", [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/wallet.js
var Wallet = createLucideIcon("Wallet", [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/wifi.js
var Wifi = createLucideIcon("Wifi", [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/wrench.js
var Wrench = createLucideIcon("Wrench", [
  [
    "path",
    {
      d: "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z",
      key: "cbrjhi"
    }
  ]
]);

// ../../../../ts-spaces/financas-v2/node_modules/lucide-react/dist/esm/icons/zap.js
var Zap = createLucideIcon("Zap", [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
]);

// src/core/budgets.ts
function matchesPerson(tx, personId) {
  if (personId === undefined)
    return true;
  return (tx.personId ?? null) === personId;
}
function effectiveBudget(month, budgets, categoryId) {
  let latest = null;
  for (const budget of budgets) {
    if (budget.categoryId !== categoryId || budget.month > month)
      continue;
    if (!latest || budget.month > latest.month)
      latest = budget;
  }
  if (!latest)
    return null;
  const own = latest.month === month ? latest : null;
  return {
    limitCents: latest.limitCents,
    own,
    inheritedFromMonth: own ? null : latest.month
  };
}
function budgetSummary(month, budgets, transactions, cards, personId) {
  const effectiveByCategory = new Map;
  for (const budget of budgets) {
    if (budget.month > month || effectiveByCategory.has(budget.categoryId)) {
      continue;
    }
    const effective = effectiveBudget(month, budgets, budget.categoryId);
    if (effective)
      effectiveByCategory.set(budget.categoryId, effective);
  }
  const byCategory = new Map;
  const accFor = (categoryId) => {
    let acc = byCategory.get(categoryId);
    if (!acc) {
      acc = { spent: 0, paid: 0, open: 0, household: 0, subs: new Map };
      byCategory.set(categoryId, acc);
    }
    return acc;
  };
  for (const tx of transactions) {
    if (tx.type !== "despesa" || tx.status === "cancelado")
      continue;
    if (transactionMonth(tx, cards) !== month)
      continue;
    const acc = accFor(tx.categoryId ?? null);
    acc.household += tx.amountCents;
    if (!matchesPerson(tx, personId))
      continue;
    acc.spent += tx.amountCents;
    if (tx.status === "liquidado")
      acc.paid += tx.amountCents;
    else
      acc.open += tx.amountCents;
    const subKey = tx.subcategoryId ?? null;
    let sub = acc.subs.get(subKey);
    if (!sub) {
      sub = { subcategoryId: subKey, spentCents: 0, paidCents: 0, openCents: 0 };
      acc.subs.set(subKey, sub);
    }
    sub.spentCents += tx.amountCents;
    if (tx.status === "liquidado")
      sub.paidCents += tx.amountCents;
    else
      sub.openCents += tx.amountCents;
  }
  for (const categoryId of effectiveByCategory.keys())
    accFor(categoryId);
  const summaries = [];
  for (const [categoryId, acc] of byCategory) {
    const effective = categoryId ? effectiveByCategory.get(categoryId) : undefined;
    const planned = effective ? effective.limitCents : null;
    if (planned === null && acc.spent === 0 && acc.household === 0)
      continue;
    summaries.push({
      categoryId,
      plannedCents: planned,
      budgetId: effective?.own?.id ?? null,
      inherited: effective ? effective.own === null : false,
      inheritedFromMonth: effective?.inheritedFromMonth ?? null,
      spentCents: acc.spent,
      paidCents: acc.paid,
      openCents: acc.open,
      householdSpentCents: acc.household,
      remainingCents: planned === null ? null : planned - acc.spent,
      overCents: planned === null ? 0 : Math.max(0, acc.spent - planned),
      percentUsed: planned === null || planned === 0 ? planned === 0 && acc.spent > 0 ? Number.POSITIVE_INFINITY : null : acc.spent / planned * 100,
      subcategories: [...acc.subs.values()].sort((a, b) => b.spentCents - a.spentCents)
    });
  }
  return summaries.sort((a, b) => {
    if (a.overCents !== b.overCents)
      return b.overCents - a.overCents;
    const pctA = a.percentUsed ?? -1;
    const pctB = b.percentUsed ?? -1;
    if (pctA !== pctB)
      return pctB - pctA;
    return b.spentCents - a.spentCents;
  });
}
function budgetTotals(summaries) {
  const totals = {
    plannedCents: 0,
    spentCents: 0,
    paidCents: 0,
    openCents: 0,
    remainingCents: 0,
    overCents: 0,
    unbudgetedSpentCents: 0,
    categoriesWithBudget: 0,
    categoriesOver: 0,
    categoriesInherited: 0
  };
  for (const entry of summaries) {
    totals.spentCents += entry.spentCents;
    totals.paidCents += entry.paidCents;
    totals.openCents += entry.openCents;
    if (entry.plannedCents === null) {
      totals.unbudgetedSpentCents += entry.spentCents;
    } else {
      totals.plannedCents += entry.plannedCents;
      totals.overCents += entry.overCents;
      totals.categoriesWithBudget += 1;
      if (entry.inherited)
        totals.categoriesInherited += 1;
      if (entry.overCents > 0)
        totals.categoriesOver += 1;
    }
  }
  totals.remainingCents = totals.plannedCents - totals.spentCents;
  return totals;
}
function planBudgetCopy(budgets, fromMonth, toMonth) {
  const sourceByCategory = new Map;
  for (const budget of budgets) {
    if (budget.month > fromMonth)
      continue;
    const current = sourceByCategory.get(budget.categoryId);
    if (!current || budget.month > current.month) {
      sourceByCategory.set(budget.categoryId, budget);
    }
  }
  const source = [...sourceByCategory.values()];
  const existing = new Set(budgets.filter((b) => b.month === toMonth).map((b) => b.categoryId));
  return {
    source,
    existingCategoryIds: source.filter((b) => existing.has(b.categoryId)).map((b) => b.categoryId),
    newCategoryIds: source.filter((b) => !existing.has(b.categoryId)).map((b) => b.categoryId)
  };
}

// src/core/recurrences.ts
function occurrenceDate(month, dueDay) {
  const [y = "1970", m = "01"] = month.split("-");
  const day = clampDay(Number(y), Number(m), dueDay);
  return `${month}-${day.toString().padStart(2, "0")}`;
}
function firstOccurrenceMonth(recurrence) {
  const startMonth = monthKey(recurrence.startDate);
  return occurrenceDate(startMonth, recurrence.dueDay) >= recurrence.startDate ? startMonth : shiftMonthKey(startMonth, 1);
}
function plannedOccurrences(recurrence, todayISO) {
  if (recurrence.status !== "ativa")
    return [];
  const first = firstOccurrenceMonth(recurrence);
  const floor = recurrence.generationFromMonth && recurrence.generationFromMonth > first ? recurrence.generationFromMonth : first;
  const horizonByToday = shiftMonthKey(monthKey(todayISO), 12);
  const horizonByStart = shiftMonthKey(first, 11);
  const horizon = horizonByToday > horizonByStart ? horizonByToday : horizonByStart;
  const excluded = new Set(recurrence.excludedMonths ?? []);
  const occurrences = [];
  for (let i = 0;i < 600; i += 1) {
    const month = shiftMonthKey(floor, i);
    if (month > horizon)
      break;
    const date = occurrenceDate(month, recurrence.dueDay);
    if (recurrence.endDate && date > recurrence.endDate)
      break;
    if (!excluded.has(month))
      occurrences.push({ month, date });
  }
  return occurrences;
}
function nextOccurrence(recurrence, todayISO) {
  if (recurrence.status !== "ativa")
    return null;
  const planned = plannedOccurrences(recurrence, todayISO);
  return planned.find((occurrence) => occurrence.date >= todayISO) ?? null;
}

// src/core/goals.ts
function goalSavedCents(goalId, movements) {
  return movements.filter((movement) => movement.goalId === goalId).reduce((sum, movement) => sum + (movement.kind === "guardar" ? movement.amountCents : -movement.amountCents), 0);
}
function totalReservedCents(goals, movements) {
  return goals.reduce((sum, goal) => sum + Math.max(0, goalSavedCents(goal.id, movements)), 0);
}
function reservedInAccountCents(accountId, goals, movements) {
  return goals.filter((goal) => goal.accountId === accountId).reduce((sum, goal) => sum + Math.max(0, goalSavedCents(goal.id, movements)), 0);
}
function goalProgress(goal, movements, todayISO) {
  const savedCents = goalSavedCents(goal.id, movements);
  const remainingCents = Math.max(0, goal.targetCents - savedCents);
  const percent = goal.targetCents > 0 ? savedCents / goal.targetCents * 100 : 100;
  let monthlyNeededCents = null;
  if (goal.deadline && remainingCents > 0) {
    if (goal.deadline < todayISO) {
      monthlyNeededCents = remainingCents;
    } else {
      let months = 1;
      let cursor = monthKey(todayISO);
      const deadlineMonth = monthKey(goal.deadline);
      while (cursor < deadlineMonth && months < 600) {
        cursor = shiftMonthKey(cursor, 1);
        months += 1;
      }
      monthlyNeededCents = Math.ceil(remainingCents / months);
    }
  }
  return {
    savedCents,
    remainingCents,
    percent,
    reached: remainingCents === 0,
    monthlyNeededCents
  };
}
function availableCents(accountsTotalCents, goals, movements) {
  return accountsTotalCents - totalReservedCents(goals, movements);
}

// src/core/notices.ts
function whenLabel(daysUntil) {
  if (daysUntil < 0) {
    const days = -daysUntil;
    return days === 1 ? "venceu ontem" : `venceu há ${days} dias`;
  }
  if (daysUntil === 0)
    return "vence hoje";
  if (daysUntil === 1)
    return "vence amanhã";
  return `vence em ${daysUntil} dias`;
}
function buildNotices(transactions, cards, invoicePayments, todayISO, settings, dismissedKeys) {
  const dismissed = new Set(dismissedKeys);
  const notices = [];
  const push = (notice) => notices.push({ ...notice, dismissed: dismissed.has(notice.key) });
  for (const tx of transactions) {
    if (tx.status !== "pendente" || tx.cardId)
      continue;
    const date = cashDate(tx);
    const daysUntil = daysBetweenISO(todayISO, date);
    const overdue = daysUntil < 0;
    if (overdue && !settings.notifyOverdue)
      continue;
    if (!overdue && (!settings.notifyDueSoon || daysUntil > settings.dueSoonDays)) {
      continue;
    }
    const verb = tx.type === "receita" ? overdue ? "a receber atrasado" : "a receber" : tx.type === "transferencia" ? "transferência prevista" : overdue ? "vencido" : "vencendo";
    push({
      key: `tx:${tx.id}:${date}:${overdue ? "vencido" : "vencendo"}`,
      kind: overdue ? "vencido" : "vencendo",
      title: tx.description,
      detail: `${verb} · ${whenLabel(daysUntil)}`,
      date,
      daysUntil,
      amountCents: tx.amountCents,
      link: { type: "transaction", transactionId: tx.id }
    });
  }
  for (const invoice of invoiceObligations(cards, transactions, invoicePayments, todayISO)) {
    const card = cards.find((c) => c.id === invoice.cardId);
    if (!card || card.archived)
      continue;
    const daysUntil = daysBetweenISO(todayISO, invoice.dueDate);
    const overdue = daysUntil < 0;
    if (overdue && !settings.notifyOverdue)
      continue;
    if (!overdue && (!settings.notifyInvoiceDue || daysUntil > settings.dueSoonDays)) {
      continue;
    }
    push({
      key: `inv-due:${invoice.cardId}:${invoice.month}:${invoice.dueDate}:${overdue ? "vencida" : "vencendo"}`,
      kind: overdue ? "fatura_vencida" : "fatura_vencendo",
      title: `Fatura ${card.name}`,
      detail: `${overdue ? "fatura vencida" : "fatura"} · ${whenLabel(daysUntil)}`,
      date: invoice.dueDate,
      daysUntil,
      amountCents: invoice.remainingCents,
      link: { type: "invoice", cardId: invoice.cardId, month: invoice.month }
    });
  }
  if (settings.notifyClosing) {
    for (const card of cards) {
      if (card.archived)
        continue;
      const invoices = cardInvoices(card, transactions, invoicePayments, todayISO);
      for (const delta of [0, 1]) {
        const month = shiftMonthKey(monthKey(todayISO), delta);
        const cycle = invoiceCycleForMonth(month, card.closingDay, card.dueDay);
        const daysUntil = daysBetweenISO(todayISO, cycle.closingDate);
        if (daysUntil < 0 || daysUntil > settings.dueSoonDays)
          continue;
        const invoice = invoices.find((entry) => entry.month === month);
        if (!invoice || invoice.totalCents <= 0)
          continue;
        const when = daysUntil === 0 ? "fecha hoje" : daysUntil === 1 ? "fecha amanhã" : `fecha em ${daysUntil} dias`;
        push({
          key: `inv-close:${card.id}:${month}:${cycle.closingDate}`,
          kind: "fatura_fechando",
          title: `Fatura ${card.name}`,
          detail: `${when} · vence depois do fechamento`,
          date: cycle.closingDate,
          daysUntil,
          amountCents: invoice.totalCents,
          link: { type: "invoice", cardId: card.id, month }
        });
      }
    }
  }
  return notices.sort((a, b) => {
    if (a.daysUntil !== b.daysUntil)
      return a.daysUntil - b.daysUntil;
    return (b.amountCents ?? 0) - (a.amountCents ?? 0);
  });
}

// src/core/validation.ts
function validateTransactionInput(input) {
  const errors = {};
  if (input.type !== "transferencia" && !input.description.trim()) {
    errors.description = "Informe a descrição.";
  }
  if (input.amountCents === null) {
    errors.amount = "Informe o valor, como 1.234,56.";
  } else if (!Number.isInteger(input.amountCents) || input.amountCents === 0 || input.amountCents < 0 && !input.cardId) {
    errors.amount = "O valor precisa ser maior que zero.";
  }
  if (!isISODate(input.competenceDate)) {
    errors.competenceDate = "Informe a data de competência.";
  }
  if (input.dueDate !== null && !isISODate(input.dueDate)) {
    errors.dueDate = "Informe um vencimento válido ou deixe em branco.";
  }
  if (input.status === "liquidado") {
    if (!input.paymentDate || !isISODate(input.paymentDate)) {
      errors.paymentDate = "Informe a data de pagamento.";
    }
  }
  if (input.cardId) {
    if (input.type !== "despesa") {
      errors.accountId = "Compra no cartão é sempre despesa.";
    }
  } else if (input.type === "transferencia") {
    if (!input.accountId) {
      errors.accountId = "Escolha a conta de origem.";
    }
    if (!input.destinationAccountId) {
      errors.destinationAccountId = "Escolha a conta de destino.";
    } else if (input.destinationAccountId === input.accountId) {
      errors.destinationAccountId = "O destino precisa ser diferente da origem.";
    }
  } else if (!input.accountId) {
    errors.accountId = input.type === "receita" ? "Escolha a conta que recebe." : "Escolha a conta que paga.";
  }
  if (input.subcategoryId && !input.categoryId) {
    errors.subcategoryId = "Escolha a categoria antes da subcategoria.";
  }
  return errors;
}
function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
function validateCardPurchaseInput(input) {
  const errors = {};
  if (!input.description.trim())
    errors.description = "Informe a descrição.";
  if (input.totalCents === null) {
    errors.amount = "Informe o valor total da compra, como 1.234,56.";
  } else if (!Number.isInteger(input.totalCents) || input.totalCents <= 0) {
    errors.amount = "O valor total precisa ser maior que zero.";
  } else if (input.availableLimitCents !== null && input.totalCents > input.availableLimitCents) {
    errors.amount = "O total passa do limite disponível do cartão. Reduza o valor ou pague uma fatura antes.";
  }
  if (!isISODate(input.purchaseDate)) {
    errors.purchaseDate = "Informe a data da compra.";
  }
  if (!Number.isInteger(input.installmentCount) || input.installmentCount < 1 || input.installmentCount > 36) {
    errors.installments = "A quantidade de parcelas vai de 1 a 36.";
  }
  if (!input.cardId)
    errors.cardId = "Escolha o cartão.";
  return errors;
}
function validateFinancingInput(input) {
  const errors = {};
  if (!input.description.trim())
    errors.description = "Informe a descrição.";
  if (input.installmentCents === null) {
    errors.amount = "Informe o valor de cada parcela, como 450,00.";
  } else if (!Number.isInteger(input.installmentCents) || input.installmentCents <= 0) {
    errors.amount = "O valor da parcela precisa ser maior que zero.";
  }
  if (!Number.isInteger(input.installmentCount) || input.installmentCount < 1 || input.installmentCount > 60) {
    errors.installments = "A quantidade de meses vai de 1 a 60.";
  }
  if (!isISODate(input.firstDueDate)) {
    errors.firstDueDate = "Informe o primeiro vencimento.";
  }
  if (!input.accountId)
    errors.accountId = "Escolha a conta de débito.";
  return errors;
}
function validateInvoicePaymentInput(input) {
  const errors = {};
  if (input.amountCents === null) {
    errors.amount = "Informe o valor do pagamento, como 500,00.";
  } else if (!Number.isInteger(input.amountCents) || input.amountCents <= 0) {
    errors.amount = "O pagamento precisa ser maior que zero.";
  } else if (input.amountCents > input.remainingCents) {
    errors.amount = "O pagamento não pode passar do restante da fatura.";
  }
  if (!isISODate(input.paymentDate)) {
    errors.paymentDate = "Informe a data do pagamento.";
  }
  if (!input.accountId)
    errors.accountId = "Escolha a conta que paga.";
  return errors;
}

// src/App.tsx
var jsx_runtime2 = __toESM(require_jsx_runtime());
var PdfImportScreen = import_react.lazy(() => (__preload("7aktjscn"), import("./chunk-7aktjscn.js")).then((module) => ({
  default: module.PdfImportScreen
})));
var COLORS = ["#16a34a", "#65a30d", "#14b8a6", "#0ea5e9", "#f59e0b", "#f43f5e", "#8b5cf6"];
var CATEGORY_ICONS = {
  tag: Tag,
  home: House,
  cart: ShoppingCart,
  utensils: UtensilsCrossed,
  car: Car,
  fuel: Fuel,
  bus: Bus,
  zap: Zap,
  lightbulb: Lightbulb,
  wifi: Wifi,
  smartphone: Smartphone,
  heart: Heart,
  pill: Pill,
  graduation: GraduationCap,
  clapperboard: Clapperboard,
  dumbbell: Dumbbell,
  bag: ShoppingBag,
  shirt: Shirt,
  scissors: Scissors,
  paw: PawPrint,
  baby: Baby,
  briefcase: Briefcase,
  subscriptions: RefreshCcw,
  plane: Plane,
  gift: Gift,
  wrench: Wrench,
  taxes: ReceiptText,
  investments: TrendingUp,
  wallet: Wallet
};
var CATEGORY_ICON_LABELS = {
  tag: "Outros",
  home: "Moradia",
  cart: "Mercado",
  utensils: "Alimentação",
  car: "Carro",
  fuel: "Combustível",
  bus: "Transporte",
  zap: "Energia",
  lightbulb: "Contas da casa",
  wifi: "Internet",
  smartphone: "Celular",
  heart: "Saúde",
  pill: "Farmácia",
  graduation: "Educação",
  clapperboard: "Lazer",
  dumbbell: "Academia",
  bag: "Compras",
  shirt: "Roupas",
  scissors: "Beleza",
  paw: "Pets",
  baby: "Bebê/filhos",
  briefcase: "Trabalho",
  subscriptions: "Assinaturas",
  plane: "Viagem",
  gift: "Presentes",
  wrench: "Manutenção",
  taxes: "Impostos/taxas",
  investments: "Investimentos",
  wallet: "Renda"
};
var ACCOUNT_TYPES = {
  banco: "Banco",
  carteira: "Carteira",
  outro: "Outro"
};
function App() {
  const queryClient = useQueryClient();
  const [tab, setTab] = import_react.useState("inicio");
  const [notice, setNotice] = import_react.useState("");
  const [month, setMonth] = import_react.useState(monthKey(todayLocalISO()));
  const [personFilter, setPersonFilter] = import_react.useState("");
  const [txForm, setTxForm] = import_react.useState(null);
  const [invoiceView, setInvoiceView] = import_react.useState(null);
  const [payTarget, setPayTarget] = import_react.useState(null);
  const [anticipateTarget, setAnticipateTarget] = import_react.useState(null);
  const [lastAnticipationId, setLastAnticipationId] = import_react.useState(null);
  const [undoPaymentTarget, setUndoPaymentTarget] = import_react.useState(null);
  const [unsettleTarget, setUnsettleTarget] = import_react.useState(null);
  const [form, setForm] = import_react.useState(null);
  const [deleteTarget, setDeleteTarget] = import_react.useState(null);
  const [deleteTx, setDeleteTx] = import_react.useState(null);
  const [confirmWipe, setConfirmWipe] = import_react.useState(false);
  const [wipeText, setWipeText] = import_react.useState("");
  const [maisSection, setMaisSection] = import_react.useState("criar");
  const [detailView, setDetailView] = import_react.useState(null);
  const [recurrenceForm, setRecurrenceForm] = import_react.useState(null);
  const [goalForm, setGoalForm] = import_react.useState(null);
  const [goalMovement, setGoalMovement] = import_react.useState(null);
  const [deleteRecurrenceTarget, setDeleteRecurrenceTarget] = import_react.useState(null);
  const [budgetForm, setBudgetForm] = import_react.useState(null);
  const [attachmentTarget, setAttachmentTarget] = import_react.useState(null);
  const openAttachment = (linkType, linkId, label) => setAttachmentTarget({ linkType, linkId, label });
  const stateQuery = useQuery({
    queryKey: ["state"],
    queryFn: () => api.getState({ today: todayLocalISO() })
  });
  const state = stateQuery.data;
  const actionMut = useMutation({
    mutationFn: (v) => v.run(),
    onSuccess: (data, v) => {
      setNotice(data.message);
      queryClient.invalidateQueries({ queryKey: ["state"] });
      if (data.ok)
        v.onDone?.();
    },
    onError: (error) => setNotice(`Não deu para concluir: ${error instanceof Error ? error.message : "erro inesperado"}`)
  });
  const run = (fn, onDone) => actionMut.mutate({ run: fn, onDone });
  const settleTransaction = (tx) => run(() => api.saveTransaction({
    id: tx.id,
    type: tx.type,
    description: tx.description,
    amountCents: tx.amountCents,
    competenceDate: tx.competenceDate,
    dueDate: tx.dueDate,
    paymentDate: todayLocalISO(),
    status: "liquidado",
    personId: tx.personId,
    categoryId: tx.categoryId,
    subcategoryId: tx.subcategoryId,
    accountId: tx.accountId,
    destinationAccountId: tx.destinationAccountId,
    cardId: tx.cardId
  }));
  const notices = import_react.useMemo(() => state ? buildNotices(state.transactions, state.cards, state.invoicePayments, todayLocalISO(), state.notificationSettings, state.dismissedNotices) : [], [state]);
  const openNotices = notices.filter((notice) => !notice.dismissed);
  import_react.useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab, maisSection, detailView, invoiceView?.cardId]);
  import_react.useEffect(() => {
    try {
      if (typeof Notification === "undefined" || Notification.permission !== "granted" || localStorage.getItem("financas-v2-notificacoes-aparelho") !== "1") {
        return;
      }
      const notified = new Set(JSON.parse(localStorage.getItem("financas-v2-avisos-notificados") ?? "[]"));
      let changed = false;
      for (const notice of openNotices) {
        if (notice.daysUntil > 0 || notified.has(notice.key))
          continue;
        new Notification(`Finanças v2 · ${notice.title}`, {
          body: notice.detail
        });
        notified.add(notice.key);
        changed = true;
      }
      if (changed) {
        localStorage.setItem("financas-v2-avisos-notificados", JSON.stringify([...notified].slice(-200)));
      }
    } catch {}
  }, [openNotices.length]);
  return /* @__PURE__ */ jsx_runtime2.jsxs("div", {
    className: "min-h-screen bg-[var(--bg)] text-[var(--text)]",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx(SafeAreaTopScrim, {
        backgroundColor: "var(--bg)"
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("main", {
        className: "mx-auto w-full max-w-3xl px-4 pb-44 pt-5",
        children: [
          notice && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            role: "status",
            className: "mt-4 flex items-start justify-between gap-3 rounded-[20px] bg-[var(--surface)] px-4 py-3 text-sm",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                children: notice
              }),
              lastAnticipationId && /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                type: "button",
                disabled: actionMut.isPending,
                onClick: () => run(() => api.undoAnticipation({
                  anticipationId: lastAnticipationId
                }), () => setLastAnticipationId(null)),
                className: "flex shrink-0 items-center gap-1 rounded-lg bg-[var(--surface)] px-2.5 py-1.5 text-xs font-bold text-[var(--accent)] disabled:opacity-60",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(Undo2, {
                    size: 14
                  }),
                  " Desfazer antecipação"
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                "aria-label": "Fechar aviso",
                onClick: () => {
                  setNotice("");
                  setLastAnticipationId(null);
                },
                className: "shrink-0 text-[var(--dim)]",
                children: /* @__PURE__ */ jsx_runtime2.jsx(X, {
                  size: 18
                })
              })
            ]
          }),
          stateQuery.isPending && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
            className: "mt-6",
            text: "Carregando…"
          }),
          stateQuery.error && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
            className: "mt-6",
            tone: "expense",
            text: "Não deu para carregar os dados.",
            children: /* @__PURE__ */ jsx_runtime2.jsx("button", {
              type: "button",
              onClick: () => void stateQuery.refetch(),
              className: "rounded-xl bg-[var(--accent)] px-4 py-2 font-semibold text-[var(--on-accent)]",
              children: "Tentar de novo"
            })
          }),
          state && state.accounts.length === 0 && tab === "inicio" && /* @__PURE__ */ jsx_runtime2.jsxs("section", {
            className: "mt-6 rounded-[20px] bg-[var(--surface)] px-4 py-4",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("h2", {
                className: "text-lg font-bold",
                children: "Nenhum dado por aqui"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("p", {
                className: "mt-1 text-sm text-[var(--dim)]",
                children: "Cadastre sua primeira conta para começar ou importe um backup em Mais → Dados."
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "mt-4 flex flex-wrap gap-2",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("button", {
                    type: "button",
                    onClick: () => setForm({ kind: "account", item: null }),
                    className: "rounded-xl bg-[var(--accent)] px-4 py-2 font-semibold text-[var(--on-accent)]",
                    children: "Cadastrar conta"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("button", {
                    type: "button",
                    onClick: () => {
                      setMaisSection("dados");
                      setTab("mais");
                    },
                    className: "rounded-xl bg-[var(--surface-2)] px-4 py-2 font-semibold",
                    children: "Importar backup"
                  })
                ]
              })
            ]
          }),
          state && (state.accounts.length > 0 || tab !== "inicio") && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
            children: [
              tab === "inicio" && detailView && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "mt-6",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                    type: "button",
                    onClick: () => setDetailView(null),
                    className: "flex items-center gap-1.5 rounded-xl bg-[var(--surface)] px-3 py-2 text-sm font-bold text-[var(--accent)]",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx(ChevronLeft, {
                        size: 16
                      }),
                      " Voltar ao Início"
                    ]
                  }),
                  detailView === "avisos" && /* @__PURE__ */ jsx_runtime2.jsx(NoticesListScreen, {
                    state,
                    notices,
                    busy: actionMut.isPending,
                    run,
                    onOpenTransaction: (tx) => setTxForm({ item: tx, initialType: tx.type }),
                    onOpenInvoice: (cardId, invoiceMonth) => {
                      setDetailView(null);
                      setTab("cartoes");
                      setInvoiceView({ cardId, month: invoiceMonth });
                    },
                    onOpenSettings: () => {
                      setDetailView(null);
                      setMaisSection("configurar");
                      setTab("mais");
                    }
                  })
                ]
              }),
              tab === "inicio" && !detailView && /* @__PURE__ */ jsx_runtime2.jsx(Dashboard, {
                state,
                month,
                onMonthChange: setMonth,
                personFilter,
                onPersonFilterChange: setPersonFilter,
                onNew: (type) => setTxForm({ item: null, initialType: type }),
                onEdit: (tx) => setTxForm({ item: tx, initialType: tx.type }),
                onGoTab: setTab,
                onOpenInvoices: (cardId, invoiceMonth) => {
                  setTab("cartoes");
                  setInvoiceView({ cardId, month: invoiceMonth });
                },
                onOpenAttachment: (tx) => openAttachment("transaction", tx.id, tx.description),
                onSettle: settleTransaction,
                onPayInvoice: (cardId, invoiceMonth) => setPayTarget({ cardId, month: invoiceMonth }),
                busy: actionMut.isPending,
                run,
                onEditGoal: (item) => setGoalForm({ item }),
                onMoveGoal: (goal, kind) => setGoalMovement({ goal, kind })
              }),
              tab === "transacoes" && /* @__PURE__ */ jsx_runtime2.jsx(TransactionsList, {
                state,
                month,
                onMonthChange: setMonth,
                onNew: (type) => setTxForm({ item: null, initialType: type }),
                onEdit: (tx) => setTxForm({ item: tx, initialType: tx.type }),
                onDelete: (tx) => setDeleteTx(tx),
                onSettle: settleTransaction,
                onUnsettle: (tx) => setUnsettleTarget(tx),
                onAnticipate: (tx) => setAnticipateTarget(tx),
                onOpenAttachment: (tx) => openAttachment("transaction", tx.id, tx.description)
              }),
              tab === "orcamento" && /* @__PURE__ */ jsx_runtime2.jsx(BudgetScreen, {
                state,
                month,
                onMonthChange: setMonth,
                personFilter,
                onPersonFilterChange: setPersonFilter,
                busy: actionMut.isPending,
                onDefine: (categoryId) => setBudgetForm({ categoryId }),
                onDelete: (categoryId) => run(() => api.deleteBudget({ categoryId, month })),
                onCopy: (fromMonth, overwrite) => run(() => api.copyBudgets({ fromMonth, toMonth: month, overwrite }))
              }),
              tab === "contas" && /* @__PURE__ */ jsx_runtime2.jsxs("section", {
                className: "mt-6",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("h2", {
                    className: "text-lg font-bold",
                    children: "Contas"
                  }),
                  state.accounts.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                    className: "mb-3 mt-0.5 text-sm text-[var(--dim)]",
                    children: [
                      "Saldos aqui; criar ou editar conta é em",
                      " ",
                      /* @__PURE__ */ jsx_runtime2.jsx("button", {
                        type: "button",
                        onClick: () => {
                          setMaisSection("criar");
                          setTab("mais");
                        },
                        className: "font-semibold text-[var(--accent)]",
                        children: "Mais → Criar"
                      }),
                      "."
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                    className: "space-y-3",
                    children: [
                      state.accounts.map((account) => /* @__PURE__ */ jsx_runtime2.jsxs("article", {
                        className: "rounded-3xl bg-[var(--surface)] p-4",
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx("div", {
                            className: "flex items-start justify-between gap-3",
                            children: /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                              children: [
                                /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
                                  className: "flex items-center gap-2 font-bold",
                                  children: [
                                    /* @__PURE__ */ jsx_runtime2.jsx("span", {
                                      className: "h-3 w-3 rounded-full",
                                      style: { background: account.color }
                                    }),
                                    account.name,
                                    account.archived && /* @__PURE__ */ jsx_runtime2.jsx(ArchivedBadge, {})
                                  ]
                                }),
                                /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                                  className: "mt-0.5 text-sm text-[var(--dim)]",
                                  children: [
                                    ACCOUNT_TYPES[account.type],
                                    " · saldo inicial",
                                    " ",
                                    formatBRL(account.initialBalanceCents),
                                    " em",
                                    " ",
                                    formatDateBR(account.initialDate)
                                  ]
                                })
                              ]
                            })
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                            className: "mt-3 grid grid-cols-2 gap-3 text-sm",
                            children: [
                              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                                children: [
                                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                                    className: "text-xs text-[var(--dim)]",
                                    children: "Disponível para usar"
                                  }),
                                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                                    className: "money text-lg font-bold",
                                    children: formatBRL(accountRealBalance(account, state.transactions, state.invoicePayments) - reservedInAccountCents(account.id, state.goals, state.goalMovements))
                                  })
                                ]
                              }),
                              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                                children: [
                                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                                    className: "text-xs text-[var(--dim)]",
                                    children: "Nas contas (total)"
                                  }),
                                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                                    className: "money text-lg font-bold",
                                    children: formatBRL(accountRealBalance(account, state.transactions, state.invoicePayments))
                                  })
                                ]
                              }),
                              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                                children: [
                                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                                    className: "text-xs text-[var(--dim)]",
                                    children: "Reservado em metas nesta conta"
                                  }),
                                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                                    className: "money text-lg font-bold text-[var(--accent)]",
                                    children: formatBRL(reservedInAccountCents(account.id, state.goals, state.goalMovements))
                                  })
                                ]
                              }),
                              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                                children: [
                                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                                    className: "text-xs text-[var(--dim)]",
                                    children: "Disponível previsto (todas as pendências, sem a reserva)"
                                  }),
                                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                                    className: "money text-lg font-bold",
                                    children: formatBRL(accountForecastBalance(account, state.transactions, state.invoicePayments, state.cards) - reservedInAccountCents(account.id, state.goals, state.goalMovements))
                                  })
                                ]
                              })
                            ]
                          })
                        ]
                      }, account.id)),
                      state.accounts.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                        className: "mt-3",
                        text: "Nenhuma conta cadastrada ainda. Crie em Mais → Criar."
                      })
                    ]
                  })
                ]
              }),
              tab === "cartoes" && (invoiceView ? /* @__PURE__ */ jsx_runtime2.jsx(InvoicesScreen, {
                state,
                cardId: invoiceView.cardId,
                month: invoiceView.month,
                onMonthChange: (invoiceMonth) => setInvoiceView({ cardId: invoiceView.cardId, month: invoiceMonth }),
                onSelectCard: (cardId) => setInvoiceView({ cardId, month: invoiceView.month }),
                onBack: () => setInvoiceView(null),
                onPay: (cardId, invoiceMonth) => setPayTarget({ cardId, month: invoiceMonth }),
                onUndoPayment: (payment) => setUndoPaymentTarget(payment),
                onEdit: (tx) => setTxForm({ item: tx, initialType: tx.type }),
                onDelete: (tx) => setDeleteTx(tx),
                onAnticipate: (tx) => setAnticipateTarget(tx),
                onOpenAttachment: openAttachment,
                onNewPurchase: (cardId) => setTxForm({
                  item: null,
                  initialType: "despesa",
                  initialMethod: "cartao",
                  initialCardId: cardId
                })
              }) : /* @__PURE__ */ jsx_runtime2.jsxs("section", {
                className: "mt-6",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("h2", {
                    className: "text-lg font-bold",
                    children: "Cartões"
                  }),
                  state.cards.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                    className: "mb-3 mt-0.5 text-sm text-[var(--dim)]",
                    children: [
                      "Limite e faturas aqui — pagar libera limite. Criar ou editar cartão é em",
                      " ",
                      /* @__PURE__ */ jsx_runtime2.jsx("button", {
                        type: "button",
                        onClick: () => {
                          setMaisSection("criar");
                          setTab("mais");
                        },
                        className: "font-semibold text-[var(--accent)]",
                        children: "Mais → Criar"
                      }),
                      "."
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                    className: "space-y-3",
                    children: [
                      state.cards.map((card) => {
                        const used = cardUsedLimit(card, state.transactions, state.invoicePayments);
                        const nextInvoice = nextOpenInvoice(state, card);
                        const defaultAccount = state.accounts.find((a) => a.id === card.defaultAccountId);
                        return /* @__PURE__ */ jsx_runtime2.jsxs("article", {
                          className: "rounded-3xl bg-[var(--surface)] p-4",
                          children: [
                            /* @__PURE__ */ jsx_runtime2.jsx("div", {
                              className: "flex items-start justify-between gap-3",
                              children: /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                                children: [
                                  /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
                                    className: "flex items-center gap-2 font-bold",
                                    children: [
                                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                                        className: "h-3 w-3 rounded-full",
                                        style: { background: card.color }
                                      }),
                                      card.name,
                                      card.archived && /* @__PURE__ */ jsx_runtime2.jsx(ArchivedBadge, {})
                                    ]
                                  }),
                                  /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                                    className: "mt-0.5 text-sm text-[var(--dim)]",
                                    children: [
                                      "Fecha dia ",
                                      card.closingDay,
                                      " · vence dia ",
                                      card.dueDay,
                                      defaultAccount ? ` · paga por ${defaultAccount.name}` : " · sem conta padrão"
                                    ]
                                  })
                                ]
                              })
                            }),
                            /* @__PURE__ */ jsx_runtime2.jsx(LimitBar, {
                              used,
                              limit: card.limitCents,
                              color: card.color
                            }),
                            /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                              className: "mt-2 flex flex-wrap justify-between gap-2 text-sm",
                              children: [
                                /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                  className: "text-[var(--dim)]",
                                  children: [
                                    "Usado",
                                    " ",
                                    /* @__PURE__ */ jsx_runtime2.jsx("span", {
                                      className: "money font-semibold text-[var(--text)]",
                                      children: formatBRL(used)
                                    }),
                                    " ",
                                    "de ",
                                    formatBRL(card.limitCents)
                                  ]
                                }),
                                /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                  className: "money font-bold",
                                  style: {
                                    color: card.limitCents - used < 0 ? "var(--expense)" : undefined
                                  },
                                  children: [
                                    formatBRL(card.limitCents - used),
                                    " disponível"
                                  ]
                                })
                              ]
                            }),
                            nextInvoice ? /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                              className: "mt-2 text-sm text-[var(--dim)]",
                              children: [
                                "Próxima fatura (",
                                formatMonthBR(nextInvoice.month),
                                "):",
                                " ",
                                /* @__PURE__ */ jsx_runtime2.jsx("span", {
                                  className: "money font-semibold text-[var(--text)]",
                                  children: formatBRL(nextInvoice.remainingCents)
                                }),
                                " ",
                                "restantes",
                                nextInvoice.paidCents > 0 ? ` de ${formatBRL(nextInvoice.totalCents)}` : "",
                                " ",
                                "· vence ",
                                formatDateBR(nextInvoice.dueDate),
                                nextInvoice.overdue ? " · vencida" : ""
                              ]
                            }) : /* @__PURE__ */ jsx_runtime2.jsx("p", {
                              className: "mt-2 text-sm text-[var(--dim)]",
                              children: "Nenhuma fatura em aberto."
                            }),
                            /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                              className: "mt-3 grid grid-cols-2 gap-2",
                              children: [
                                /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                                  type: "button",
                                  "aria-label": `Ver faturas do ${card.name}`,
                                  onClick: () => setInvoiceView({
                                    cardId: card.id,
                                    month: nextInvoice?.month ?? monthKey(todayLocalISO())
                                  }),
                                  className: "flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-3 py-2.5 text-sm font-bold text-[var(--on-accent)]",
                                  children: [
                                    /* @__PURE__ */ jsx_runtime2.jsx(Receipt, {
                                      size: 16
                                    }),
                                    " Ver faturas"
                                  ]
                                }),
                                /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                                  type: "button",
                                  "aria-label": `Nova compra no ${card.name}`,
                                  disabled: card.archived,
                                  onClick: () => setTxForm({
                                    item: null,
                                    initialType: "despesa",
                                    initialMethod: "cartao",
                                    initialCardId: card.id
                                  }),
                                  className: "flex items-center justify-center gap-1.5 rounded-xl bg-[var(--surface-2)] px-3 py-2.5 text-sm font-bold text-[var(--accent)] disabled:opacity-40",
                                  children: [
                                    /* @__PURE__ */ jsx_runtime2.jsx(Plus, {
                                      size: 16
                                    }),
                                    " Nova compra"
                                  ]
                                })
                              ]
                            })
                          ]
                        }, card.id);
                      }),
                      state.cards.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                        className: "mt-3",
                        text: "Nenhum cartão cadastrado ainda. Crie em Mais → Criar."
                      })
                    ]
                  })
                ]
              })),
              tab === "mais" && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("div", {
                    className: "mt-6 grid grid-cols-3 gap-1 rounded-2xl bg-[var(--surface)] p-1",
                    role: "group",
                    "aria-label": "Seções de Mais",
                    children: [
                      ["criar", "Criar"],
                      ["configurar", "Configurar"],
                      ["dados", "Dados"]
                    ].map(([value, label]) => /* @__PURE__ */ jsx_runtime2.jsx("button", {
                      type: "button",
                      "aria-pressed": maisSection === value,
                      onClick: () => setMaisSection(value),
                      className: "rounded-xl px-1 py-2 text-sm font-bold",
                      style: {
                        background: maisSection === value ? "var(--accent)" : "transparent",
                        color: maisSection === value ? "var(--on-accent)" : "var(--dim)"
                      },
                      children: label
                    }, value))
                  }),
                  maisSection === "criar" && /* @__PURE__ */ jsx_runtime2.jsxs("section", {
                    className: "mt-5 space-y-8",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx("h2", {
                            className: "mb-3 text-lg font-bold",
                            children: "Criar novo"
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsx("div", {
                            className: "grid grid-cols-2 gap-2",
                            children: [
                              ["Nova meta", Target, () => setGoalForm({ item: null })],
                              ["Nova recorrência", Repeat, () => setRecurrenceForm({ item: null })],
                              ["Novo cartão", CreditCard, () => setForm({ kind: "card", item: null })],
                              ["Nova conta", Landmark, () => setForm({ kind: "account", item: null })],
                              ["Nova pessoa", Users, () => setForm({ kind: "person", item: null })],
                              ["Nova categoria", Tag, () => setForm({ kind: "category", item: null })]
                            ].map(([label, Icon, onClick]) => /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                              type: "button",
                              onClick,
                              className: "flex items-center gap-2.5 rounded-2xl bg-[var(--surface)] px-4 py-3.5 text-left font-bold",
                              children: [
                                /* @__PURE__ */ jsx_runtime2.jsx("span", {
                                  className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--surface-2)] text-[var(--accent)]",
                                  children: /* @__PURE__ */ jsx_runtime2.jsx(Icon, {
                                    size: 18
                                  })
                                }),
                                label
                              ]
                            }, label))
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsx("p", {
                            className: "mt-2 px-1 text-xs leading-relaxed text-[var(--dim)]",
                            children: "Meta nova já nasce na tela inicial, em Metas e reservas, com progresso e guardar/retirar por lá."
                          })
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx(RecurrencesScreen, {
                        state,
                        busy: actionMut.isPending,
                        run,
                        onNew: () => setRecurrenceForm({ item: null }),
                        onEdit: (item) => setRecurrenceForm({ item }),
                        onDelete: (item) => setDeleteRecurrenceTarget(item)
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx(SectionTitle, {
                            title: "Contas",
                            actionLabel: "Nova conta",
                            onAction: () => setForm({ kind: "account", item: null }),
                            plus: true
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                            className: "space-y-2",
                            children: [
                              state.accounts.map((account) => /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                                className: "flex items-center justify-between gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3",
                                children: [
                                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                    className: "min-w-0",
                                    children: [
                                      /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                        className: "flex items-center gap-2 font-semibold",
                                        children: [
                                          /* @__PURE__ */ jsx_runtime2.jsx("span", {
                                            className: "h-3 w-3 shrink-0 rounded-full",
                                            style: { background: account.color }
                                          }),
                                          account.name,
                                          account.archived && /* @__PURE__ */ jsx_runtime2.jsx(ArchivedBadge, {})
                                        ]
                                      }),
                                      /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                        className: "mt-0.5 block text-xs text-[var(--dim)]",
                                        children: [
                                          ACCOUNT_TYPES[account.type],
                                          " · saldo na aba Contas"
                                        ]
                                      })
                                    ]
                                  }),
                                  /* @__PURE__ */ jsx_runtime2.jsx(RecordActions, {
                                    name: account.name,
                                    archived: account.archived,
                                    onEdit: () => setForm({ kind: "account", item: account }),
                                    onArchive: () => run(() => api.setArchived({
                                      kind: "account",
                                      id: account.id,
                                      archived: !account.archived
                                    })),
                                    onDelete: () => setDeleteTarget({
                                      kind: "account",
                                      id: account.id,
                                      name: account.name
                                    })
                                  })
                                ]
                              }, account.id)),
                              state.accounts.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                                text: "Nenhuma conta cadastrada ainda."
                              })
                            ]
                          })
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx(SectionTitle, {
                            title: "Cartões",
                            actionLabel: "Novo cartão",
                            onAction: () => setForm({ kind: "card", item: null }),
                            plus: true
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                            className: "space-y-2",
                            children: [
                              state.cards.map((card) => {
                                const defaultAccount = state.accounts.find((a) => a.id === card.defaultAccountId);
                                return /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                                  className: "flex items-center justify-between gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3",
                                  children: [
                                    /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                      className: "min-w-0",
                                      children: [
                                        /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                          className: "flex items-center gap-2 font-semibold",
                                          children: [
                                            /* @__PURE__ */ jsx_runtime2.jsx("span", {
                                              className: "h-3 w-3 shrink-0 rounded-full",
                                              style: { background: card.color }
                                            }),
                                            card.name,
                                            card.archived && /* @__PURE__ */ jsx_runtime2.jsx(ArchivedBadge, {})
                                          ]
                                        }),
                                        /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                          className: "mt-0.5 block text-xs text-[var(--dim)]",
                                          children: [
                                            "Fecha dia ",
                                            card.closingDay,
                                            " · vence dia ",
                                            card.dueDay,
                                            defaultAccount ? ` · paga por ${defaultAccount.name}` : " · sem conta padrão",
                                            " · limite e faturas na aba Cartões"
                                          ]
                                        })
                                      ]
                                    }),
                                    /* @__PURE__ */ jsx_runtime2.jsx(RecordActions, {
                                      name: card.name,
                                      archived: card.archived,
                                      onEdit: () => setForm({ kind: "card", item: card }),
                                      onArchive: () => run(() => api.setArchived({
                                        kind: "card",
                                        id: card.id,
                                        archived: !card.archived
                                      })),
                                      onDelete: () => setDeleteTarget({
                                        kind: "card",
                                        id: card.id,
                                        name: card.name
                                      })
                                    })
                                  ]
                                }, card.id);
                              }),
                              state.cards.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                                text: "Nenhum cartão cadastrado ainda."
                              })
                            ]
                          })
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx(SectionTitle, {
                            title: "Pessoas",
                            actionLabel: "Nova pessoa",
                            onAction: () => setForm({ kind: "person", item: null }),
                            plus: true
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                            className: "space-y-2",
                            children: [
                              state.people.map((person) => /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                                className: "flex items-center justify-between rounded-2xl bg-[var(--surface)] px-4 py-3",
                                children: [
                                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                    className: "flex items-center gap-2 font-semibold",
                                    children: [
                                      /* @__PURE__ */ jsx_runtime2.jsx(Users, {
                                        size: 17,
                                        className: "text-[var(--accent)]"
                                      }),
                                      person.name,
                                      person.archived && /* @__PURE__ */ jsx_runtime2.jsx(ArchivedBadge, {})
                                    ]
                                  }),
                                  /* @__PURE__ */ jsx_runtime2.jsx(RecordActions, {
                                    name: person.name,
                                    archived: person.archived,
                                    onEdit: () => setForm({ kind: "person", item: person }),
                                    onArchive: () => run(() => api.setArchived({
                                      kind: "person",
                                      id: person.id,
                                      archived: !person.archived
                                    })),
                                    onDelete: () => setDeleteTarget({
                                      kind: "person",
                                      id: person.id,
                                      name: person.name
                                    })
                                  })
                                ]
                              }, person.id)),
                              state.people.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                                text: "Nenhuma pessoa cadastrada ainda."
                              })
                            ]
                          })
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx(SectionTitle, {
                            title: "Categorias",
                            actionLabel: "Nova categoria",
                            onAction: () => setForm({ kind: "category", item: null }),
                            plus: true
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                            className: "space-y-3",
                            children: [
                              state.categories.map((category) => {
                                const Icon = CATEGORY_ICONS[category.icon] ?? Tag;
                                const subs = state.subcategories.filter((s) => s.categoryId === category.id);
                                return /* @__PURE__ */ jsx_runtime2.jsxs("article", {
                                  className: "rounded-3xl bg-[var(--surface)] p-4",
                                  children: [
                                    /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                                      className: "flex items-center justify-between gap-3",
                                      children: [
                                        /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
                                          className: "flex items-center gap-2 font-bold",
                                          children: [
                                            /* @__PURE__ */ jsx_runtime2.jsx("span", {
                                              className: "flex h-8 w-8 items-center justify-center rounded-xl",
                                              style: { background: `${category.color}33`, color: category.color },
                                              children: /* @__PURE__ */ jsx_runtime2.jsx(Icon, {
                                                size: 17
                                              })
                                            }),
                                            category.name,
                                            category.archived && /* @__PURE__ */ jsx_runtime2.jsx(ArchivedBadge, {})
                                          ]
                                        }),
                                        /* @__PURE__ */ jsx_runtime2.jsx(RecordActions, {
                                          name: category.name,
                                          archived: category.archived,
                                          onEdit: () => setForm({ kind: "category", item: category }),
                                          onArchive: () => run(() => api.setArchived({
                                            kind: "category",
                                            id: category.id,
                                            archived: !category.archived
                                          })),
                                          onDelete: () => setDeleteTarget({
                                            kind: "category",
                                            id: category.id,
                                            name: category.name
                                          })
                                        })
                                      ]
                                    }),
                                    /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                                      className: "mt-3 space-y-1.5",
                                      children: [
                                        subs.map((sub) => /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                                          className: "flex items-center justify-between rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm",
                                          children: [
                                            /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                              className: "flex items-center gap-2",
                                              children: [
                                                sub.name,
                                                sub.archived && /* @__PURE__ */ jsx_runtime2.jsx(ArchivedBadge, {})
                                              ]
                                            }),
                                            /* @__PURE__ */ jsx_runtime2.jsx(RecordActions, {
                                              name: sub.name,
                                              archived: sub.archived,
                                              small: true,
                                              onEdit: () => setForm({
                                                kind: "subcategory",
                                                item: sub,
                                                categoryId: category.id
                                              }),
                                              onArchive: () => run(() => api.setArchived({
                                                kind: "subcategory",
                                                id: sub.id,
                                                archived: !sub.archived
                                              })),
                                              onDelete: () => setDeleteTarget({
                                                kind: "subcategory",
                                                id: sub.id,
                                                name: sub.name
                                              })
                                            })
                                          ]
                                        }, sub.id)),
                                        /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                                          type: "button",
                                          onClick: () => setForm({
                                            kind: "subcategory",
                                            item: null,
                                            categoryId: category.id
                                          }),
                                          className: "flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-sm font-semibold text-[var(--accent)]",
                                          children: [
                                            /* @__PURE__ */ jsx_runtime2.jsx(Plus, {
                                              size: 16
                                            }),
                                            " Nova subcategoria em ",
                                            category.name
                                          ]
                                        })
                                      ]
                                    })
                                  ]
                                }, category.id);
                              }),
                              state.categories.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                                text: "Nenhuma categoria cadastrada ainda."
                              })
                            ]
                          })
                        ]
                      })
                    ]
                  }),
                  maisSection === "configurar" && /* @__PURE__ */ jsx_runtime2.jsxs("section", {
                    className: "mt-5 space-y-5",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx(NotificationSettingsScreen, {
                        state,
                        busy: actionMut.isPending,
                        run,
                        openNoticesCount: openNotices.length,
                        onOpenNotices: () => {
                          setTab("inicio");
                          setDetailView("avisos");
                        }
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                        className: "rounded-3xl bg-[var(--surface)] p-5",
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsxs("h2", {
                            className: "flex items-center gap-2 text-lg font-bold",
                            children: [
                              /* @__PURE__ */ jsx_runtime2.jsx(PiggyBank, {
                                size: 20,
                                className: "text-[var(--accent)]"
                              }),
                              "Regras do orçamento"
                            ]
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsx("p", {
                            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
                            children: "Meta mensal por categoria. Mês sem meta própria herda a mais recente anterior, rotulada “herdada” — editar cria meta própria do mês e excluir a própria volta a herdar. O gasto é por competência, separado em já pago × a pagar, e pagamento de fatura não conta de novo. As metas de cada mês são definidas e acompanhadas na aba Orçamento."
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsx("button", {
                            type: "button",
                            onClick: () => setTab("orcamento"),
                            className: "mt-3 rounded-xl bg-[var(--surface-2)] px-4 py-2.5 text-sm font-bold text-[var(--accent)]",
                            children: "Abrir Orçamento"
                          })
                        ]
                      })
                    ]
                  }),
                  maisSection === "dados" && /* @__PURE__ */ jsx_runtime2.jsxs("section", {
                    className: "mt-5",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                        className: "flex flex-wrap gap-2",
                        role: "group",
                        "aria-label": "Ir para",
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx("button", {
                            type: "button",
                            onClick: () => document.getElementById("dados-pdf")?.scrollIntoView({ behavior: "smooth" }),
                            className: "rounded-xl bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--accent)]",
                            children: "Fatura do cartão (PDF)"
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsx("button", {
                            type: "button",
                            onClick: () => document.getElementById("dados-backup")?.scrollIntoView({ behavior: "smooth" }),
                            className: "rounded-xl bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--accent)]",
                            children: "Backup e importar da v1"
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsx("button", {
                            type: "button",
                            onClick: () => document.getElementById("dados-historico")?.scrollIntoView({ behavior: "smooth" }),
                            className: "rounded-xl bg-[var(--surface)] px-4 py-2 text-sm font-bold text-[var(--accent)]",
                            children: "Histórico"
                          })
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx("div", {
                        id: "dados-pdf",
                        className: "scroll-mt-4",
                        children: /* @__PURE__ */ jsx_runtime2.jsx(import_react.Suspense, {
                          fallback: /* @__PURE__ */ jsx_runtime2.jsx("p", {
                            className: "mt-6 text-sm text-[var(--dim)]",
                            children: "Carregando o importador…"
                          }),
                          children: /* @__PURE__ */ jsx_runtime2.jsx(PdfImportScreen, {
                            state
                          })
                        })
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx("div", {
                        id: "dados-backup",
                        className: "scroll-mt-4",
                        children: /* @__PURE__ */ jsx_runtime2.jsx(BackupScreen, {
                          state,
                          busy: actionMut.isPending,
                          run,
                          onImported: () => setTab("inicio")
                        })
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx("div", {
                        id: "dados-historico",
                        className: "scroll-mt-4",
                        children: /* @__PURE__ */ jsx_runtime2.jsx(HistoryScreen, {
                          state,
                          month,
                          onMonthChange: setMonth,
                          onOpenTransaction: (tx) => setTxForm({ item: tx, initialType: tx.type }),
                          onOpenInvoice: (cardId, invoiceMonth) => {
                            setTab("cartoes");
                            setInvoiceView({ cardId, month: invoiceMonth });
                          },
                          onOpenBudget: (budgetMonth) => {
                            setMonth(budgetMonth);
                            setTab("orcamento");
                          },
                          onOpenBackup: () => document.getElementById("dados-backup")?.scrollIntoView({ behavior: "smooth" }),
                          onUndoAnticipation: (anticipationId) => run(() => api.undoAnticipation({ anticipationId }))
                        })
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                        className: "mt-5 rounded-3xl bg-[var(--surface)] p-5",
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx("h2", {
                            className: "font-bold",
                            children: "Zerar dados"
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsx("p", {
                            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
                            children: "Apaga tudo o que está no aplicativo — lançamentos, contas, cartões, pessoas, categorias, orçamentos, metas, recorrências, pagamentos de fatura, comprovantes, histórico e configurações — e ele volta vazio, como no começo. Não tem volta: se quiser guardar uma cópia, exporte o backup acima antes."
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                            type: "button",
                            onClick: () => {
                              setWipeText("");
                              setConfirmWipe(true);
                            },
                            className: "mt-3 flex items-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-2 font-semibold text-[var(--expense)]",
                            children: [
                              /* @__PURE__ */ jsx_runtime2.jsx(Trash2, {
                                size: 16
                              }),
                              " Zerar dados"
                            ]
                          })
                        ]
                      })
                    ]
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsx("nav", {
        "aria-label": "Navegação principal",
        className: "app-nav pb-safe fixed inset-x-0 bottom-0",
        children: /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "mx-auto grid max-w-3xl grid-cols-6",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx(NavButton, {
              label: "Início",
              icon: House,
              active: tab === "inicio",
              badge: openNotices.length,
              onClick: () => {
                setTab("inicio");
                setDetailView(null);
              }
            }),
            /* @__PURE__ */ jsx_runtime2.jsx(NavButton, {
              label: "Transações",
              icon: ListOrdered,
              active: tab === "transacoes",
              onClick: () => setTab("transacoes")
            }),
            /* @__PURE__ */ jsx_runtime2.jsx(NavButton, {
              label: "Orçamento",
              icon: PiggyBank,
              active: tab === "orcamento",
              onClick: () => setTab("orcamento")
            }),
            /* @__PURE__ */ jsx_runtime2.jsx(NavButton, {
              label: "Contas",
              icon: Landmark,
              active: tab === "contas",
              onClick: () => setTab("contas")
            }),
            /* @__PURE__ */ jsx_runtime2.jsx(NavButton, {
              label: "Cartões",
              icon: CreditCard,
              active: tab === "cartoes",
              onClick: () => {
                setTab("cartoes");
                setInvoiceView(null);
              }
            }),
            /* @__PURE__ */ jsx_runtime2.jsx(NavButton, {
              label: "Mais",
              icon: Ellipsis,
              active: tab === "mais",
              onClick: () => setTab("mais")
            })
          ]
        })
      }),
      form?.kind === "account" && /* @__PURE__ */ jsx_runtime2.jsx(AccountForm, {
        item: form.item,
        busy: actionMut.isPending,
        onClose: () => setForm(null),
        onSubmit: (values) => run(() => api.saveAccount(values), () => setForm(null))
      }, form.item?.id ?? "nova-conta"),
      form?.kind === "person" && /* @__PURE__ */ jsx_runtime2.jsx(NameForm, {
        title: form.item ? "Editar pessoa" : "Nova pessoa",
        initial: form.item?.name ?? "",
        busy: actionMut.isPending,
        onClose: () => setForm(null),
        onSubmit: (name) => run(() => api.savePerson({ id: form.item?.id ?? null, name }), () => setForm(null))
      }, form.item?.id ?? "nova-pessoa"),
      form?.kind === "category" && /* @__PURE__ */ jsx_runtime2.jsx(CategoryForm, {
        item: form.item,
        busy: actionMut.isPending,
        onClose: () => setForm(null),
        onSubmit: (values) => run(() => api.saveCategory(values), () => setForm(null))
      }, form.item?.id ?? "nova-categoria"),
      form?.kind === "subcategory" && /* @__PURE__ */ jsx_runtime2.jsx(NameForm, {
        title: form.item ? "Editar subcategoria" : "Nova subcategoria",
        initial: form.item?.name ?? "",
        busy: actionMut.isPending,
        onClose: () => setForm(null),
        onSubmit: (name) => run(() => api.saveSubcategory({
          id: form.item?.id ?? null,
          categoryId: form.categoryId,
          name
        }), () => setForm(null))
      }, form.item?.id ?? `nova-sub-${form.categoryId}`),
      form?.kind === "card" && state && /* @__PURE__ */ jsx_runtime2.jsx(CardForm, {
        item: form.item,
        accounts: state.accounts.filter((a) => !a.archived),
        busy: actionMut.isPending,
        onClose: () => setForm(null),
        onSubmit: (values) => run(() => api.saveCard(values), () => setForm(null))
      }, form.item?.id ?? "novo-cartao"),
      txForm && state && /* @__PURE__ */ jsx_runtime2.jsx(TransactionForm, {
        state,
        item: txForm.item,
        initialType: txForm.initialType,
        initialMethod: txForm.initialMethod,
        initialCardId: txForm.initialCardId,
        busy: actionMut.isPending,
        onClose: () => setTxForm(null),
        onSubmit: (values) => run(() => api.saveTransaction(values), () => setTxForm(null)),
        onCreateCardPurchase: (values) => run(() => api.createCardPurchase(values), () => setTxForm(null)),
        onCreateFinancing: (values) => run(() => api.createFinancing(values), () => setTxForm(null)),
        onOpenAttachment: (tx) => openAttachment("transaction", tx.id, tx.description)
      }, txForm.item?.id ?? `novo-${txForm.initialType}-${txForm.initialMethod ?? "conta"}-${txForm.initialCardId ?? ""}`),
      anticipateTarget && state && /* @__PURE__ */ jsx_runtime2.jsx(AnticipateInstallmentsForm, {
        state,
        tx: anticipateTarget,
        busy: actionMut.isPending,
        onClose: () => setAnticipateTarget(null),
        onSubmit: (count, discountCents) => run(async () => {
          const result = await api.anticipateInstallments({
            groupId: anticipateTarget.groupId ?? "",
            count,
            discountCents,
            today: todayLocalISO()
          });
          if (result.ok && result.anticipationId) {
            setLastAnticipationId(result.anticipationId);
          }
          return result;
        }, () => setAnticipateTarget(null))
      }, anticipateTarget.id),
      payTarget && state && /* @__PURE__ */ jsx_runtime2.jsx(PayInvoiceForm, {
        state,
        cardId: payTarget.cardId,
        month: payTarget.month,
        busy: actionMut.isPending,
        onClose: () => setPayTarget(null),
        onSubmit: (values, file) => run(async () => {
          const paid = await api.payInvoice({
            cardId: payTarget.cardId,
            competenceMonth: payTarget.month,
            amountCents: values.amountCents,
            paymentDate: values.paymentDate,
            accountId: values.accountId
          });
          if (!paid.ok || !file || !paid.paymentId)
            return paid;
          const encoded = await fileToBase64(file);
          const attached = await api.attachFile({
            linkType: "invoice_payment",
            linkId: paid.paymentId,
            fileName: file.name,
            mimeType: file.type,
            dataBase64: encoded.dataBase64
          });
          return {
            ok: attached.ok,
            message: attached.ok ? `${paid.message} Comprovante anexado.` : `${paid.message} Mas o comprovante não entrou: ${attached.message}`
          };
        }, () => setPayTarget(null))
      }, `${payTarget.cardId}-${payTarget.month}`),
      undoPaymentTarget && state && /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
        title: "Desfazer pagamento da fatura?",
        onClose: () => setUndoPaymentTarget(null),
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "text-sm text-[var(--dim)]",
            children: [
              "O pagamento de",
              " ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: formatBRL(undoPaymentTarget.amountCents)
              }),
              " ",
              "da fatura de ",
              formatMonthBR(undoPaymentTarget.competenceMonth),
              " do",
              " ",
              nameOf(state.cards, undoPaymentTarget.cardId),
              ", feito em",
              " ",
              formatDateBR(undoPaymentTarget.paymentDate),
              " por",
              " ",
              nameOf(state.accounts, undoPaymentTarget.accountId),
              ", será desfeito. O dinheiro volta para a conta, o restante da fatura reaparece e o limite usado sobe de novo."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-5 flex flex-col gap-2",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                type: "button",
                disabled: actionMut.isPending,
                onClick: () => run(() => api.undoInvoicePayment({ id: undoPaymentTarget.id }), () => setUndoPaymentTarget(null)),
                className: "flex items-center justify-center gap-2 rounded-xl bg-[var(--expense)] px-4 py-2.5 font-semibold text-white",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(Undo2, {
                    size: 16
                  }),
                  " Desfazer este pagamento"
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: () => setUndoPaymentTarget(null),
                className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
                children: "Cancelar"
              })
            ]
          })
        ]
      }),
      unsettleTarget && /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
        title: "Desfazer liquidação?",
        onClose: () => setUnsettleTarget(null),
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "text-sm text-[var(--dim)]",
            children: [
              "“",
              unsettleTarget.description,
              "”",
              unsettleTarget.installmentNumber && unsettleTarget.installmentTotal ? ` (parcela ${unsettleTarget.installmentNumber}/${unsettleTarget.installmentTotal})` : "",
              " ",
              "de ",
              formatBRL(unsettleTarget.amountCents),
              " volta para",
              " ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: "pendente"
              }),
              ", com vencimento em",
              " ",
              formatDateBR(unsettleTarget.dueDate ?? unsettleTarget.competenceDate),
              ". O saldo da conta e o previsto são recalculados; os demais lançamentos do grupo não mudam."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-5 flex flex-col gap-2",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                type: "button",
                disabled: actionMut.isPending,
                onClick: () => run(() => api.unsettleTransaction({ id: unsettleTarget.id }), () => setUnsettleTarget(null)),
                className: "flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 font-semibold text-[var(--on-accent)]",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(Undo2, {
                    size: 16
                  }),
                  " Voltar para pendente"
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: () => setUnsettleTarget(null),
                className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
                children: "Cancelar"
              })
            ]
          })
        ]
      }),
      deleteTarget && state && /* @__PURE__ */ jsx_runtime2.jsx(DeleteRecordDialog, {
        target: deleteTarget,
        linkCount: countLinks(state, deleteTarget.kind, deleteTarget.id),
        busy: actionMut.isPending,
        onClose: () => setDeleteTarget(null),
        onArchive: () => run(() => api.setArchived({
          kind: deleteTarget.kind,
          id: deleteTarget.id,
          archived: true
        }), () => setDeleteTarget(null)),
        onDelete: () => run(() => api.deleteRecord({ kind: deleteTarget.kind, id: deleteTarget.id }), () => setDeleteTarget(null))
      }),
      deleteTx && state && /* @__PURE__ */ jsx_runtime2.jsx(DeleteTransactionDialog, {
        tx: deleteTx,
        state,
        busy: actionMut.isPending,
        onClose: () => setDeleteTx(null),
        onDelete: (scope) => run(() => api.deleteTransaction({ id: deleteTx.id, scope }), () => setDeleteTx(null))
      }),
      budgetForm && state && /* @__PURE__ */ jsx_runtime2.jsx(BudgetForm, {
        state,
        categoryId: budgetForm.categoryId,
        month,
        busy: actionMut.isPending,
        onClose: () => setBudgetForm(null),
        onSubmit: (categoryId, limitCents) => run(() => api.saveBudget({ categoryId, month, limitCents }), () => setBudgetForm(null))
      }, `${budgetForm.categoryId}-${month}`),
      attachmentTarget && state && /* @__PURE__ */ jsx_runtime2.jsx(AttachmentModal, {
        state,
        linkType: attachmentTarget.linkType,
        linkId: attachmentTarget.linkId,
        label: attachmentTarget.label,
        busy: actionMut.isPending,
        run,
        onClose: () => setAttachmentTarget(null)
      }, `${attachmentTarget.linkType}-${attachmentTarget.linkId}`),
      recurrenceForm && state && /* @__PURE__ */ jsx_runtime2.jsx(RecurrenceForm, {
        state,
        item: recurrenceForm.item,
        busy: actionMut.isPending,
        onClose: () => setRecurrenceForm(null),
        onSubmit: (values) => run(() => api.saveRecurrence({ ...values, today: todayLocalISO() }), () => setRecurrenceForm(null))
      }, recurrenceForm.item?.id ?? "nova-recorrencia"),
      goalForm && state && /* @__PURE__ */ jsx_runtime2.jsx(GoalForm, {
        state,
        item: goalForm.item,
        busy: actionMut.isPending,
        onClose: () => setGoalForm(null),
        onSubmit: (values) => run(() => api.saveGoal(values), () => {
          setGoalForm(null);
          if (!goalForm.item) {
            setDetailView(null);
            setTab("inicio");
          }
        })
      }, goalForm.item?.id ?? "nova-meta"),
      goalMovement && state && /* @__PURE__ */ jsx_runtime2.jsx(GoalMovementForm, {
        state,
        goal: goalMovement.goal,
        kind: goalMovement.kind,
        busy: actionMut.isPending,
        onClose: () => setGoalMovement(null),
        onSubmit: (values) => run(() => api.saveGoalMovement(values), () => setGoalMovement(null))
      }, `${goalMovement.goal.id}-${goalMovement.kind}`),
      deleteRecurrenceTarget && state && /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
        title: "Excluir série recorrente?",
        onClose: () => setDeleteRecurrenceTarget(null),
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "text-sm leading-relaxed text-[var(--dim)]",
            children: [
              "A série “",
              deleteRecurrenceTarget.description,
              "” e todas as ocorrências ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: "pendentes"
              }),
              " ",
              "serão apagadas. Ocorrências já liquidadas ficam como lançamento comum, sem apagar o passado. Não tem desfazer."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-5 flex flex-col gap-2",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                disabled: actionMut.isPending,
                onClick: () => run(() => api.deleteRecurrence({ id: deleteRecurrenceTarget.id }), () => setDeleteRecurrenceTarget(null)),
                className: "rounded-xl bg-[var(--expense)] px-4 py-2.5 font-semibold text-white",
                children: "Excluir série e pendentes"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: () => setDeleteRecurrenceTarget(null),
                className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
                children: "Cancelar"
              })
            ]
          })
        ]
      }),
      confirmWipe && /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
        title: "Zerar todos os dados?",
        onClose: () => setConfirmWipe(false),
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "text-sm leading-relaxed text-[var(--dim)]",
            children: [
              "Isso apaga ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: "tudo"
              }),
              " o que está no aplicativo: lançamentos, contas, cartões, pessoas, categorias e subcategorias, orçamentos, metas e movimentações, recorrências, pagamentos de fatura, comprovantes, histórico e configurações. O aplicativo fica vazio e",
              " ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: "não tem volta"
              }),
              "."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("p", {
            className: "mt-2 text-sm leading-relaxed text-[var(--dim)]",
            children: "Se quiser guardar uma cópia, cancele e exporte o backup em Mais → Dados antes de zerar."
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("label", {
            className: "mt-4 block text-sm font-semibold",
            htmlFor: "wipe-confirm",
            children: "Para confirmar, digite ZERAR"
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("input", {
            id: "wipe-confirm",
            "aria-label": "Digite ZERAR para confirmar",
            value: wipeText,
            onChange: (event) => setWipeText(event.target.value),
            autoComplete: "off",
            autoCapitalize: "characters",
            className: "mt-1.5 w-full rounded-xl bg-[var(--surface-2)] px-3 py-2.5 font-bold tracking-widest outline-none",
            placeholder: "ZERAR"
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-5 flex flex-col gap-2",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                disabled: actionMut.isPending || wipeText.trim() !== "ZERAR",
                onClick: () => run(() => api.wipeAllData({ confirm: "ZERAR" }), () => {
                  setConfirmWipe(false);
                  setWipeText("");
                  setTab("inicio");
                  setDetailView(null);
                }),
                className: "rounded-xl bg-[var(--expense)] px-4 py-2.5 font-semibold text-white disabled:opacity-40",
                children: "Apagar tudo e zerar"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: () => setConfirmWipe(false),
                className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
                children: "Cancelar"
              })
            ]
          })
        ]
      })
    ]
  });
}
function countLinks(state, kind, id) {
  const txs = state.transactions;
  switch (kind) {
    case "account":
      return txs.filter((t) => t.accountId === id || t.destinationAccountId === id).length + state.cards.filter((c) => c.defaultAccountId === id).length + state.invoicePayments.filter((p) => p.accountId === id).length;
    case "person":
      return txs.filter((t) => t.personId === id).length;
    case "category":
      return txs.filter((t) => t.categoryId === id).length + state.subcategories.filter((s) => s.categoryId === id).length;
    case "subcategory":
      return txs.filter((t) => t.subcategoryId === id).length;
    case "card":
      return txs.filter((t) => t.cardId === id).length + state.invoicePayments.filter((p) => p.cardId === id).length;
  }
}
function nextOpenInvoice(state, card) {
  const obligations = invoiceObligations([card], state.transactions, state.invoicePayments, todayLocalISO());
  return obligations[0] ?? null;
}
function NavButton({
  label,
  icon: Icon,
  active,
  badge,
  onClick
}) {
  return /* @__PURE__ */ jsx_runtime2.jsxs("button", {
    type: "button",
    "aria-label": badge ? `${label}, ${badge} aviso(s) em aberto` : label,
    "aria-current": active ? "page" : undefined,
    onClick,
    className: "relative flex min-w-0 flex-col items-center gap-0.5 px-0.5 py-2 text-[10px] font-semibold",
    style: { color: active ? "var(--accent)" : "var(--dim)" },
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx(Icon, {
        size: 21
      }),
      label,
      badge !== undefined && badge > 0 && /* @__PURE__ */ jsx_runtime2.jsx("span", {
        className: "absolute right-2 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--expense)] px-1 text-[10px] font-extrabold text-white",
        children: badge
      })
    ]
  });
}
function SectionTitle({
  title,
  actionLabel,
  onAction,
  plus
}) {
  return /* @__PURE__ */ jsx_runtime2.jsxs("div", {
    className: "mb-2 flex items-center justify-between gap-3 px-0.5",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx("h2", {
        className: "min-w-0 truncate text-base font-bold",
        children: title
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("button", {
        type: "button",
        onClick: onAction,
        className: "flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-xs font-bold text-[var(--accent)]",
        children: [
          plus && /* @__PURE__ */ jsx_runtime2.jsx(Plus, {
            size: 13
          }),
          actionLabel
        ]
      })
    ]
  });
}
function ArchivedBadge() {
  return /* @__PURE__ */ jsx_runtime2.jsx("span", {
    className: "rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dim)]",
    children: "arquivado"
  });
}
function LimitBar({
  used,
  limit,
  color
}) {
  const pct = limit > 0 ? Math.min(100, Math.max(0, used / limit * 100)) : 0;
  return /* @__PURE__ */ jsx_runtime2.jsx("div", {
    className: "mt-2 h-2 overflow-hidden rounded-full bg-[var(--surface-2)]",
    role: "img",
    "aria-label": `Limite usado: ${Math.round(pct)}%`,
    children: /* @__PURE__ */ jsx_runtime2.jsx("div", {
      className: "h-full rounded-full",
      style: { width: `${pct}%`, background: color }
    })
  });
}
function RecordActions({
  name,
  archived,
  small,
  onEdit,
  onArchive,
  onDelete
}) {
  const size = small ? 15 : 17;
  const cls = "rounded-lg bg-[var(--surface-2)] p-2 text-[var(--dim)]";
  return /* @__PURE__ */ jsx_runtime2.jsxs("span", {
    className: "flex shrink-0 gap-1.5",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx("button", {
        type: "button",
        "aria-label": `Editar ${name}`,
        onClick: onEdit,
        className: cls,
        children: /* @__PURE__ */ jsx_runtime2.jsx(Pencil, {
          size
        })
      }),
      /* @__PURE__ */ jsx_runtime2.jsx("button", {
        type: "button",
        "aria-label": archived ? `Desarquivar ${name}` : `Arquivar ${name}`,
        onClick: onArchive,
        className: cls,
        children: archived ? /* @__PURE__ */ jsx_runtime2.jsx(ArchiveRestore, {
          size
        }) : /* @__PURE__ */ jsx_runtime2.jsx(Archive, {
          size
        })
      }),
      /* @__PURE__ */ jsx_runtime2.jsx("button", {
        type: "button",
        "aria-label": `Excluir ${name}`,
        onClick: onDelete,
        className: `${cls} !text-[var(--expense)]`,
        children: /* @__PURE__ */ jsx_runtime2.jsx(Trash2, {
          size
        })
      })
    ]
  });
}
function nameOf(list, id) {
  return id ? list.find((item) => item.id === id)?.name ?? "" : "";
}
function personFilterArg(value) {
  if (value === "")
    return;
  if (value === "sem")
    return null;
  return value;
}
function MonthNav({
  month,
  onChange,
  allMonths,
  onToggleAll
}) {
  return /* @__PURE__ */ jsx_runtime2.jsxs("div", {
    className: "flex items-center gap-2",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx("button", {
        type: "button",
        "aria-label": "Mês anterior",
        disabled: allMonths,
        onClick: () => onChange(shiftMonthKey(month, -1)),
        className: "rounded-lg bg-[var(--surface-2)] p-2 disabled:opacity-40",
        children: /* @__PURE__ */ jsx_runtime2.jsx(ChevronLeft, {
          size: 18
        })
      }),
      /* @__PURE__ */ jsx_runtime2.jsx("span", {
        className: "min-w-0 flex-1 text-center font-bold",
        children: allMonths ? "Todos os meses" : formatMonthBR(month)
      }),
      /* @__PURE__ */ jsx_runtime2.jsx("button", {
        type: "button",
        "aria-label": "Mês seguinte",
        disabled: allMonths,
        onClick: () => onChange(shiftMonthKey(month, 1)),
        className: "rounded-lg bg-[var(--surface-2)] p-2 disabled:opacity-40",
        children: /* @__PURE__ */ jsx_runtime2.jsx(ChevronRight, {
          size: 18
        })
      }),
      onToggleAll && /* @__PURE__ */ jsx_runtime2.jsx("button", {
        type: "button",
        "aria-pressed": allMonths,
        onClick: onToggleAll,
        className: "shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold",
        style: {
          background: allMonths ? "var(--accent)" : "var(--surface-2)",
          color: allMonths ? "var(--on-accent)" : "var(--dim)"
        },
        children: "Todos"
      })
    ]
  });
}
function Dashboard({
  state,
  month,
  onMonthChange,
  personFilter,
  onPersonFilterChange,
  onNew,
  onEdit,
  onGoTab,
  onOpenInvoices,
  onOpenAttachment,
  onSettle,
  onPayInvoice,
  busy,
  run,
  onEditGoal,
  onMoveGoal
}) {
  const [balanceExpanded, setBalanceExpanded] = import_react.useState(false);
  const personArg = personFilterArg(personFilter);
  const activeAccounts = state.accounts.filter((a) => !a.archived);
  const until = endOfMonthISO(month);
  const realTotal = activeAccounts.reduce((sum, a) => sum + accountRealBalance(a, state.transactions, state.invoicePayments), 0);
  const unattributed = unattributedInvoiceRemainingUntil(state.cards, state.transactions, state.invoicePayments, until);
  const forecastTotal = activeAccounts.reduce((sum, a) => sum + accountForecastBalanceUntil(a, state.transactions, state.invoicePayments, until, state.cards), 0) - unattributed;
  const reservedTotal = totalReservedCents(state.goals, state.goalMovements);
  const availableTotal = availableCents(realTotal, state.goals, state.goalMovements);
  const forecastAvailable = forecastTotal - reservedTotal;
  const summary = monthSummary(month, state.transactions, state.cards, personArg);
  const pendingTx = pendingTransactions(state.transactions, personArg).filter((tx) => !tx.cardId && monthKey(cashDate(tx)) === month);
  const obligations = invoiceObligations(state.cards, state.transactions, state.invoicePayments, todayLocalISO()).map((invoice) => {
    if (personArg === undefined) {
      return { invoice, amountCents: invoice.remainingCents, personShare: false };
    }
    const share = invoice.items.filter((tx) => (tx.personId ?? null) === personArg).reduce((sum, tx) => sum + tx.amountCents, 0);
    return {
      invoice,
      amountCents: Math.min(share, invoice.remainingCents),
      personShare: true
    };
  }).filter((entry) => entry.amountCents > 0 && entry.invoice.month === month);
  const pending = [
    ...pendingTx.map((tx) => ({ kind: "tx", date: cashDate(tx), tx })),
    ...obligations.map((entry) => ({
      kind: "invoice",
      date: entry.invoice.dueDate,
      invoice: entry.invoice,
      amountCents: entry.amountCents,
      personShare: entry.personShare
    }))
  ].sort((a, b) => a.date.localeCompare(b.date));
  const activeCards = state.cards.filter((c) => !c.archived);
  const personLabel = personFilter === "" ? "todas as pessoas" : personFilter === "sem" ? "sem pessoa" : nameOf(state.people, personFilter);
  return /* @__PURE__ */ jsx_runtime2.jsxs("section", {
    className: "mt-5 space-y-5",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "rounded-3xl bg-[var(--surface)] p-4",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx(MonthNav, {
            month,
            onChange: onMonthChange
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("label", {
            className: "mt-3 block",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: "mb-1 block text-sm font-semibold",
                children: "Pessoa"
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                "aria-label": "Filtrar dashboard por pessoa",
                className: inputCls,
                value: personFilter,
                onChange: (e) => onPersonFilterChange(e.target.value),
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "",
                    children: "Todas as pessoas"
                  }),
                  state.people.map((person) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
                    value: person.id,
                    children: [
                      person.name,
                      person.archived ? " (arquivada)" : ""
                    ]
                  }, person.id)),
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "sem",
                    children: "Sem pessoa"
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-4 grid grid-cols-3 gap-2",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                type: "button",
                onClick: () => onNew("receita"),
                className: "flex items-center justify-center gap-1.5 rounded-xl bg-[var(--surface-2)] px-2 py-2.5 text-sm font-bold text-[var(--income)]",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(Plus, {
                    size: 16
                  }),
                  " Receita"
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                type: "button",
                onClick: () => onNew("despesa"),
                className: "flex items-center justify-center gap-1.5 rounded-xl bg-[var(--surface-2)] px-2 py-2.5 text-sm font-bold text-[var(--expense)]",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(Plus, {
                    size: 16
                  }),
                  " Despesa"
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                type: "button",
                onClick: () => onNew("transferencia"),
                className: "flex items-center justify-center gap-1.5 rounded-xl bg-[var(--surface-2)] px-2 py-2.5 text-sm font-bold text-[var(--accent)]",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(ArrowLeftRight, {
                    size: 16
                  }),
                  " Transferir"
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "hero-balance rounded-3xl bg-[var(--surface)] p-5",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            onClick: () => setBalanceExpanded((v) => !v),
            "aria-expanded": balanceExpanded,
            "aria-label": balanceExpanded ? "Ocultar detalhes do saldo" : "Ver detalhes do saldo: receitas, despesas e composição",
            className: "block w-full text-left",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                className: "flex items-center justify-between gap-2",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("span", {
                    className: "font-bold",
                    children: "Saldo disponível"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                    className: "flex items-center gap-2",
                    children: [
                      state.seeded && /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-xs font-semibold text-[var(--dim)]",
                        children: "dados fictícios"
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                        className: "flex items-center gap-1 rounded-full bg-[var(--surface-2)] px-2.5 py-1 text-xs font-semibold text-[var(--dim)]",
                        children: [
                          "Detalhes",
                          /* @__PURE__ */ jsx_runtime2.jsx(ChevronDown, {
                            size: 14,
                            className: balanceExpanded ? "rotate-180 transition-transform" : "transition-transform"
                          })
                        ]
                      })
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: "money mt-2 block text-5xl font-extrabold leading-none",
                style: {
                  color: availableTotal < 0 ? "var(--expense)" : undefined
                },
                children: formatBRL(availableTotal)
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                className: "mt-4 flex items-start justify-between gap-4 border-t border-[var(--border)] pt-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                    className: "min-w-0",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                        className: "block truncate text-xs text-[var(--dim)]",
                        children: [
                          "Resultado do mês",
                          personFilter !== "" ? ` · ${personLabel}` : ""
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "money mt-0.5 block text-lg font-bold leading-tight",
                        style: {
                          color: summary.resultCents >= 0 ? "var(--income)" : "var(--expense)"
                        },
                        children: formatBRL(summary.resultCents)
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                    className: "min-w-0 text-right",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "block truncate text-xs text-[var(--dim)]",
                        children: "Previsto no fim do mês"
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "money mt-0.5 block text-lg font-bold leading-tight",
                        style: {
                          color: forecastAvailable < 0 ? "var(--expense)" : undefined
                        },
                        children: formatBRL(forecastAvailable)
                      })
                    ]
                  })
                ]
              })
            ]
          }),
          balanceExpanded && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-4 border-t border-[var(--border)] pt-4",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                className: "text-xs leading-relaxed text-[var(--dim)]",
                children: [
                  "Saldo e previsto são globais, de todas as pessoas: nas contas menos o reservado em metas, que não é para utilizar. O previsto considera os lançamentos até o fim de ",
                  formatMonthBR(month),
                  unattributed > 0 ? ` e inclui ${formatBRL(unattributed)} de faturas sem conta padrão` : "",
                  "."
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "mt-3 grid grid-cols-2 gap-2 text-sm",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                    className: "rounded-2xl bg-[var(--surface-2)] p-3",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "block text-xs text-[var(--dim)]",
                        children: "Nas contas (total liquidado)"
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "money mt-0.5 block text-lg font-bold",
                        children: formatBRL(realTotal)
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                    className: "rounded-2xl bg-[var(--surface-2)] p-3",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "block text-xs text-[var(--dim)]",
                        children: "Reservado em metas"
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "money mt-0.5 block text-lg font-bold text-[var(--accent)]",
                        children: formatBRL(reservedTotal)
                      })
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "mt-4 space-y-2",
                children: [
                  activeAccounts.map((account) => {
                    const inAccount = accountRealBalance(account, state.transactions, state.invoicePayments);
                    const reservedHere = reservedInAccountCents(account.id, state.goals, state.goalMovements);
                    return /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                      type: "button",
                      onClick: () => onGoTab("contas"),
                      "aria-label": `${account.name}: disponível ${formatBRL(inAccount - reservedHere)}`,
                      className: "flex w-full items-center justify-between gap-3 rounded-2xl bg-[var(--surface-2)] px-4 py-3 text-left",
                      children: [
                        /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                          className: "flex min-w-0 items-center gap-3",
                          children: [
                            /* @__PURE__ */ jsx_runtime2.jsx("span", {
                              className: "h-3 w-3 shrink-0 rounded-full",
                              style: { background: account.color }
                            }),
                            /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                              className: "min-w-0",
                              children: [
                                /* @__PURE__ */ jsx_runtime2.jsx("span", {
                                  className: "block font-semibold",
                                  children: account.name
                                }),
                                /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                  className: "block text-xs leading-relaxed text-[var(--dim)]",
                                  children: [
                                    ACCOUNT_TYPES[account.type],
                                    " · nas contas",
                                    " ",
                                    formatBRL(inAccount),
                                    reservedHere > 0 ? ` · reservado ${formatBRL(reservedHere)}` : "",
                                    " ",
                                    "· disponível previsto",
                                    " ",
                                    formatBRL(accountForecastBalanceUntil(account, state.transactions, state.invoicePayments, until, state.cards) - reservedHere)
                                  ]
                                })
                              ]
                            })
                          ]
                        }),
                        /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                          className: "shrink-0 text-right",
                          children: [
                            /* @__PURE__ */ jsx_runtime2.jsx("span", {
                              className: "block text-[11px] text-[var(--dim)]",
                              children: "disponível"
                            }),
                            /* @__PURE__ */ jsx_runtime2.jsx("span", {
                              className: "money font-bold",
                              children: formatBRL(inAccount - reservedHere)
                            })
                          ]
                        })
                      ]
                    }, account.id);
                  }),
                  activeAccounts.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                    nested: true,
                    text: "Nenhuma conta ativa. Crie ou desarquive em Mais → Criar."
                  })
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "mt-5 border-t border-[var(--border)] pt-4",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
                    className: "font-bold",
                    children: [
                      "Receitas e despesas de ",
                      formatMonthBR(month)
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                    className: "mt-0.5 text-xs leading-relaxed text-[var(--dim)]",
                    children: [
                      "Por competência, ",
                      personLabel,
                      " — o filtro de pessoa vale no resultado e nas pendências. Transferência não entra e guardar/retirar da reserva não é despesa nem receita."
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                    className: "mt-3 grid grid-cols-2 gap-3",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                        className: "rounded-2xl bg-[var(--surface-2)] p-3",
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx("p", {
                            className: "text-xs text-[var(--dim)]",
                            children: "Receitas do mês"
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsx("p", {
                            className: "money mt-1 text-lg font-bold text-[var(--income)]",
                            children: formatBRL(summary.incomeCents)
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                            className: "mt-1 text-xs leading-relaxed text-[var(--dim)]",
                            children: [
                              "Liquidado ",
                              formatBRL(summary.incomeSettledCents),
                              /* @__PURE__ */ jsx_runtime2.jsx("br", {}),
                              "A receber ",
                              formatBRL(summary.incomeOpenCents)
                            ]
                          })
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                        className: "rounded-2xl bg-[var(--surface-2)] p-3",
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx("p", {
                            className: "text-xs text-[var(--dim)]",
                            children: "Despesas do mês"
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsx("p", {
                            className: "money mt-1 text-lg font-bold text-[var(--expense)]",
                            children: formatBRL(summary.expenseCents)
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                            className: "mt-1 text-xs leading-relaxed text-[var(--dim)]",
                            children: [
                              "Liquidado ",
                              formatBRL(summary.expenseSettledCents),
                              /* @__PURE__ */ jsx_runtime2.jsx("br", {}),
                              "Em aberto ",
                              formatBRL(summary.expenseOpenCents)
                            ]
                          })
                        ]
                      })
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                type: "button",
                onClick: () => setBalanceExpanded(false),
                className: "mt-4 flex w-full items-center justify-center gap-1 rounded-2xl bg-[var(--surface-2)] px-4 py-2.5 text-sm font-semibold text-[var(--dim)]",
                children: [
                  "Ocultar detalhes",
                  /* @__PURE__ */ jsx_runtime2.jsx(ChevronDown, {
                    size: 16,
                    className: "rotate-180"
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx(SectionTitle, {
            title: `Pendências · ${formatMonthShortBR(month)}`,
            actionLabel: "Ver transações",
            onAction: () => onGoTab("transacoes")
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "space-y-2",
            children: [
              pending.map((entry) => entry.kind === "tx" ? /* @__PURE__ */ jsx_runtime2.jsx(TxRow, {
                state,
                tx: entry.tx,
                onEdit,
                onOpenAttachment,
                onSettle,
                showSettleLabel: true
              }, entry.tx.id) : /* @__PURE__ */ jsx_runtime2.jsxs("article", {
                className: "rounded-[20px] bg-[var(--surface)] px-4 py-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                    className: "flex items-start justify-between gap-3",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                        type: "button",
                        "aria-label": `Abrir fatura de ${formatMonthBR(entry.invoice.month)} do ${nameOf(state.cards, entry.invoice.cardId)}`,
                        onClick: () => onOpenInvoices(entry.invoice.cardId, entry.invoice.month),
                        className: "min-w-0 flex-1 text-left",
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                            className: "block truncate font-semibold leading-snug",
                            children: [
                              "Fatura ",
                              nameOf(state.cards, entry.invoice.cardId),
                              " ·",
                              " ",
                              formatMonthBR(entry.invoice.month)
                            ]
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                            className: "mt-0.5 block truncate text-xs text-[var(--dim)]",
                            children: [
                              "vence ",
                              formatDateBR(entry.invoice.dueDate),
                              entry.personShare ? ` · parte de ${personLabel} · restante total ${formatBRL(entry.invoice.remainingCents)}` : entry.invoice.paidCents > 0 ? ` · já pago ${formatBRL(entry.invoice.paidCents)} de ${formatBRL(entry.invoice.totalCents)}` : ""
                            ]
                          })
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                        className: "money shrink-0 whitespace-nowrap pt-0.5 font-bold text-[var(--expense)]",
                        children: [
                          "−",
                          formatBRL(entry.amountCents)
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                    className: "mt-2 flex items-center justify-between gap-2",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx(InvoiceStatusBadge, {
                        status: entry.invoice.status,
                        overdue: entry.invoice.overdue
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                        type: "button",
                        "aria-label": `Pagar fatura de ${formatMonthBR(entry.invoice.month)} do ${nameOf(state.cards, entry.invoice.cardId)}`,
                        onClick: () => onPayInvoice(entry.invoice.cardId, entry.invoice.month),
                        className: "flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[var(--surface-2)] px-3 text-xs font-bold text-[var(--income)]",
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx(Receipt, {
                            size: 14
                          }),
                          " Pagar"
                        ]
                      })
                    ]
                  })
                ]
              }, `${entry.invoice.cardId}-${entry.invoice.month}`)),
              pending.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                text: `Nenhuma pendência em ${formatMonthBR(month)} para ${personLabel}.`
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx(SectionTitle, {
            title: "Cartões e faturas",
            actionLabel: "Ver cartões",
            onAction: () => onGoTab("cartoes")
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "space-y-2",
            children: [
              activeCards.map((card) => {
                const used = cardUsedLimit(card, state.transactions, state.invoicePayments);
                const nextInvoice = nextOpenInvoice(state, card);
                return /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                  className: "rounded-[20px] bg-[var(--surface)] px-4 py-3",
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                      className: "flex items-start justify-between gap-3",
                      children: [
                        /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                          className: "flex min-w-0 items-center gap-2 font-semibold leading-snug",
                          children: [
                            /* @__PURE__ */ jsx_runtime2.jsx("span", {
                              className: "h-2.5 w-2.5 shrink-0 rounded-full",
                              style: { background: card.color }
                            }),
                            /* @__PURE__ */ jsx_runtime2.jsx("span", {
                              className: "truncate",
                              children: card.name
                            })
                          ]
                        }),
                        /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                          className: "shrink-0 text-right",
                          children: [
                            /* @__PURE__ */ jsx_runtime2.jsx("span", {
                              className: "block text-[11px] leading-tight text-[var(--dim)]",
                              children: "limite disponível"
                            }),
                            /* @__PURE__ */ jsx_runtime2.jsx("span", {
                              className: "money block whitespace-nowrap font-bold leading-tight",
                              children: formatBRL(card.limitCents - used)
                            })
                          ]
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsx_runtime2.jsx(LimitBar, {
                      used,
                      limit: card.limitCents,
                      color: card.color
                    }),
                    /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                      className: "mt-1.5 truncate text-xs text-[var(--dim)]",
                      children: [
                        "usado ",
                        formatBRL(used),
                        " de ",
                        formatBRL(card.limitCents)
                      ]
                    }),
                    /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                      className: "mt-2.5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-2.5",
                      children: [
                        nextInvoice ? /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                          className: "min-w-0",
                          children: [
                            /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                              className: "block truncate text-xs text-[var(--dim)]",
                              children: [
                                "Próxima fatura · ",
                                formatMonthShortBR(nextInvoice.month),
                                nextInvoice.overdue ? " · vencida" : ""
                              ]
                            }),
                            /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                              className: "money block font-bold leading-tight",
                              style: {
                                color: nextInvoice.overdue ? "var(--expense)" : undefined
                              },
                              children: [
                                formatBRL(nextInvoice.remainingCents),
                                /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                  className: "text-xs font-medium text-[var(--dim)]",
                                  children: [
                                    " ",
                                    "restantes · vence ",
                                    formatDateBR(nextInvoice.dueDate)
                                  ]
                                })
                              ]
                            })
                          ]
                        }) : /* @__PURE__ */ jsx_runtime2.jsx("p", {
                          className: "min-w-0 truncate text-sm text-[var(--dim)]",
                          children: "Nenhuma fatura em aberto."
                        }),
                        /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                          type: "button",
                          "aria-label": `Ver faturas do ${card.name}`,
                          onClick: () => onOpenInvoices(card.id, nextInvoice?.month ?? monthKey(todayLocalISO())),
                          className: "flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[var(--surface-2)] px-3 text-xs font-bold text-[var(--accent)]",
                          children: [
                            /* @__PURE__ */ jsx_runtime2.jsx(Receipt, {
                              size: 14
                            }),
                            " Faturas"
                          ]
                        })
                      ]
                    })
                  ]
                }, card.id);
              }),
              activeCards.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                text: "Nenhum cartão ativo. Crie ou desarquive em Mais → Criar."
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsx(GoalsScreen, {
        state,
        busy,
        run,
        onEdit: onEditGoal,
        onMove: onMoveGoal
      })
    ]
  });
}
function TxRow({
  state,
  tx,
  onEdit,
  onDelete,
  onSettle,
  onUnsettle,
  onAnticipate,
  onOpenAttachment,
  showSettleLabel
}) {
  const attachment = state.attachments.find((a) => a.linkType === "transaction" && a.linkId === tx.id);
  const today = todayLocalISO();
  const cardForDue = tx.cardId ? state.cards.find((c) => c.id === tx.cardId) : undefined;
  const invoiceDueDate = cardForDue ? cardInvoiceDueDate(cardForDue, tx) : null;
  const overdue = tx.status === "pendente" && (invoiceDueDate ?? cashDate(tx)) < today;
  const route = tx.cardId ? nameOf(state.cards, tx.cardId) : tx.type === "transferencia" ? `${nameOf(state.accounts, tx.accountId)} → ${nameOf(state.accounts, tx.destinationAccountId)}` : nameOf(state.accounts, tx.accountId);
  const card = tx.cardId ? state.cards.find((c) => c.id === tx.cardId) : undefined;
  const when = tx.status === "liquidado" ? tx.cardId ? `fatura paga em ${formatDateBR(tx.paymentDate ?? tx.competenceDate)}` : `liquidado em ${formatDateBR(tx.paymentDate ?? tx.competenceDate)}` : tx.cardId && card ? `fatura de ${formatMonthBR(invoiceMonthOf(card, tx))} · vence ${formatDateBR(invoiceDueDate)}` : tx.dueDate ? tx.type === "despesa" ? `vence ${formatDateBR(tx.dueDate)}` : `previsto para ${formatDateBR(tx.dueDate)}` : `competência ${formatDateBR(tx.competenceDate)}`;
  const purchaseDateShown = tx.purchaseDate ?? (card && monthKey(tx.competenceDate) !== invoiceMonthOf(card, tx) ? tx.competenceDate : null);
  const meta = [
    when,
    purchaseDateShown && purchaseDateShown !== transactionDisplayDate(tx, state.cards) ? `compra em ${formatDateBR(purchaseDateShown)}` : "",
    nameOf(state.categories, tx.categoryId),
    nameOf(state.subcategories, tx.subcategoryId),
    nameOf(state.people, tx.personId),
    route
  ].filter(Boolean).join(" · ");
  const isCredit = tx.type === "receita" || tx.amountCents < 0;
  const sign = isCredit ? "+" : tx.type === "despesa" ? "−" : "";
  const installmentLabel = tx.installmentNumber && tx.installmentTotal ? ` parcela ${tx.installmentNumber}/${tx.installmentTotal}` : "";
  const anticipatableCount = onAnticipate && tx.groupId && card && !card.archived ? anticipatableInstallments(card, state.transactions.filter((item) => item.groupId === tx.groupId), state.transactions, state.invoicePayments, today).items.length : 0;
  const showStatusBadge = !(showSettleLabel && tx.status === "pendente" && !overdue);
  const hasBadges = Boolean(tx.groupId && tx.installmentNumber && tx.installmentTotal || tx.anticipationId || tx.cardId && tx.amountCents < 0 || tx.recurrenceId || attachment && !onOpenAttachment || showStatusBadge);
  const hasActions = Boolean(onAnticipate && anticipatableCount > 0 || onOpenAttachment || onUnsettle && tx.status === "liquidado" && !tx.cardId || onSettle && tx.status === "pendente" && !tx.cardId || onDelete);
  const badgeCls = "flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]";
  const iconBtnCls = "grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[var(--surface-2)]";
  return /* @__PURE__ */ jsx_runtime2.jsxs("article", {
    className: "rounded-[20px] bg-[var(--surface)] px-4 py-3",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "flex items-start justify-between gap-3",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            "aria-label": `Editar ${tx.description}${installmentLabel}`,
            onClick: () => onEdit(tx),
            className: "min-w-0 flex-1 text-left",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: `block truncate font-semibold leading-snug ${tx.status === "cancelado" ? "line-through opacity-60" : ""}`,
                children: tx.description
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: "mt-0.5 block line-clamp-2 text-xs text-[var(--dim)]",
                children: meta
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("span", {
            className: "money shrink-0 whitespace-nowrap pt-0.5 font-bold",
            style: {
              color: isCredit ? "var(--income)" : tx.type === "despesa" ? "var(--expense)" : "var(--dim)"
            },
            children: [
              sign,
              formatBRL(Math.abs(tx.amountCents))
            ]
          })
        ]
      }),
      (hasBadges || hasActions) && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "mt-2 flex items-center justify-between gap-2",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("span", {
            className: "flex min-w-0 flex-wrap items-center gap-1.5",
            children: [
              tx.groupId && tx.installmentNumber && tx.installmentTotal && /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                className: badgeCls,
                children: [
                  "parcela ",
                  tx.installmentNumber,
                  "/",
                  tx.installmentTotal
                ]
              }),
              tx.anticipationId && /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                className: badgeCls,
                children: [
                  "antecipada",
                  tx.anticipatedFromMonth ? ` de ${formatMonthBR(tx.anticipatedFromMonth)}` : ""
                ]
              }),
              tx.cardId && tx.amountCents < 0 && /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: `${badgeCls} text-[var(--income)]`,
                children: "estorno"
              }),
              tx.recurrenceId && /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                className: badgeCls,
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(Repeat, {
                    size: 11
                  }),
                  " recorrente"
                ]
              }),
              attachment && !onOpenAttachment && /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                className: badgeCls,
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(Paperclip, {
                    size: 11
                  }),
                  " comprovante"
                ]
              }),
              showStatusBadge && /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: "shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold",
                style: {
                  background: tx.status === "liquidado" ? "#34d39926" : overdue ? "#fb718526" : "#fbbf2426",
                  color: tx.status === "liquidado" ? "var(--income)" : overdue ? "var(--expense)" : "var(--warn)"
                },
                children: tx.status === "liquidado" ? tx.cardId ? "fatura paga" : "liquidado" : tx.status === "cancelado" ? "cancelado" : overdue ? tx.type === "despesa" ? "vencido" : "atrasado" : "pendente"
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("span", {
            className: "flex shrink-0 items-center gap-1.5",
            children: [
              onAnticipate && anticipatableCount > 0 && /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                "aria-label": `Antecipar parcelas de ${tx.description}`,
                onClick: () => onAnticipate(tx),
                className: "shrink-0 whitespace-nowrap rounded-full bg-[var(--surface-2)] px-3 text-xs font-bold text-[var(--accent)]",
                children: "Antecipar"
              }),
              onOpenAttachment && /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                "aria-label": `${attachment ? "Ver" : "Anexar"} comprovante de ${tx.description}${installmentLabel}`,
                onClick: () => onOpenAttachment(tx),
                className: iconBtnCls,
                style: { color: attachment ? "var(--accent)" : "var(--dim)" },
                children: /* @__PURE__ */ jsx_runtime2.jsx(Paperclip, {
                  size: 15
                })
              }),
              onUnsettle && tx.status === "liquidado" && !tx.cardId && /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                "aria-label": `Desfazer liquidação de ${tx.description}${installmentLabel}`,
                onClick: () => onUnsettle(tx),
                className: `${iconBtnCls} text-[var(--dim)]`,
                children: /* @__PURE__ */ jsx_runtime2.jsx(Undo2, {
                  size: 15
                })
              }),
              onSettle && tx.status === "pendente" && !tx.cardId && /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                type: "button",
                "aria-label": `Marcar ${tx.description}${installmentLabel} como liquidado hoje`,
                onClick: () => onSettle(tx),
                className: showSettleLabel ? "flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-[var(--surface-2)] px-3 text-xs font-bold text-[var(--income)]" : `${iconBtnCls} text-[var(--income)]`,
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(CircleCheck, {
                    size: 15
                  }),
                  showSettleLabel && (tx.type === "receita" ? "Recebido" : tx.type === "transferencia" ? "Feita" : "Pagar")
                ]
              }),
              onDelete && /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                "aria-label": `Excluir ${tx.description}${installmentLabel}`,
                onClick: () => onDelete(tx),
                className: `${iconBtnCls} text-[var(--expense)]`,
                children: /* @__PURE__ */ jsx_runtime2.jsx(Trash2, {
                  size: 15
                })
              })
            ]
          })
        ]
      })
    ]
  });
}
function TransactionsList({
  state,
  month,
  onMonthChange,
  onNew,
  onEdit,
  onDelete,
  onSettle,
  onUnsettle,
  onAnticipate,
  onOpenAttachment
}) {
  const [allMonths, setAllMonths] = import_react.useState(false);
  const [search, setSearch] = import_react.useState("");
  const [typeFilter, setTypeFilter] = import_react.useState("todas");
  const [statusFilter, setStatusFilter] = import_react.useState("");
  const [personFilter, setPersonFilter] = import_react.useState("");
  const [accountFilter, setAccountFilter] = import_react.useState("");
  const [categoryFilter, setCategoryFilter] = import_react.useState("");
  const [showFilters, setShowFilters] = import_react.useState(false);
  const activeFilterCount = [
    statusFilter,
    personFilter,
    accountFilter,
    categoryFilter
  ].filter(Boolean).length;
  const query = search.trim().toLowerCase();
  const items = state.transactions.filter((tx) => {
    if (!allMonths && transactionMonth(tx, state.cards) !== month)
      return false;
    if (typeFilter === "grupos" && !tx.groupId)
      return false;
    if (typeFilter === "recorrentes" && !tx.recurrenceId)
      return false;
    if (typeFilter !== "todas" && typeFilter !== "grupos" && typeFilter !== "recorrentes" && tx.type !== typeFilter) {
      return false;
    }
    if (statusFilter && tx.status !== statusFilter)
      return false;
    if (personFilter === "sem" && tx.personId)
      return false;
    if (personFilter && personFilter !== "sem" && tx.personId !== personFilter) {
      return false;
    }
    if (accountFilter.startsWith("card:")) {
      if (tx.cardId !== accountFilter.slice(5))
        return false;
    } else if (accountFilter) {
      if (tx.accountId !== accountFilter && tx.destinationAccountId !== accountFilter) {
        return false;
      }
    }
    if (categoryFilter === "sem" && tx.categoryId)
      return false;
    if (categoryFilter && categoryFilter !== "sem" && tx.categoryId !== categoryFilter) {
      return false;
    }
    if (query) {
      const haystack = [
        tx.description,
        tx.groupLabel ?? "",
        nameOf(state.categories, tx.categoryId),
        nameOf(state.subcategories, tx.subcategoryId),
        nameOf(state.people, tx.personId),
        nameOf(state.accounts, tx.accountId),
        nameOf(state.cards, tx.cardId)
      ].join(" ").toLowerCase();
      if (!haystack.includes(query))
        return false;
    }
    return true;
  }).slice().sort((a, b) => {
    const byDate = transactionDisplayDate(b, state.cards).localeCompare(transactionDisplayDate(a, state.cards));
    if (byDate !== 0)
      return byDate;
    return b.amountCents - a.amountCents;
  });
  const income = items.filter((tx) => tx.type === "receita" && tx.status !== "cancelado").reduce((sum, tx) => sum + tx.amountCents, 0);
  const expense = items.filter((tx) => tx.type === "despesa" && tx.status !== "cancelado").reduce((sum, tx) => sum + tx.amountCents, 0);
  const groups = [];
  for (const tx of items) {
    const date = transactionDisplayDate(tx, state.cards);
    const last = groups[groups.length - 1];
    if (last && last.date === date)
      last.items.push(tx);
    else
      groups.push({ date, items: [tx] });
  }
  const chips = [
    ["todas", "Todas"],
    ["receita", "Receitas"],
    ["despesa", "Despesas"],
    ["transferencia", "Transferências"],
    ["grupos", "Grupos"],
    ["recorrentes", "Recorrentes"]
  ];
  const clearFilters = () => {
    setSearch("");
    setTypeFilter("todas");
    setStatusFilter("");
    setPersonFilter("");
    setAccountFilter("");
    setCategoryFilter("");
  };
  return /* @__PURE__ */ jsx_runtime2.jsxs("section", {
    className: "mt-6",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "flex items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx("h2", {
            className: "text-lg font-bold",
            children: "Transações"
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            onClick: () => onNew("despesa"),
            className: "flex items-center gap-1 rounded-xl bg-[var(--accent)] px-3 py-1.5 text-sm font-semibold text-[var(--on-accent)]",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Plus, {
                size: 15
              }),
              " Novo lançamento"
            ]
          })
        ]
      }),
      items.length > 0 && /* @__PURE__ */ jsx_runtime2.jsx("p", {
        className: "mt-1 text-sm text-[var(--dim)]",
        children: "Toque num lançamento para editar. O botão verde liquida a pendência e a seta desfaz; compra no cartão liquida pelo pagamento da fatura."
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "mt-4 rounded-3xl bg-[var(--surface)] p-4",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx(MonthNav, {
            month,
            onChange: onMonthChange,
            allMonths,
            onToggleAll: () => setAllMonths((value) => !value)
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "relative mt-3",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Search, {
                size: 17,
                className: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--dim)]"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": "Buscar por descrição",
                className: `${inputCls} pl-9`,
                value: search,
                onChange: (e) => setSearch(e.target.value),
                placeholder: "Buscar por descrição, categoria, pessoa…"
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-3 flex flex-wrap items-center gap-2",
            children: [
              chips.map(([value, label]) => /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                "aria-pressed": typeFilter === value,
                onClick: () => setTypeFilter(value),
                className: "rounded-full px-3.5 py-1.5 text-sm font-semibold",
                style: {
                  background: typeFilter === value ? "var(--accent)" : "var(--surface-2)",
                  color: typeFilter === value ? "var(--on-accent)" : "var(--dim)"
                },
                children: label
              }, value)),
              /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                type: "button",
                "aria-expanded": showFilters,
                onClick: () => setShowFilters((value) => !value),
                className: "flex items-center gap-1.5 rounded-full bg-[var(--surface-2)] px-3.5 py-1.5 text-sm font-semibold text-[var(--dim)]",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(SlidersHorizontal, {
                    size: 15
                  }),
                  "Filtros",
                  activeFilterCount > 0 ? ` (${activeFilterCount})` : ""
                ]
              })
            ]
          }),
          showFilters && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-4 grid grid-cols-2 gap-3",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                label: "Status",
                children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                  "aria-label": "Filtrar por status",
                  className: inputCls,
                  value: statusFilter,
                  onChange: (e) => setStatusFilter(e.target.value),
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: "",
                      children: "Todos"
                    }),
                    /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: "pendente",
                      children: "Pendentes"
                    }),
                    /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: "liquidado",
                      children: "Liquidados"
                    }),
                    /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: "cancelado",
                      children: "Cancelados"
                    })
                  ]
                })
              }),
              /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                label: "Pessoa",
                children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                  "aria-label": "Filtrar por pessoa",
                  className: inputCls,
                  value: personFilter,
                  onChange: (e) => setPersonFilter(e.target.value),
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: "",
                      children: "Todas"
                    }),
                    state.people.map((person) => /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: person.id,
                      children: person.name
                    }, person.id)),
                    /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: "sem",
                      children: "Sem pessoa"
                    })
                  ]
                })
              }),
              /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                label: "Conta ou cartão",
                children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                  "aria-label": "Filtrar por conta ou cartão",
                  className: inputCls,
                  value: accountFilter,
                  onChange: (e) => setAccountFilter(e.target.value),
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: "",
                      children: "Todos"
                    }),
                    state.accounts.map((account) => /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: account.id,
                      children: account.name
                    }, account.id)),
                    state.cards.map((card) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
                      value: `card:${card.id}`,
                      children: [
                        card.name,
                        " (cartão)"
                      ]
                    }, card.id))
                  ]
                })
              }),
              /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                label: "Categoria",
                children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                  "aria-label": "Filtrar por categoria",
                  className: inputCls,
                  value: categoryFilter,
                  onChange: (e) => setCategoryFilter(e.target.value),
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: "",
                      children: "Todas"
                    }),
                    state.categories.map((category) => /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: category.id,
                      children: category.name
                    }, category.id)),
                    /* @__PURE__ */ jsx_runtime2.jsx("option", {
                      value: "sem",
                      children: "Sem categoria"
                    })
                  ]
                })
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: clearFilters,
                className: "col-span-2 rounded-xl bg-[var(--surface-2)] px-4 py-2 text-sm font-semibold",
                children: "Limpar busca e filtros"
              })
            ]
          })
        ]
      }),
      items.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
        className: "mt-4 px-1 text-sm text-[var(--dim)]",
        children: [
          items.length,
          " lançamento",
          items.length === 1 ? "" : "s",
          " · receitas",
          " ",
          /* @__PURE__ */ jsx_runtime2.jsx("span", {
            className: "money font-semibold text-[var(--income)]",
            children: formatBRL(income)
          }),
          " ",
          "· despesas",
          " ",
          /* @__PURE__ */ jsx_runtime2.jsx("span", {
            className: "money font-semibold text-[var(--expense)]",
            children: formatBRL(expense)
          }),
          " ",
          "· resultado",
          " ",
          /* @__PURE__ */ jsx_runtime2.jsx("span", {
            className: "money font-semibold text-[var(--text)]",
            children: formatBRL(income - expense)
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "mt-3 space-y-5",
        children: [
          groups.map((group) => /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
                className: "mb-2 flex items-center gap-2 px-1 text-sm font-bold text-[var(--dim)]",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(CalendarClock, {
                    size: 15
                  }),
                  formatDateBR(group.date)
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("div", {
                className: "space-y-2",
                children: group.items.map((tx) => /* @__PURE__ */ jsx_runtime2.jsx(TxRow, {
                  state,
                  tx,
                  onEdit,
                  onDelete,
                  onSettle,
                  onUnsettle,
                  onAnticipate,
                  onOpenAttachment
                }, tx.id))
              })
            ]
          }, group.date)),
          items.length === 0 && /* @__PURE__ */ jsx_runtime2.jsxs(EmptyText, {
            text: `Nenhum lançamento com esses filtros${allMonths ? "" : ` em ${formatMonthBR(month)}`}.`,
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: clearFilters,
                className: "rounded-xl bg-[var(--surface-2)] px-4 py-2 text-sm font-semibold",
                children: "Limpar filtros"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: () => onNew("despesa"),
                className: "rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]",
                children: "Novo lançamento"
              })
            ]
          })
        ]
      })
    ]
  });
}
var TYPE_STYLE = {
  receita: {
    accent: "#34d399",
    onAccent: "#052e1f",
    soft: "#34d3991f",
    banner: "Dinheiro que entra",
    bannerDetail: "Só o essencial: valor, quem recebeu, conta e data."
  },
  despesa: {
    accent: "#fb7185",
    onAccent: "#3d0a16",
    soft: "#fb71851f",
    banner: "Dinheiro que sai",
    bannerDetail: "Com categoria e, quando estiver a pagar, vencimento."
  },
  transferencia: {
    accent: "#38bdf8",
    onAccent: "#082f49",
    soft: "#38bdf81f",
    banner: "Mover entre suas contas",
    bannerDetail: "Não é receita nem despesa: não muda o resultado do mês."
  }
};
function StatusChoice({
  label,
  ariaLabel,
  value,
  options,
  accent,
  onAccent,
  onChange
}) {
  return /* @__PURE__ */ jsx_runtime2.jsxs("div", {
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx("span", {
        className: "mb-1 block text-sm font-semibold",
        children: label
      }),
      /* @__PURE__ */ jsx_runtime2.jsx("div", {
        className: "grid grid-cols-2 gap-1 rounded-2xl bg-[var(--surface-2)] p-1",
        role: "group",
        "aria-label": ariaLabel,
        children: options.map(([optionValue, optionLabel]) => /* @__PURE__ */ jsx_runtime2.jsx("button", {
          type: "button",
          "aria-pressed": value === optionValue,
          onClick: () => onChange(optionValue),
          className: "rounded-xl px-2 py-2 text-sm font-bold",
          style: {
            background: value === optionValue ? accent : "transparent",
            color: value === optionValue ? onAccent : "var(--dim)"
          },
          children: optionLabel
        }, optionValue))
      })
    ]
  });
}
function TransactionForm({
  state,
  item,
  initialType,
  initialMethod,
  initialCardId,
  busy,
  onClose,
  onSubmit,
  onCreateCardPurchase,
  onCreateFinancing,
  onOpenAttachment
}) {
  const isCard = Boolean(item?.cardId);
  const card = item?.cardId ? state.cards.find((c) => c.id === item.cardId) : undefined;
  const activeAccounts = state.accounts.filter((a) => !a.archived);
  const activeCards = state.cards.filter((c) => !c.archived);
  const accountOptions = state.accounts.filter((a) => !a.archived || a.id === item?.accountId || a.id === item?.destinationAccountId);
  const peopleOptions = state.people.filter((p) => !p.archived || p.id === item?.personId);
  const categoryOptions = state.categories.filter((c) => !c.archived || c.id === item?.categoryId);
  const [type, setType] = import_react.useState(item?.type ?? initialType);
  const [method, setMethod] = import_react.useState(isCard ? "cartao" : initialMethod ?? "conta");
  const [description, setDescription] = import_react.useState(item?.description ?? "");
  const [amount, setAmount] = import_react.useState(item ? centsToInput(item.amountCents) : "");
  const [competenceDate, setCompetenceDate] = import_react.useState(item?.competenceDate ?? todayLocalISO());
  const [singleDate, setSingleDate] = import_react.useState(item && item.type !== "despesa" ? item.status === "liquidado" ? item.paymentDate ?? item.competenceDate : item.dueDate ?? item.competenceDate : todayLocalISO());
  const [dueDate, setDueDate] = import_react.useState(item?.dueDate ?? "");
  const [status, setStatus] = import_react.useState(item?.status ?? "liquidado");
  const [paymentDate, setPaymentDate] = import_react.useState(item?.paymentDate ?? todayLocalISO());
  const [personId, setPersonId] = import_react.useState(item?.personId ?? "");
  const [categoryId, setCategoryId] = import_react.useState(item?.categoryId ?? "");
  const [subcategoryId, setSubcategoryId] = import_react.useState(item?.subcategoryId ?? "");
  const [accountId, setAccountId] = import_react.useState(item?.accountId ?? activeAccounts[0]?.id ?? "");
  const [destinationId, setDestinationId] = import_react.useState(item?.destinationAccountId ?? activeAccounts.find((a) => a.id !== (item?.accountId ?? activeAccounts[0]?.id))?.id ?? "");
  const [errors, setErrors] = import_react.useState({});
  const [methodErrors, setMethodErrors] = import_react.useState({});
  const [cardIdSel, setCardIdSel] = import_react.useState(initialCardId ?? activeCards[0]?.id ?? "");
  const [purchaseDate, setPurchaseDate] = import_react.useState(todayLocalISO());
  const [installmentMode, setInstallmentMode] = import_react.useState("avista");
  const [cardInstallments, setCardInstallments] = import_react.useState("2");
  const [financingMonths, setFinancingMonths] = import_react.useState("12");
  const [firstDueDate, setFirstDueDate] = import_react.useState(todayLocalISO());
  const subcategoryOptions = state.subcategories.filter((s) => s.categoryId === categoryId && (!s.archived || s.id === item?.subcategoryId));
  const typeLocked = isCard || Boolean(item?.groupId);
  const style = TYPE_STYLE[type];
  const selectedAccount = state.accounts.find((a) => a.id === accountId);
  const effectivePaymentDate = type === "despesa" ? paymentDate : singleDate;
  const beforeInitial = !isCard && status === "liquidado" && selectedAccount !== undefined && effectivePaymentDate !== "" && effectivePaymentDate < selectedAccount.initialDate;
  const amountCents = parseBRLToCents(amount);
  const selectedCard = state.cards.find((c) => c.id === cardIdSel);
  const cardCount = installmentMode === "avista" ? 1 : Number.parseInt(cardInstallments, 10);
  const cardAvailable = selectedCard ? selectedCard.limitCents - cardUsedLimit(selectedCard, state.transactions, state.invoicePayments) : null;
  const cardPlan = !item && method === "cartao" && selectedCard && amountCents !== null && amountCents > 0 && Number.isInteger(cardCount) && cardCount >= 1 && cardCount <= 36 && purchaseDate ? cardPurchaseSchedule(selectedCard, purchaseDate, amountCents, cardCount) : null;
  const cardPlanHasPayment = cardPlan !== null && selectedCard !== undefined && cardPlan.some((plan) => state.invoicePayments.some((payment) => payment.cardId === selectedCard.id && payment.competenceMonth === plan.invoiceMonth));
  const financingCount = Number.parseInt(financingMonths, 10);
  const financingPlan = !item && method === "financiamento" && amountCents !== null && amountCents > 0 && Number.isInteger(financingCount) && financingCount >= 1 && financingCount <= 60 && firstDueDate ? financingSchedule(firstDueDate, amountCents, financingCount) : null;
  const editInvoice = isCard && card && item ? invoiceSummary(card, invoiceMonthOf(card, item), state.transactions, state.invoicePayments, todayLocalISO()) : null;
  const changeType = (next) => {
    setType(next);
    setErrors({});
    setMethodErrors({});
    if (!item) {
      if (next !== "despesa") {
        setCategoryId("");
        setSubcategoryId("");
      }
      if (next === "transferencia")
        setPersonId("");
    }
    if (next === "transferencia" && destinationId === accountId) {
      const other = activeAccounts.find((a) => a.id !== accountId);
      setDestinationId(other?.id ?? "");
    }
  };
  const changeMethod = (next) => {
    setMethod(next);
    setErrors({});
    setMethodErrors({});
  };
  const submit = (event) => {
    event.preventDefault();
    if (!item && type === "despesa" && method === "cartao") {
      const found = validateCardPurchaseInput({
        description: description.trim(),
        totalCents: amountCents,
        purchaseDate,
        installmentCount: cardCount,
        cardId: cardIdSel || null,
        availableLimitCents: cardAvailable
      });
      setMethodErrors(found);
      if (hasErrors(found) || amountCents === null || !cardIdSel)
        return;
      onCreateCardPurchase({
        description: description.trim(),
        totalCents: amountCents,
        purchaseDate,
        installmentCount: cardCount,
        cardId: cardIdSel,
        personId: personId || null,
        categoryId: categoryId || null,
        subcategoryId: subcategoryId || null
      });
      return;
    }
    if (!item && type === "despesa" && method === "financiamento") {
      const found = validateFinancingInput({
        description: description.trim(),
        installmentCents: amountCents,
        installmentCount: financingCount,
        firstDueDate,
        accountId: accountId || null
      });
      setMethodErrors(found);
      if (hasErrors(found) || amountCents === null || !accountId)
        return;
      onCreateFinancing({
        description: description.trim(),
        installmentCents: amountCents,
        installmentCount: financingCount,
        firstDueDate,
        accountId,
        personId: personId || null,
        categoryId: categoryId || null,
        subcategoryId: subcategoryId || null
      });
      return;
    }
    const input = type === "receita" ? {
      type,
      description: description.trim(),
      amountCents,
      competenceDate: singleDate,
      dueDate: status === "pendente" ? singleDate || null : null,
      paymentDate: status === "liquidado" ? singleDate || null : null,
      status,
      personId: personId || null,
      categoryId: item?.type === "receita" ? item.categoryId : null,
      subcategoryId: item?.type === "receita" ? item.subcategoryId : null,
      accountId: accountId || null,
      destinationAccountId: null,
      cardId: null
    } : type === "transferencia" ? {
      type,
      description: description.trim() || "Transferência",
      amountCents,
      competenceDate: singleDate,
      dueDate: status === "pendente" ? singleDate || null : null,
      paymentDate: status === "liquidado" ? singleDate || null : null,
      status,
      personId: null,
      categoryId: null,
      subcategoryId: null,
      accountId: accountId || null,
      destinationAccountId: destinationId || null,
      cardId: null
    } : {
      type,
      description: description.trim(),
      amountCents,
      competenceDate,
      dueDate: status === "pendente" ? dueDate || null : item?.dueDate ?? null,
      paymentDate: status === "liquidado" ? paymentDate || null : null,
      status,
      personId: personId || null,
      categoryId: categoryId || null,
      subcategoryId: subcategoryId || null,
      accountId: isCard ? null : accountId || null,
      destinationAccountId: null,
      cardId: item?.cardId ?? null
    };
    const found = validateTransactionInput(input);
    setErrors(found);
    if (hasErrors(found) || amountCents === null)
      return;
    let finalDueDate = input.dueDate;
    if (isCard && card) {
      finalDueDate = invoiceCycleFor(competenceDate, card.closingDay, card.dueDay).dueDate;
    }
    onSubmit({
      id: item?.id ?? null,
      type: input.type,
      description: input.description,
      amountCents,
      competenceDate: input.competenceDate,
      dueDate: finalDueDate,
      paymentDate: input.paymentDate,
      status: input.status,
      personId: input.personId,
      categoryId: input.categoryId,
      subcategoryId: input.subcategoryId,
      accountId: input.accountId,
      destinationAccountId: input.destinationAccountId,
      cardId: input.cardId
    });
  };
  const impact = isCard ? "Compra no cartão: conta como despesa na competência da fatura e usa o limite até a fatura ser paga. Salvar recalcula total, restante e status da fatura." : !item && type === "despesa" && method === "cartao" ? "Não sai da conta agora: entra no resultado do mês da fatura e usa o limite. O dinheiro só sai quando a fatura for paga, sem contar a despesa de novo." : !item && type === "despesa" && method === "financiamento" ? "Cria as parcelas pendentes mês a mês. Cada uma entra no resultado e no previsto do seu vencimento; o saldo da conta só cai quando você liquidar cada parcela." : type === "transferencia" ? status === "liquidado" ? "Move o dinheiro entre as contas. Não entra no resultado do mês nem muda o total." : "Fica agendada: entra no saldo previsto das duas contas, sem mudar o resultado do mês." : type === "receita" ? status === "liquidado" ? "Entra no saldo da conta (e no disponível) e no resultado do mês." : "Ainda não entra no saldo da conta; entra no previsto e no resultado do mês da data prevista." : status === "liquidado" ? "Sai do saldo da conta (e do disponível) e entra no resultado do mês da competência." : "Não sai do saldo da conta ainda; entra no previsto e no resultado do mês da competência.";
  const title = item ? type === "receita" ? "Editar receita" : type === "despesa" ? isCard ? "Editar compra no cartão" : "Editar despesa" : "Editar transferência" : type === "receita" ? "Nova receita" : type === "despesa" ? method === "cartao" ? "Nova compra no cartão" : method === "financiamento" ? "Novo financiamento" : "Nova despesa" : "Nova transferência";
  const typeButtons = [
    ["receita", "Receita"],
    ["despesa", "Despesa"],
    ["transferencia", "Transferência"]
  ];
  const amountLabel = !item && type === "despesa" && method === "cartao" ? "Valor total da compra (R$)" : !item && type === "despesa" && method === "financiamento" ? "Valor de cada parcela (R$)" : "Valor (R$)";
  const amountField = /* @__PURE__ */ jsx_runtime2.jsx(Field, {
    label: amountLabel,
    error: errors.amount ?? methodErrors.amount,
    children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
      "aria-label": amountLabel,
      className: inputCls,
      inputMode: "decimal",
      value: amount,
      onChange: (e) => setAmount(e.target.value),
      placeholder: "0,00"
    })
  });
  const descriptionField = (optional) => /* @__PURE__ */ jsx_runtime2.jsx(Field, {
    label: optional ? "Descrição (opcional)" : "Descrição",
    error: errors.description ?? methodErrors.description,
    children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
      ...FIELDS.saveTransaction.description,
      required: !optional,
      "aria-label": "Descrição do lançamento",
      className: inputCls,
      value: description,
      onChange: (e) => setDescription(e.target.value),
      placeholder: type === "receita" ? "Ex.: Salário" : type === "despesa" ? method === "financiamento" && !item ? "Ex.: Financiamento do carro" : "Ex.: Mercado" : "Ex.: Reserva do mês"
    })
  });
  const personField = (label) => /* @__PURE__ */ jsx_runtime2.jsx(Field, {
    label,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
      "aria-label": label,
      className: inputCls,
      value: personId,
      onChange: (e) => setPersonId(e.target.value),
      children: [
        /* @__PURE__ */ jsx_runtime2.jsx("option", {
          value: "",
          children: "Sem pessoa"
        }),
        peopleOptions.map((person) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
          value: person.id,
          children: [
            person.name,
            person.archived ? " (arquivada)" : ""
          ]
        }, person.id))
      ]
    })
  });
  const categoryFields = /* @__PURE__ */ jsx_runtime2.jsxs("div", {
    className: "grid grid-cols-2 gap-3",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx(Field, {
        label: "Categoria",
        children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
          "aria-label": "Categoria da despesa",
          className: inputCls,
          value: categoryId,
          onChange: (e) => {
            setCategoryId(e.target.value);
            setSubcategoryId("");
          },
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("option", {
              value: "",
              children: "Sem categoria"
            }),
            categoryOptions.map((category) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
              value: category.id,
              children: [
                category.name,
                category.archived ? " (arquivada)" : ""
              ]
            }, category.id))
          ]
        })
      }),
      /* @__PURE__ */ jsx_runtime2.jsx(Field, {
        label: "Subcategoria",
        error: errors.subcategoryId,
        children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
          "aria-label": "Subcategoria da despesa",
          className: inputCls,
          value: subcategoryId,
          disabled: !categoryId,
          onChange: (e) => setSubcategoryId(e.target.value),
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("option", {
              value: "",
              children: "Sem subcategoria"
            }),
            subcategoryOptions.map((sub) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
              value: sub.id,
              children: [
                sub.name,
                sub.archived ? " (arquivada)" : ""
              ]
            }, sub.id))
          ]
        })
      })
    ]
  });
  const accountField = (label) => /* @__PURE__ */ jsx_runtime2.jsx(Field, {
    label,
    error: errors.accountId ?? methodErrors.accountId,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
      "aria-label": label,
      className: inputCls,
      value: accountId,
      onChange: (e) => setAccountId(e.target.value),
      children: [
        /* @__PURE__ */ jsx_runtime2.jsx("option", {
          value: "",
          children: "Escolha a conta"
        }),
        accountOptions.map((account) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
          value: account.id,
          children: [
            account.name,
            account.archived ? " (arquivada)" : ""
          ]
        }, account.id))
      ]
    })
  });
  const cancelledNote = item?.status === "cancelado" && status === "cancelado" && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
    nested: true,
    tone: "warn",
    text: "Este lançamento está cancelado. Escolha a situação acima para reativá-lo ao salvar."
  });
  const methodButtons = [
    ["conta", "Conta"],
    ["cartao", "Cartão de crédito"],
    ["financiamento", "Financiamento"]
  ];
  return /* @__PURE__ */ jsx_runtime2.jsx(Modal, {
    title,
    onClose,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("form", {
      onSubmit: submit,
      className: "space-y-4",
      children: [
        item?.groupId && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--dim)]",
          children: [
            "Você está editando",
            " ",
            /* @__PURE__ */ jsx_runtime2.jsxs("strong", {
              className: "text-[var(--text)]",
              children: [
                "só",
                " ",
                item.installmentNumber && item.installmentTotal ? `a parcela ${item.installmentNumber}/${item.installmentTotal}` : "este lançamento"
              ]
            }),
            " ",
            "de “",
            item.groupLabel ?? item.description,
            "”. Os demais lançamentos do grupo não mudam."
          ]
        }),
        isCard && card && editInvoice && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--dim)]",
          children: [
            "Compra no ",
            /* @__PURE__ */ jsx_runtime2.jsx("strong", {
              className: "text-[var(--text)]",
              children: card.name
            }),
            ", fatura de ",
            formatMonthBR(editInvoice.month),
            ": total",
            " ",
            formatBRL(editInvoice.totalCents),
            editInvoice.paidCents > 0 ? `, já pago ${formatBRL(editInvoice.paidCents)}, restante ${formatBRL(editInvoice.remainingCents)}` : "",
            ".",
            " ",
            editInvoice.paidCents > 0 ? "Esta fatura já tem pagamento: salvar recalcula total, restante e status — se o pagamento passar do novo total, a diferença aparece como crédito." : "Ela liquida quando a fatura for paga, na tela de faturas."
          ]
        }),
        !typeLocked ? /* @__PURE__ */ jsx_runtime2.jsx("div", {
          className: "grid grid-cols-3 gap-1 rounded-2xl bg-[var(--surface-2)] p-1",
          role: "group",
          "aria-label": "Tipo do lançamento",
          children: typeButtons.map(([value, label]) => /* @__PURE__ */ jsx_runtime2.jsx("button", {
            type: "button",
            "aria-pressed": type === value,
            onClick: () => changeType(value),
            className: "rounded-xl px-2 py-2 text-sm font-bold",
            style: {
              background: type === value ? TYPE_STYLE[value].accent : "transparent",
              color: type === value ? TYPE_STYLE[value].onAccent : "var(--dim)"
            },
            children: label
          }, value))
        }) : /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "text-sm font-semibold text-[var(--dim)]",
          children: [
            type === "transferencia" ? "Transferência" : type === "receita" ? "Receita" : "Despesa",
            isCard ? " no cartão" : " de grupo",
            " — o tipo não muda na edição."
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "rounded-2xl px-4 py-3",
          style: { background: style.soft },
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("p", {
              className: "font-bold",
              style: { color: style.accent },
              children: style.banner
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("p", {
              className: "text-sm text-[var(--dim)]",
              children: !item && type === "despesa" && method === "cartao" ? "Valor total da compra, à vista ou parcelado, direto na fatura." : !item && type === "despesa" && method === "financiamento" ? "Valor de cada parcela, repetido todo mês — diferente do cartão." : !item && type === "despesa" ? "Pix, débito ou dinheiro, saindo de uma conta." : style.bannerDetail
            })
          ]
        }),
        type === "receita" && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
          children: [
            amountField,
            descriptionField(false),
            personField("Quem recebeu"),
            accountField("Conta onde entrou"),
            /* @__PURE__ */ jsx_runtime2.jsx(StatusChoice, {
              label: "Situação",
              ariaLabel: "Situação da receita",
              value: status,
              options: [
                ["liquidado", "Recebido"],
                ["pendente", "A receber"]
              ],
              accent: style.accent,
              onAccent: style.onAccent,
              onChange: setStatus
            }),
            cancelledNote,
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: status === "liquidado" ? "Data do recebimento" : "Data prevista",
              error: errors.competenceDate,
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": status === "liquidado" ? "Data do recebimento" : "Data prevista do recebimento",
                type: "date",
                className: inputCls,
                value: singleDate,
                onChange: (e) => setSingleDate(e.target.value)
              })
            })
          ]
        }),
        type === "despesa" && !item && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("span", {
              className: "mb-1 block text-sm font-semibold",
              children: "Forma de pagamento"
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("div", {
              className: "grid grid-cols-3 gap-1 rounded-2xl bg-[var(--surface-2)] p-1",
              role: "group",
              "aria-label": "Forma de pagamento da despesa",
              children: methodButtons.map(([value, label]) => /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                "aria-pressed": method === value,
                onClick: () => changeMethod(value),
                className: "rounded-xl px-1 py-2 text-[13px] font-bold",
                style: {
                  background: method === value ? style.accent : "transparent",
                  color: method === value ? style.onAccent : "var(--dim)"
                },
                children: label
              }, value))
            })
          ]
        }),
        type === "despesa" && (item || method === "conta") && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
          children: [
            amountField,
            descriptionField(false),
            personField("Quem gastou"),
            categoryFields,
            !isCard && accountField("Conta de onde sai"),
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: isCard ? "Competência (mês da fatura)" : "Competência",
              error: errors.competenceDate,
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": "Data de competência",
                type: "date",
                className: inputCls,
                value: competenceDate,
                onChange: (e) => setCompetenceDate(e.target.value)
              })
            }),
            isCard && card && competenceDate && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
              className: "text-xs text-[var(--dim)]",
              children: [
                "Cai na fatura de",
                " ",
                formatMonthBR(item?.invoiceMonth && competenceDate === item.competenceDate ? item.invoiceMonth : invoiceCycleFor(competenceDate, card.closingDay, card.dueDay).competenceMonth),
                item?.purchaseDate ? ` · compra em ${formatDateBR(item.purchaseDate)}` : item && monthKey(item.competenceDate) !== invoiceMonthOf(card, item) ? ` · compra em ${formatDateBR(item.competenceDate)}` : "",
                "."
              ]
            }),
            !isCard && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
              children: [
                /* @__PURE__ */ jsx_runtime2.jsx(StatusChoice, {
                  label: "Situação",
                  ariaLabel: "Situação da despesa",
                  value: status,
                  options: [
                    ["liquidado", "Pago"],
                    ["pendente", "A pagar"]
                  ],
                  accent: style.accent,
                  onAccent: style.onAccent,
                  onChange: setStatus
                }),
                cancelledNote,
                status === "liquidado" ? /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                  label: "Data de pagamento",
                  error: errors.paymentDate,
                  children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                    "aria-label": "Data de pagamento",
                    type: "date",
                    className: inputCls,
                    value: paymentDate,
                    onChange: (e) => setPaymentDate(e.target.value)
                  })
                }) : status === "pendente" && /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                  label: "Vencimento (opcional)",
                  error: errors.dueDate,
                  children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                    "aria-label": "Data de vencimento opcional",
                    type: "date",
                    className: inputCls,
                    value: dueDate,
                    onChange: (e) => setDueDate(e.target.value)
                  })
                })
              ]
            })
          ]
        }),
        type === "despesa" && !item && method === "cartao" && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
          children: [
            amountField,
            descriptionField(false),
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: "Cartão",
              error: methodErrors.cardId,
              children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                "aria-label": "Cartão da compra",
                className: inputCls,
                value: cardIdSel,
                onChange: (e) => setCardIdSel(e.target.value),
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "",
                    children: "Escolha o cartão"
                  }),
                  activeCards.map((option) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
                    value: option.id,
                    children: [
                      option.name,
                      " (fecha dia ",
                      option.closingDay,
                      ", vence dia",
                      " ",
                      option.dueDay,
                      ")"
                    ]
                  }, option.id))
                ]
              })
            }),
            activeCards.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
              nested: true,
              tone: "warn",
              text: "Nenhum cartão ativo. Crie em Mais → Criar antes de lançar a compra."
            }),
            selectedCard && cardAvailable !== null && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
              className: "text-sm text-[var(--dim)]",
              children: [
                "Limite disponível no ",
                selectedCard.name,
                ":",
                " ",
                /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                  className: "money",
                  style: {
                    color: cardAvailable < 0 ? "var(--expense)" : "var(--text)"
                  },
                  children: formatBRL(cardAvailable)
                }),
                " ",
                "de ",
                formatBRL(selectedCard.limitCents),
                amountCents !== null && amountCents > 0 ? amountCents > cardAvailable ? " — o total passa do disponível e a compra será bloqueada." : ` — depois da compra: ${formatBRL(cardAvailable - amountCents)}.` : "."
              ]
            }),
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: "Data da compra",
              error: methodErrors.purchaseDate,
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": "Data da compra no cartão",
                type: "date",
                className: inputCls,
                value: purchaseDate,
                onChange: (e) => setPurchaseDate(e.target.value)
              })
            }),
            /* @__PURE__ */ jsx_runtime2.jsxs("div", {
              children: [
                /* @__PURE__ */ jsx_runtime2.jsx("span", {
                  className: "mb-1 block text-sm font-semibold",
                  children: "Parcelamento"
                }),
                /* @__PURE__ */ jsx_runtime2.jsx("div", {
                  className: "grid grid-cols-2 gap-1 rounded-2xl bg-[var(--surface-2)] p-1",
                  role: "group",
                  "aria-label": "À vista ou parcelado",
                  children: [
                    ["avista", "À vista (1x)"],
                    ["parcelado", "Parcelado"]
                  ].map(([value, label]) => /* @__PURE__ */ jsx_runtime2.jsx("button", {
                    type: "button",
                    "aria-pressed": installmentMode === value,
                    onClick: () => setInstallmentMode(value),
                    className: "rounded-xl px-2 py-2 text-sm font-bold",
                    style: {
                      background: installmentMode === value ? style.accent : "transparent",
                      color: installmentMode === value ? style.onAccent : "var(--dim)"
                    },
                    children: label
                  }, value))
                })
              ]
            }),
            installmentMode === "parcelado" && /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: "Quantidade de parcelas",
              error: methodErrors.installments,
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                ...FIELDS.createCardPurchase.installmentCount,
                "aria-label": "Quantidade de parcelas no cartão",
                className: inputCls,
                value: cardInstallments,
                onChange: (e) => setCardInstallments(e.target.value)
              })
            }),
            personField("Quem gastou"),
            categoryFields,
            cardPlan && selectedCard && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
              className: "rounded-2xl bg-[var(--surface-2)] px-4 py-3",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                  className: "text-sm font-bold",
                  children: [
                    "Prévia: ",
                    cardPlan.length,
                    "x · total",
                    " ",
                    formatBRL(amountCents ?? 0)
                  ]
                }),
                /* @__PURE__ */ jsx_runtime2.jsx("ul", {
                  className: "mt-2 max-h-44 space-y-1 overflow-y-auto text-sm text-[var(--dim)]",
                  children: cardPlan.map((plan) => /* @__PURE__ */ jsx_runtime2.jsxs("li", {
                    className: "flex flex-wrap justify-between gap-2",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                        children: [
                          plan.installmentNumber,
                          "/",
                          plan.installmentTotal,
                          " · fatura de",
                          " ",
                          formatMonthBR(plan.invoiceMonth)
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "money font-semibold text-[var(--text)]",
                        children: formatBRL(plan.amountCents)
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                        children: [
                          "vence ",
                          formatDateBR(plan.dueDate)
                        ]
                      })
                    ]
                  }, plan.installmentNumber))
                }),
                /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                  className: "mt-2 text-xs text-[var(--dim)]",
                  children: [
                    "Compra no dia do fechamento (dia ",
                    selectedCard.closingDay,
                    ") ou depois cai na fatura seguinte. A diferença de centavos vai para a última parcela."
                  ]
                }),
                cardPlanHasPayment && /* @__PURE__ */ jsx_runtime2.jsx("p", {
                  className: "mt-1 text-xs text-[var(--warn)]",
                  children: "Atenção: alguma fatura desta prévia já tem pagamento. A compra entra nela e total, restante e status são recalculados."
                })
              ]
            })
          ]
        }),
        type === "despesa" && !item && method === "financiamento" && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
          children: [
            amountField,
            /* @__PURE__ */ jsx_runtime2.jsxs("p", {
              className: "-mt-2 text-xs text-[var(--dim)]",
              children: [
                "Aqui o valor é o de ",
                /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                  children: "cada parcela mensal"
                }),
                ", não o total do financiamento."
              ]
            }),
            descriptionField(false),
            /* @__PURE__ */ jsx_runtime2.jsxs("div", {
              className: "grid grid-cols-2 gap-3",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                  label: "Quantidade de meses",
                  error: methodErrors.installments,
                  children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                    ...FIELDS.createFinancing.installmentCount,
                    "aria-label": "Quantidade de meses do financiamento",
                    className: inputCls,
                    value: financingMonths,
                    onChange: (e) => setFinancingMonths(e.target.value)
                  })
                }),
                /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                  label: "Primeiro vencimento",
                  error: methodErrors.firstDueDate,
                  children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                    "aria-label": "Primeiro vencimento do financiamento",
                    type: "date",
                    className: inputCls,
                    value: firstDueDate,
                    onChange: (e) => setFirstDueDate(e.target.value)
                  })
                })
              ]
            }),
            accountField("Conta de débito"),
            personField("Quem paga"),
            categoryFields,
            financingPlan && amountCents !== null && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
              className: "rounded-2xl bg-[var(--surface-2)] px-4 py-3",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                  className: "text-sm font-bold",
                  children: [
                    "Prévia: ",
                    financingPlan.length,
                    "x de ",
                    formatBRL(amountCents),
                    " · total do financiamento",
                    " ",
                    formatBRL(amountCents * financingPlan.length)
                  ]
                }),
                /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                  className: "mt-1 text-sm text-[var(--dim)]",
                  children: [
                    "De ",
                    formatDateBR(financingPlan[0]?.dueDate),
                    " a",
                    " ",
                    formatDateBR(financingPlan[financingPlan.length - 1]?.dueDate),
                    ", todo mês na conta escolhida. Mês curto ajusta o dia e o mês seguinte volta ao dia original."
                  ]
                })
              ]
            })
          ]
        }),
        type === "transferencia" && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
          children: [
            amountField,
            descriptionField(true),
            /* @__PURE__ */ jsx_runtime2.jsxs("div", {
              className: "grid grid-cols-2 gap-3",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                  label: "Conta de origem",
                  error: errors.accountId,
                  children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                    "aria-label": "Conta de origem da transferência",
                    className: inputCls,
                    value: accountId,
                    onChange: (e) => setAccountId(e.target.value),
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("option", {
                        value: "",
                        children: "Origem"
                      }),
                      accountOptions.map((account) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
                        value: account.id,
                        children: [
                          account.name,
                          account.archived ? " (arquivada)" : ""
                        ]
                      }, account.id))
                    ]
                  })
                }),
                /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                  label: "Conta de destino",
                  error: errors.destinationAccountId,
                  children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                    "aria-label": "Conta de destino da transferência",
                    className: inputCls,
                    value: destinationId,
                    onChange: (e) => setDestinationId(e.target.value),
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("option", {
                        value: "",
                        children: "Destino"
                      }),
                      accountOptions.map((account) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
                        value: account.id,
                        children: [
                          account.name,
                          account.archived ? " (arquivada)" : ""
                        ]
                      }, account.id))
                    ]
                  })
                })
              ]
            }),
            activeAccounts.length < 2 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
              nested: true,
              tone: "warn",
              text: "Transferência precisa de duas contas ativas. Crie outra em Mais → Criar."
            }),
            /* @__PURE__ */ jsx_runtime2.jsx(StatusChoice, {
              label: "Situação",
              ariaLabel: "Situação da transferência",
              value: status,
              options: [
                ["liquidado", "Já transferido"],
                ["pendente", "Agendada"]
              ],
              accent: style.accent,
              onAccent: style.onAccent,
              onChange: setStatus
            }),
            cancelledNote,
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: status === "liquidado" ? "Data da transferência" : "Data prevista",
              error: errors.competenceDate,
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": status === "liquidado" ? "Data da transferência" : "Data prevista da transferência",
                type: "date",
                className: inputCls,
                value: singleDate,
                onChange: (e) => setSingleDate(e.target.value)
              })
            })
          ]
        }),
        beforeInitial && selectedAccount && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--warn)]",
          children: [
            "Atenção: a data é anterior à data do saldo inicial de",
            " ",
            selectedAccount.name,
            " (",
            formatDateBR(selectedAccount.initialDate),
            "), então este lançamento não entra no saldo da conta — ele já está refletido no saldo inicial."
          ]
        }),
        item && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "rounded-2xl bg-[var(--surface-2)] px-4 py-3",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsxs("p", {
              className: "flex items-center gap-2 text-sm font-semibold",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsx(Paperclip, {
                  size: 15,
                  className: "text-[var(--accent)]"
                }),
                "Comprovante (opcional)"
              ]
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("p", {
              className: "mt-1 text-xs leading-relaxed text-[var(--dim)]",
              children: state.attachments.some((a) => a.linkType === "transaction" && a.linkId === item.id) ? "Este lançamento já tem comprovante anexado." : "Nenhum comprovante anexado. Imagem ou PDF de até 5 MB."
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("button", {
              type: "button",
              onClick: () => onOpenAttachment(item),
              className: "mt-2 rounded-xl bg-[var(--surface)] px-3 py-2 text-sm font-semibold text-[var(--accent)]",
              children: state.attachments.some((a) => a.linkType === "transaction" && a.linkId === item.id) ? "Ver, substituir ou remover comprovante" : "Anexar comprovante"
            })
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "text-sm leading-relaxed text-[var(--dim)]",
          children: impact
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(FormButtons, {
          busy,
          submitLabel: item ? "Salvar alterações" : type === "receita" ? "Salvar receita" : type === "despesa" ? method === "cartao" ? installmentMode === "parcelado" ? "Salvar compra parcelada" : "Salvar compra no cartão" : method === "financiamento" ? "Salvar financiamento" : "Salvar despesa" : "Salvar transferência",
          accent: style.accent,
          onAccent: style.onAccent,
          onClose
        })
      ]
    })
  });
}
function Modal({
  title,
  onClose,
  children
}) {
  return /* @__PURE__ */ jsx_runtime2.jsx("div", {
    className: "fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4",
    role: "dialog",
    "aria-modal": "true",
    "aria-label": title,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("div", {
      className: "max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-[var(--surface)] p-5 pb-safe sm:rounded-3xl",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "mb-4 flex items-center justify-between gap-3",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("h2", {
              className: "text-lg font-bold",
              children: title
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("button", {
              type: "button",
              "aria-label": "Fechar",
              onClick: onClose,
              className: "rounded-lg bg-[var(--surface-2)] p-2 text-[var(--dim)]",
              children: /* @__PURE__ */ jsx_runtime2.jsx(X, {
                size: 18
              })
            })
          ]
        }),
        children
      ]
    })
  });
}
function Field({
  label,
  error,
  children
}) {
  return /* @__PURE__ */ jsx_runtime2.jsxs("label", {
    className: "block",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx("span", {
        className: "mb-1 block text-sm font-semibold",
        children: label
      }),
      children,
      error && /* @__PURE__ */ jsx_runtime2.jsx("span", {
        className: "mt-1 block text-sm text-[var(--expense)]",
        children: error
      })
    ]
  });
}
var inputCls = "w-full rounded-xl border border-[var(--border)] bg-[var(--surface-2)] px-3 py-2.5 text-[var(--text)] outline-none focus:border-[var(--accent)]";
function hexToRgb(hex) {
  const match = /^#([0-9a-fA-F]{6})$/.exec(hex);
  if (!match?.[1])
    return [139, 92, 246];
  const value = parseInt(match[1], 16);
  return [value >> 16 & 255, value >> 8 & 255, value & 255];
}
function rgbToHex(r, g, b) {
  const channel = (v) => Math.min(255, Math.max(0, Math.round(v))).toString(16).padStart(2, "0");
  return `#${channel(r)}${channel(g)}${channel(b)}`;
}
function ColorPicker({
  value,
  onChange
}) {
  const [r, g, b] = hexToRgb(value);
  const [draft, setDraft] = import_react.useState([
    String(r),
    String(g),
    String(b)
  ]);
  import_react.useEffect(() => {
    setDraft([String(r), String(g), String(b)]);
  }, [value]);
  const setChannel = (index, raw) => {
    const next = [...draft];
    next[index] = raw;
    setDraft(next);
    const parsed = next.map((item) => item.trim() === "" ? null : Number(item));
    if (parsed.every((item) => item !== null && Number.isFinite(item))) {
      onChange(rgbToHex(parsed[0] ?? 0, parsed[1] ?? 0, parsed[2] ?? 0));
    }
  };
  const channels = [
    { label: "R", name: "vermelho", index: 0 },
    { label: "G", name: "verde", index: 1 },
    { label: "B", name: "azul", index: 2 }
  ];
  return /* @__PURE__ */ jsx_runtime2.jsxs("div", {
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx("span", {
        className: "mb-1 block text-sm font-semibold",
        children: "Cor"
      }),
      /* @__PURE__ */ jsx_runtime2.jsx("div", {
        className: "flex flex-wrap gap-2",
        children: COLORS.map((color) => /* @__PURE__ */ jsx_runtime2.jsx("button", {
          type: "button",
          "aria-label": `Cor ${color}`,
          "aria-pressed": value.toLowerCase() === color,
          onClick: () => onChange(color),
          className: "flex h-9 w-9 items-center justify-center rounded-full",
          style: {
            background: color,
            outline: value.toLowerCase() === color ? "2px solid #fff" : "none",
            outlineOffset: 2
          },
          children: value.toLowerCase() === color && /* @__PURE__ */ jsx_runtime2.jsx(Check, {
            size: 16,
            color: "#fff"
          })
        }, color))
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "mt-3 rounded-2xl bg-[var(--surface-2)] p-3",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "flex items-center gap-3",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: "h-10 w-10 shrink-0 rounded-xl border border-[var(--border)]",
                style: { background: value },
                role: "img",
                "aria-label": `Prévia da cor ${value}`
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                className: "min-w-0 text-sm",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("span", {
                    className: "block font-bold",
                    children: "Cor personalizada (RGB)"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                    className: "block text-xs text-[var(--dim)]",
                    children: [
                      "rgb(",
                      r,
                      ", ",
                      g,
                      ", ",
                      b,
                      ") · ",
                      value.toLowerCase()
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("label", {
                className: "ml-auto flex shrink-0 items-center gap-2 text-xs font-semibold text-[var(--dim)]",
                children: [
                  "Seletor",
                  /* @__PURE__ */ jsx_runtime2.jsx("input", {
                    type: "color",
                    "aria-label": "Seletor de cor",
                    value: value.toLowerCase(),
                    onChange: (e) => onChange(e.target.value),
                    className: "h-9 w-11 cursor-pointer rounded-lg border border-[var(--border)] bg-transparent p-0.5"
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("div", {
            className: "mt-3 grid grid-cols-3 gap-2",
            children: channels.map((channel) => /* @__PURE__ */ jsx_runtime2.jsxs("label", {
              className: "block",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                  className: "mb-1 block text-xs font-bold",
                  children: [
                    channel.label,
                    " ",
                    /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                      className: "font-medium text-[var(--dim)]",
                      children: [
                        "(",
                        channel.name,
                        ")"
                      ]
                    })
                  ]
                }),
                /* @__PURE__ */ jsx_runtime2.jsx("input", {
                  type: "number",
                  inputMode: "numeric",
                  min: 0,
                  max: 255,
                  step: 1,
                  "aria-label": `Canal ${channel.label} (${channel.name}), de 0 a 255`,
                  className: inputCls,
                  value: draft[channel.index],
                  onChange: (e) => setChannel(channel.index, e.target.value),
                  onBlur: () => setDraft([String(r), String(g), String(b)])
                })
              ]
            }, channel.label))
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("p", {
            className: "mt-2 text-xs text-[var(--dim)]",
            children: "Cada canal vai de 0 a 255. A prévia e os campos ficam sincronizados com a cor escolhida acima."
          })
        ]
      })
    ]
  });
}
function FormButtons({
  busy,
  submitLabel,
  accent,
  onAccent,
  onClose
}) {
  return /* @__PURE__ */ jsx_runtime2.jsxs("div", {
    className: "mt-5 flex gap-2",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx("button", {
        type: "submit",
        disabled: busy,
        className: "flex-1 rounded-xl px-4 py-2.5 font-semibold disabled:opacity-60",
        style: {
          background: accent ?? "var(--accent)",
          color: onAccent ?? "#fff"
        },
        children: busy ? "Salvando…" : submitLabel
      }),
      /* @__PURE__ */ jsx_runtime2.jsx("button", {
        type: "button",
        onClick: onClose,
        className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
        children: "Cancelar"
      })
    ]
  });
}
function AccountForm({
  item,
  busy,
  onClose,
  onSubmit
}) {
  const [name, setName] = import_react.useState(item?.name ?? "");
  const [type, setType] = import_react.useState(item?.type ?? "banco");
  const [balance, setBalance] = import_react.useState(item ? centsToInput(item.initialBalanceCents) : "0,00");
  const [date, setDate] = import_react.useState(item?.initialDate ?? todayLocalISO());
  const [color, setColor] = import_react.useState(item?.color ?? COLORS[0] ?? "#16a34a");
  const [error, setError] = import_react.useState("");
  const submit = (event) => {
    event.preventDefault();
    if (!name.trim())
      return setError("Informe o nome da conta.");
    const cents = parseBRLToCents(balance);
    if (cents === null)
      return setError("Informe o saldo inicial, como 1.250,00.");
    if (!date)
      return setError("Informe a data do saldo inicial.");
    setError("");
    onSubmit({
      id: item?.id ?? null,
      name: name.trim(),
      type,
      initialBalanceCents: cents,
      initialDate: date,
      color
    });
  };
  return /* @__PURE__ */ jsx_runtime2.jsx(Modal, {
    title: item ? "Editar conta" : "Nova conta",
    onClose,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("form", {
      onSubmit: submit,
      className: "space-y-4",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Nome",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            ...FIELDS.saveAccount.name,
            "aria-label": "Nome da conta",
            className: inputCls,
            value: name,
            onChange: (e) => setName(e.target.value),
            placeholder: "Ex.: Banco Exemplo"
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Tipo",
          children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
            "aria-label": "Tipo da conta",
            className: inputCls,
            value: type,
            onChange: (e) => setType(e.target.value),
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("option", {
                value: "banco",
                children: "Banco"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("option", {
                value: "carteira",
                children: "Carteira"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("option", {
                value: "outro",
                children: "Outro"
              })
            ]
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "grid grid-cols-2 gap-3",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: "Saldo inicial (R$)",
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": "Saldo inicial em reais",
                className: inputCls,
                inputMode: "decimal",
                value: balance,
                onChange: (e) => setBalance(e.target.value),
                placeholder: "0,00"
              })
            }),
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: "Data do saldo",
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": "Data do saldo inicial",
                type: "date",
                className: inputCls,
                value: date,
                onChange: (e) => setDate(e.target.value)
              })
            })
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(ColorPicker, {
          value: color,
          onChange: setColor
        }),
        error && /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "text-sm text-[var(--expense)]",
          children: error
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(FormButtons, {
          busy,
          submitLabel: "Salvar conta",
          onClose
        })
      ]
    })
  });
}
function CardForm({
  item,
  accounts,
  busy,
  onClose,
  onSubmit
}) {
  const [name, setName] = import_react.useState(item?.name ?? "");
  const [limit, setLimit] = import_react.useState(item ? centsToInput(item.limitCents) : "");
  const [closingDay, setClosingDay] = import_react.useState(String(item?.closingDay ?? 25));
  const [dueDay, setDueDay] = import_react.useState(String(item?.dueDay ?? 5));
  const [color, setColor] = import_react.useState(item?.color ?? COLORS[0] ?? "#16a34a");
  const [accountId, setAccountId] = import_react.useState(item?.defaultAccountId ?? "");
  const [error, setError] = import_react.useState("");
  const submit = (event) => {
    event.preventDefault();
    if (!name.trim())
      return setError("Informe o nome do cartão.");
    const limitCents = parseBRLToCents(limit);
    if (limitCents === null || limitCents <= 0)
      return setError("Informe um limite maior que zero, como 5.000,00.");
    const closing = Number(closingDay);
    const due = Number(dueDay);
    if (!Number.isInteger(closing) || closing < 1 || closing > 31)
      return setError("O dia de fechamento vai de 1 a 31.");
    if (!Number.isInteger(due) || due < 1 || due > 31)
      return setError("O dia de vencimento vai de 1 a 31.");
    setError("");
    onSubmit({
      id: item?.id ?? null,
      name: name.trim(),
      limitCents,
      closingDay: closing,
      dueDay: due,
      color,
      defaultAccountId: accountId || null
    });
  };
  return /* @__PURE__ */ jsx_runtime2.jsx(Modal, {
    title: item ? "Editar cartão" : "Novo cartão",
    onClose,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("form", {
      onSubmit: submit,
      className: "space-y-4",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Nome",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            ...FIELDS.saveCard.name,
            "aria-label": "Nome do cartão",
            className: inputCls,
            value: name,
            onChange: (e) => setName(e.target.value),
            placeholder: "Ex.: Cartão Exemplo"
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Limite total (R$)",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            "aria-label": "Limite total em reais",
            className: inputCls,
            inputMode: "decimal",
            value: limit,
            onChange: (e) => setLimit(e.target.value),
            placeholder: "5.000,00"
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "grid grid-cols-2 gap-3",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: "Dia de fechamento",
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                ...FIELDS.saveCard.closingDay,
                "aria-label": "Dia de fechamento da fatura",
                className: inputCls,
                value: closingDay,
                onChange: (e) => setClosingDay(e.target.value)
              })
            }),
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: "Dia de vencimento",
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                ...FIELDS.saveCard.dueDay,
                "aria-label": "Dia de vencimento da fatura",
                className: inputCls,
                value: dueDay,
                onChange: (e) => setDueDay(e.target.value)
              })
            })
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "text-xs text-[var(--dim)]",
          children: "Fechamento dia 31 em fevereiro cai no último dia do mês, sem transbordar para março."
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Conta padrão de pagamento",
          children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
            "aria-label": "Conta padrão de pagamento da fatura",
            className: inputCls,
            value: accountId,
            onChange: (e) => setAccountId(e.target.value),
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("option", {
                value: "",
                children: "Sem conta padrão"
              }),
              accounts.map((account) => /* @__PURE__ */ jsx_runtime2.jsx("option", {
                value: account.id,
                children: account.name
              }, account.id))
            ]
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(ColorPicker, {
          value: color,
          onChange: setColor
        }),
        error && /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "text-sm text-[var(--expense)]",
          children: error
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(FormButtons, {
          busy,
          submitLabel: "Salvar cartão",
          onClose
        })
      ]
    })
  });
}
function CategoryForm({
  item,
  busy,
  onClose,
  onSubmit
}) {
  const [name, setName] = import_react.useState(item?.name ?? "");
  const [icon, setIcon] = import_react.useState(item?.icon ?? "tag");
  const [color, setColor] = import_react.useState(item?.color ?? COLORS[0] ?? "#16a34a");
  const [error, setError] = import_react.useState("");
  const submit = (event) => {
    event.preventDefault();
    if (!name.trim())
      return setError("Informe o nome da categoria.");
    setError("");
    onSubmit({ id: item?.id ?? null, name: name.trim(), icon, color });
  };
  return /* @__PURE__ */ jsx_runtime2.jsx(Modal, {
    title: item ? "Editar categoria" : "Nova categoria",
    onClose,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("form", {
      onSubmit: submit,
      className: "space-y-4",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Nome",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            ...FIELDS.saveCategory.name,
            "aria-label": "Nome da categoria",
            className: inputCls,
            value: name,
            onChange: (e) => setName(e.target.value),
            placeholder: "Ex.: Moradia"
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("span", {
              className: "mb-1 block text-sm font-semibold",
              children: "Ícone"
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("div", {
              className: "grid grid-cols-4 gap-2",
              children: Object.entries(CATEGORY_ICONS).map(([key, Icon]) => /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                type: "button",
                "aria-label": `Ícone ${CATEGORY_ICON_LABELS[key] ?? key}`,
                "aria-pressed": icon === key,
                onClick: () => setIcon(key),
                className: "flex flex-col items-center justify-center gap-1 rounded-xl px-1 py-2",
                style: {
                  background: icon === key ? "var(--accent)" : "var(--surface-2)",
                  color: icon === key ? "var(--on-accent)" : "var(--dim)"
                },
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(Icon, {
                    size: 18
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("span", {
                    className: "text-center text-[10px] font-semibold leading-tight",
                    children: CATEGORY_ICON_LABELS[key] ?? key
                  })
                ]
              }, key))
            })
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(ColorPicker, {
          value: color,
          onChange: setColor
        }),
        error && /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "text-sm text-[var(--expense)]",
          children: error
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(FormButtons, {
          busy,
          submitLabel: "Salvar categoria",
          onClose
        })
      ]
    })
  });
}
function NameForm({
  title,
  initial,
  busy,
  onClose,
  onSubmit
}) {
  const [name, setName] = import_react.useState(initial);
  const [error, setError] = import_react.useState("");
  const submit = (event) => {
    event.preventDefault();
    if (!name.trim())
      return setError("Informe um nome.");
    setError("");
    onSubmit(name.trim());
  };
  return /* @__PURE__ */ jsx_runtime2.jsx(Modal, {
    title,
    onClose,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("form", {
      onSubmit: submit,
      className: "space-y-4",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Nome",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            ...FIELDS.savePerson.name,
            "aria-label": "Nome",
            className: inputCls,
            value: name,
            onChange: (e) => setName(e.target.value)
          })
        }),
        error && /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "text-sm text-[var(--expense)]",
          children: error
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(FormButtons, {
          busy,
          submitLabel: "Salvar",
          onClose
        })
      ]
    })
  });
}
function DeleteRecordDialog({
  target,
  linkCount,
  busy,
  onClose,
  onArchive,
  onDelete
}) {
  if (linkCount > 0) {
    return /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
      title: `Excluir ${target.name}?`,
      onClose,
      children: [
        /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "text-sm text-[var(--dim)]",
          children: [
            "Não dá para excluir: há ",
            linkCount,
            " ",
            linkCount === 1 ? "vínculo" : "vínculos",
            " com este cadastro (lançamentos ou outros registros). Excluir deixaria o histórico órfão e mudaria os cálculos."
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "mt-2 text-sm text-[var(--dim)]",
          children: "Arquive para tirar da lista sem apagar nada — dá para desarquivar depois."
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "mt-5 flex flex-col gap-2",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsxs("button", {
              type: "button",
              disabled: busy,
              onClick: onArchive,
              className: "flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 font-semibold text-[var(--on-accent)]",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsx(Archive, {
                  size: 16
                }),
                " Arquivar ",
                target.name
              ]
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("button", {
              type: "button",
              onClick: onClose,
              className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
              children: "Cancelar"
            })
          ]
        })
      ]
    });
  }
  return /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
    title: `Excluir ${target.name}?`,
    onClose,
    children: [
      /* @__PURE__ */ jsx_runtime2.jsx("p", {
        className: "text-sm text-[var(--dim)]",
        children: "Este cadastro não tem vínculos e será apagado de vez. Essa ação não tem desfazer."
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "mt-5 flex flex-col gap-2",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx("button", {
            type: "button",
            disabled: busy,
            onClick: onDelete,
            className: "rounded-xl bg-[var(--expense)] px-4 py-2.5 font-semibold text-white",
            children: "Excluir de vez"
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("button", {
            type: "button",
            onClick: onClose,
            className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
            children: "Cancelar"
          })
        ]
      })
    ]
  });
}
function DeleteTransactionDialog({
  tx,
  state,
  busy,
  onClose,
  onDelete
}) {
  const [confirmingGroup, setConfirmingGroup] = import_react.useState(false);
  const [confirmingSeries, setConfirmingSeries] = import_react.useState(false);
  const [understood, setUnderstood] = import_react.useState(false);
  const groupItems = tx.groupId ? state.transactions.filter((item) => item.groupId === tx.groupId) : [tx];
  const invoicePaidNote = (() => {
    const affected = new Map;
    for (const item of groupItems) {
      if (!item.cardId)
        continue;
      const itemCard = state.cards.find((c) => c.id === item.cardId);
      if (!itemCard)
        continue;
      const itemMonth = invoiceMonthOf(itemCard, item);
      const paid = state.invoicePayments.filter((payment) => payment.cardId === itemCard.id && payment.competenceMonth === itemMonth).reduce((sum, payment) => sum + payment.amountCents, 0);
      if (paid > 0) {
        affected.set(`${itemCard.name} · ${formatMonthBR(itemMonth)}`, paid);
      }
    }
    if (affected.size === 0)
      return null;
    const parts = [...affected.entries()].map(([label, paid]) => `${label} já tem ${formatBRL(paid)} pagos`);
    return `Atenção: ${parts.join("; ")}. Excluir recalcula total, restante e status da fatura — pagamento acima do novo total aparece como crédito, sem número negativo escondido.`;
  })();
  const invoicePaidNoteBlock = invoicePaidNote ? /* @__PURE__ */ jsx_runtime2.jsx("p", {
    className: "mt-2 rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--warn)]",
    children: invoicePaidNote
  }) : null;
  if (tx.recurrenceId) {
    const series = state.recurrences.find((r) => r.id === tx.recurrenceId);
    const occurrences = state.transactions.filter((item) => item.recurrenceId === tx.recurrenceId);
    const pendingCount = occurrences.filter((item) => item.status === "pendente").length;
    const settledCount = occurrences.length - pendingCount;
    const fromMonth = tx.recurrenceMonth ?? tx.competenceDate.slice(0, 7);
    const futurePending = occurrences.filter((item) => item.status === "pendente" && (item.recurrenceMonth ?? "") >= fromMonth).length;
    if (confirmingSeries) {
      return /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
        title: "Apagar a série inteira?",
        onClose,
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "text-sm leading-relaxed text-[var(--dim)]",
            children: [
              "Isso apaga a série “",
              series?.description ?? tx.description,
              "” e as",
              " ",
              /* @__PURE__ */ jsx_runtime2.jsxs("strong", {
                className: "text-[var(--text)]",
                children: [
                  pendingCount,
                  " ocorrência(s) pendente(s)"
                ]
              }),
              ". As ",
              settledCount,
              " já liquidada(s) ficam como lançamento comum — o passado não é apagado. Não tem desfazer."
            ]
          }),
          invoicePaidNoteBlock,
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-5 flex flex-col gap-2",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                disabled: busy,
                onClick: () => onDelete("series"),
                className: "rounded-xl bg-[var(--expense)] px-4 py-2.5 font-semibold text-white",
                children: "Apagar série e pendentes"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: () => setConfirmingSeries(false),
                className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
                children: "Voltar"
              })
            ]
          })
        ]
      });
    }
    return /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
      title: "Excluir ocorrência recorrente",
      onClose,
      children: [
        /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "text-sm leading-relaxed text-[var(--dim)]",
          children: [
            "Você clicou na ocorrência de",
            " ",
            /* @__PURE__ */ jsx_runtime2.jsx("strong", {
              className: "text-[var(--text)]",
              children: formatMonthBR(fromMonth)
            }),
            " ",
            "de “",
            series?.description ?? tx.description,
            "” (",
            formatBRL(tx.amountCents),
            "). A série tem ",
            occurrences.length,
            " ocorrência(s) materializada(s),",
            " ",
            pendingCount,
            " pendente(s) e ",
            settledCount,
            " liquidada(s)."
          ]
        }),
        invoicePaidNoteBlock,
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "mt-5 flex flex-col gap-2",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsxs("button", {
              type: "button",
              disabled: busy,
              onClick: () => onDelete("single"),
              className: "rounded-xl bg-[var(--accent)] px-4 py-2.5 text-left font-semibold text-[var(--on-accent)]",
              children: [
                "Apagar só esta ocorrência",
                /* @__PURE__ */ jsx_runtime2.jsx("span", {
                  className: "block text-xs font-medium opacity-85",
                  children: "A recorrência continua e esta ocorrência não é recriada."
                })
              ]
            }),
            /* @__PURE__ */ jsx_runtime2.jsxs("button", {
              type: "button",
              disabled: busy,
              onClick: () => onDelete("future"),
              className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 text-left font-semibold",
              children: [
                "Apagar esta e as futuras (",
                futurePending,
                " pendente(s))",
                /* @__PURE__ */ jsx_runtime2.jsx("span", {
                  className: "block text-xs font-medium text-[var(--dim)]",
                  children: "Encerra a série daqui em diante; passado e liquidadas ficam."
                })
              ]
            }),
            /* @__PURE__ */ jsx_runtime2.jsxs("button", {
              type: "button",
              disabled: busy,
              onClick: () => setConfirmingSeries(true),
              className: "rounded-xl bg-[var(--expense)] px-4 py-2.5 text-left font-semibold text-white",
              children: [
                "Apagar a série inteira",
                /* @__PURE__ */ jsx_runtime2.jsx("span", {
                  className: "block text-xs font-medium opacity-85",
                  children: "Remove a série e as pendentes, com confirmação reforçada."
                })
              ]
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("button", {
              type: "button",
              onClick: onClose,
              className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
              children: "Cancelar"
            })
          ]
        })
      ]
    });
  }
  if (!tx.groupId) {
    return /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
      title: "Excluir lançamento?",
      onClose,
      children: [
        /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "text-sm text-[var(--dim)]",
          children: [
            "“",
            tx.description,
            "” de ",
            formatBRL(tx.amountCents),
            " (",
            formatDateBR(tx.competenceDate),
            ") será apagado e os saldos recalculados. Essa ação não tem desfazer."
          ]
        }),
        invoicePaidNoteBlock,
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "mt-5 flex flex-col gap-2",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("button", {
              type: "button",
              disabled: busy,
              onClick: () => onDelete("single"),
              className: "rounded-xl bg-[var(--expense)] px-4 py-2.5 font-semibold text-white",
              children: "Excluir este lançamento"
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("button", {
              type: "button",
              onClick: onClose,
              className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
              children: "Cancelar"
            })
          ]
        })
      ]
    });
  }
  const summary = groupSummary(tx.groupId, state.transactions);
  const groupName = tx.groupLabel ?? tx.description;
  const installmentLabel = tx.installmentNumber && tx.installmentTotal ? `parcela ${tx.installmentNumber}/${tx.installmentTotal}` : "este lançamento";
  if (confirmingGroup) {
    return /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
      title: "Apagar o grupo inteiro?",
      onClose,
      children: [
        /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "text-sm text-[var(--dim)]",
          children: [
            "Isso apaga ",
            /* @__PURE__ */ jsx_runtime2.jsxs("strong", {
              className: "text-[var(--text)]",
              children: [
                "todos os ",
                summary.count,
                " lançamentos"
              ]
            }),
            " ",
            "de “",
            groupName,
            "” (",
            formatDateBR(summary.firstDate),
            " a",
            " ",
            formatDateBR(summary.lastDate),
            "), totalizando",
            " ",
            formatBRL(summary.totalCents),
            " — incluindo ",
            summary.paidCount,
            " ",
            summary.paidCount === 1 ? "já liquidado" : "já liquidados",
            " e",
            " ",
            summary.pendingCount,
            " pendente",
            summary.pendingCount === 1 ? "" : "s",
            ". Saldo, fatura, limite e orçamento serão recalculados. Não tem desfazer."
          ]
        }),
        invoicePaidNoteBlock,
        /* @__PURE__ */ jsx_runtime2.jsxs("label", {
          className: "mt-4 flex items-start gap-2.5 text-sm",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("input", {
              type: "checkbox",
              "aria-label": "Entendo que o grupo inteiro será apagado",
              checked: understood,
              onChange: (e) => setUnderstood(e.target.checked),
              className: "mt-0.5 h-5 w-5 shrink-0"
            }),
            "Entendo que o grupo inteiro será apagado, inclusive o que já foi pago."
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "mt-5 flex flex-col gap-2",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsxs("button", {
              type: "button",
              disabled: busy || !understood,
              onClick: () => onDelete("group"),
              className: "rounded-xl bg-[var(--expense)] px-4 py-2.5 font-semibold text-white disabled:opacity-50",
              children: [
                "Apagar todos os ",
                summary.count,
                " lançamentos"
              ]
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("button", {
              type: "button",
              onClick: () => setConfirmingGroup(false),
              className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
              children: "Voltar"
            })
          ]
        })
      ]
    });
  }
  return /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
    title: "Excluir lançamento do grupo",
    onClose,
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("p", {
        className: "text-sm text-[var(--dim)]",
        children: [
          "Você clicou na ",
          /* @__PURE__ */ jsx_runtime2.jsx("strong", {
            className: "text-[var(--text)]",
            children: installmentLabel
          }),
          " ",
          "de “",
          groupName,
          "” (",
          formatBRL(tx.amountCents),
          ",",
          " ",
          formatDateBR(tx.competenceDate),
          "). O grupo tem ",
          summary.count,
          " lançamentos, de",
          " ",
          formatDateBR(summary.firstDate),
          " a ",
          formatDateBR(summary.lastDate),
          ", total de",
          " ",
          formatBRL(summary.totalCents),
          " — ",
          summary.paidCount,
          " liquidado",
          summary.paidCount === 1 ? "" : "s",
          " e ",
          summary.pendingCount,
          " pendente",
          summary.pendingCount === 1 ? "" : "s",
          "."
        ]
      }),
      invoicePaidNoteBlock,
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "mt-5 flex flex-col gap-2",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            disabled: busy,
            onClick: () => onDelete("single"),
            className: "rounded-xl bg-[var(--accent)] px-4 py-2.5 text-left font-semibold text-[var(--on-accent)]",
            children: [
              "Apagar só este lançamento",
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: "block text-xs font-medium opacity-85",
                children: "Os demais ficam e mantêm a numeração original."
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            disabled: busy,
            onClick: () => setConfirmingGroup(true),
            className: "rounded-xl bg-[var(--expense)] px-4 py-2.5 text-left font-semibold text-white",
            children: [
              "Apagar todos do grupo",
              /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                className: "block text-xs font-medium opacity-85",
                children: [
                  "Remove os ",
                  summary.count,
                  " lançamentos, com confirmação reforçada."
                ]
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("button", {
            type: "button",
            onClick: onClose,
            className: "flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
            children: "Cancelar"
          })
        ]
      })
    ]
  });
}
var INVOICE_STATUS_LABEL = {
  aberta: "aberta",
  fechada: "fechada",
  vencida: "vencida",
  parcial: "parcial",
  paga: "paga"
};
function InvoiceStatusBadge({
  status,
  overdue
}) {
  const colors = {
    aberta: { bg: "#38bdf826", fg: "#38bdf8" },
    fechada: { bg: "#fbbf2426", fg: "var(--warn)" },
    vencida: { bg: "#fb718526", fg: "var(--expense)" },
    parcial: { bg: "#fbbf2426", fg: "var(--warn)" },
    paga: { bg: "#34d39926", fg: "var(--income)" }
  };
  const color = colors[status];
  return /* @__PURE__ */ jsx_runtime2.jsxs("span", {
    className: "rounded-full px-2 py-0.5 text-[11px] font-semibold",
    style: { background: color.bg, color: color.fg },
    children: [
      INVOICE_STATUS_LABEL[status],
      status === "parcial" && overdue ? " · vencida" : ""
    ]
  });
}
function InvoicesScreen({
  state,
  cardId,
  month,
  onMonthChange,
  onSelectCard,
  onBack,
  onPay,
  onUndoPayment,
  onEdit,
  onDelete,
  onAnticipate,
  onOpenAttachment,
  onNewPurchase
}) {
  const card = state.cards.find((c) => c.id === cardId);
  if (!card) {
    return /* @__PURE__ */ jsx_runtime2.jsxs("section", {
      className: "mt-6",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
          text: "Cartão não encontrado."
        }),
        /* @__PURE__ */ jsx_runtime2.jsx("button", {
          type: "button",
          onClick: onBack,
          className: "mt-3 rounded-xl bg-[var(--surface-2)] px-4 py-2 font-semibold",
          children: "Voltar para cartões"
        })
      ]
    });
  }
  const today = todayLocalISO();
  const invoice = invoiceSummary(card, month, state.transactions, state.invoicePayments, today);
  const used = cardUsedLimit(card, state.transactions, state.invoicePayments);
  const obligations = invoiceObligations([card], state.transactions, state.invoicePayments, today);
  const nextObligation = obligations.find((entry) => entry.month !== month);
  const byPerson = new Map;
  for (const tx of invoice.items) {
    const key = tx.personId ?? null;
    const list = byPerson.get(key) ?? [];
    list.push(tx);
    byPerson.set(key, list);
  }
  const personGroups = [...byPerson.entries()].map(([personId, items]) => ({
    personId,
    items: items.slice().sort((a, b) => a.competenceDate.localeCompare(b.competenceDate)),
    subtotalCents: items.reduce((sum, tx) => sum + tx.amountCents, 0)
  })).sort((a, b) => b.subtotalCents - a.subtotalCents);
  const payments = state.invoicePayments.filter((payment) => payment.cardId === card.id && payment.competenceMonth === month).slice().sort((a, b) => b.paymentDate.localeCompare(a.paymentDate));
  return /* @__PURE__ */ jsx_runtime2.jsxs("section", {
    className: "mt-6 space-y-5",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "flex items-center justify-between gap-3",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            onClick: onBack,
            className: "flex items-center gap-1 rounded-xl bg-[var(--surface-2)] px-3 py-1.5 text-sm font-semibold text-[var(--accent)]",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(ChevronLeft, {
                size: 16
              }),
              " Cartões"
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            "aria-label": `Nova compra no ${card.name}`,
            disabled: card.archived,
            onClick: () => onNewPurchase(card.id),
            className: "flex items-center gap-1 rounded-xl bg-[var(--surface-2)] px-3 py-1.5 text-sm font-semibold text-[var(--accent)] disabled:opacity-40",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Plus, {
                size: 15
              }),
              " Nova compra"
            ]
          })
        ]
      }),
      state.cards.length > 1 && /* @__PURE__ */ jsx_runtime2.jsx("div", {
        className: "flex flex-wrap gap-2",
        role: "group",
        "aria-label": "Escolher cartão das faturas",
        children: state.cards.map((option) => /* @__PURE__ */ jsx_runtime2.jsxs("button", {
          type: "button",
          "aria-pressed": option.id === card.id,
          onClick: () => onSelectCard(option.id),
          className: "flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-semibold",
          style: {
            background: option.id === card.id ? "var(--accent)" : "var(--surface-2)",
            color: option.id === card.id ? "var(--on-accent)" : "var(--dim)"
          },
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("span", {
              className: "h-2.5 w-2.5 rounded-full",
              style: { background: option.color }
            }),
            option.name,
            option.archived ? " (arquivado)" : ""
          ]
        }, option.id))
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "rounded-3xl bg-[var(--surface)] p-5",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "flex flex-wrap items-center justify-between gap-2",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("h2", {
                className: "flex items-center gap-2 text-lg font-bold",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("span", {
                    className: "h-3 w-3 rounded-full",
                    style: { background: card.color }
                  }),
                  "Faturas · ",
                  card.name,
                  card.archived && /* @__PURE__ */ jsx_runtime2.jsx(ArchivedBadge, {})
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsx(InvoiceStatusBadge, {
                status: invoice.status,
                overdue: invoice.overdue
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("div", {
            className: "mt-4",
            children: /* @__PURE__ */ jsx_runtime2.jsx(MonthNav, {
              month,
              onChange: onMonthChange
            })
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "mt-3 text-sm leading-relaxed text-[var(--dim)]",
            children: [
              "Ciclo de ",
              formatDateBR(invoice.startDate),
              " a",
              " ",
              formatDateBR(invoice.closingDate),
              " (fechamento) · vence",
              " ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: formatDateBR(invoice.dueDate)
              }),
              "."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-4 grid grid-cols-3 gap-2 text-center",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "rounded-2xl bg-[var(--surface-2)] p-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "text-xs text-[var(--dim)]",
                    children: "Total da fatura"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "money mt-1 font-bold",
                    children: formatBRL(invoice.totalCents)
                  })
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "rounded-2xl bg-[var(--surface-2)] p-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "text-xs text-[var(--dim)]",
                    children: "Já pago"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "money mt-1 font-bold text-[var(--income)]",
                    children: formatBRL(invoice.paidCents)
                  })
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "rounded-2xl bg-[var(--surface-2)] p-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "text-xs text-[var(--dim)]",
                    children: invoice.creditCents > 0 ? "Crédito" : "Restante"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "money mt-1 font-bold",
                    style: {
                      color: invoice.creditCents > 0 ? "var(--income)" : invoice.remainingCents > 0 ? "var(--expense)" : "var(--income)"
                    },
                    children: formatBRL(invoice.creditCents > 0 ? invoice.creditCents : invoice.remainingCents)
                  })
                ]
              })
            ]
          }),
          invoice.creditCents > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "mt-3 rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--warn)]",
            children: [
              "O pagamento passou do total atual desta fatura em",
              " ",
              formatBRL(invoice.creditCents),
              " (por exemplo, uma compra foi excluída depois de pagar). Esse valor fica como crédito visível aqui — desfaça um pagamento abaixo se quiser corrigir."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx(LimitBar, {
            used,
            limit: card.limitCents,
            color: card.color
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-2 flex flex-wrap justify-between gap-2 text-sm",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                className: "text-[var(--dim)]",
                children: [
                  "Limite usado",
                  " ",
                  /* @__PURE__ */ jsx_runtime2.jsx("span", {
                    className: "money font-semibold text-[var(--text)]",
                    children: formatBRL(used)
                  }),
                  " ",
                  "de ",
                  formatBRL(card.limitCents)
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                className: "money font-bold",
                style: {
                  color: card.limitCents - used < 0 ? "var(--expense)" : undefined
                },
                children: [
                  formatBRL(card.limitCents - used),
                  " disponível"
                ]
              })
            ]
          }),
          invoice.remainingCents > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            "aria-label": `Pagar fatura de ${formatMonthBR(month)} do ${card.name}`,
            onClick: () => onPay(card.id, month),
            className: "mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)]",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Receipt, {
                size: 17
              }),
              " Pagar fatura · ",
              formatBRL(invoice.remainingCents)
            ]
          }),
          invoice.remainingCents === 0 && invoice.totalCents > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "mt-4 flex items-center gap-2 text-sm font-semibold text-[var(--income)]",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(CircleCheck, {
                size: 17
              }),
              " Fatura quitada. As compras dela estão liquidadas."
            ]
          }),
          nextObligation && invoice.remainingCents === 0 && /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            onClick: () => onMonthChange(nextObligation.month),
            className: "mt-3 text-sm font-semibold text-[var(--accent)]",
            children: [
              "Ir para a próxima fatura em aberto: ",
              formatMonthBR(nextObligation.month),
              " ",
              "· ",
              formatBRL(nextObligation.remainingCents),
              " · vence",
              " ",
              formatDateBR(nextObligation.dueDate)
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
            className: "mb-2 px-1 font-bold",
            children: [
              "Itens da fatura de ",
              formatMonthBR(month)
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "space-y-4",
            children: [
              personGroups.map((group) => /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                    className: "mb-2 flex items-center justify-between px-1 text-sm",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "font-semibold text-[var(--dim)]",
                        children: group.personId ? nameOf(state.people, group.personId) : "Sem pessoa"
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "money font-bold",
                        children: formatBRL(group.subtotalCents)
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("div", {
                    className: "space-y-2",
                    children: group.items.map((tx) => /* @__PURE__ */ jsx_runtime2.jsx(TxRow, {
                      state,
                      tx,
                      onEdit,
                      onDelete,
                      onAnticipate,
                      onOpenAttachment: (item) => onOpenAttachment("transaction", item.id, item.description)
                    }, tx.id))
                  })
                ]
              }, group.personId ?? "sem-pessoa")),
              invoice.items.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                text: `Nenhuma compra na fatura de ${formatMonthBR(month)} do ${card.name}. Use as setas para navegar entre os meses.`
              })
            ]
          })
        ]
      }),
      (invoice.items.length > 0 || payments.length > 0) && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx("h3", {
            className: "mb-2 px-1 font-bold",
            children: "Pagamentos desta fatura"
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "space-y-2",
            children: [
              payments.map((payment) => /* @__PURE__ */ jsx_runtime2.jsxs("article", {
                className: "flex items-center justify-between gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                    className: "min-w-0",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("p", {
                        className: "money font-bold text-[var(--income)]",
                        children: formatBRL(payment.amountCents)
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                        className: "text-xs text-[var(--dim)]",
                        children: [
                          formatDateBR(payment.paymentDate),
                          " ·",
                          " ",
                          nameOf(state.accounts, payment.accountId)
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                    className: "flex shrink-0 gap-1.5",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("button", {
                        type: "button",
                        "aria-label": `${state.attachments.some((a) => a.linkType === "invoice_payment" && a.linkId === payment.id) ? "Ver" : "Anexar"} comprovante do pagamento de ${formatBRL(payment.amountCents)} de ${formatDateBR(payment.paymentDate)}`,
                        onClick: () => onOpenAttachment("invoice_payment", payment.id, `Pagamento da fatura de ${formatMonthBR(month)}`),
                        className: "rounded-xl bg-[var(--surface-2)] p-2.5",
                        style: {
                          color: state.attachments.some((a) => a.linkType === "invoice_payment" && a.linkId === payment.id) ? "var(--accent)" : "var(--dim)"
                        },
                        children: /* @__PURE__ */ jsx_runtime2.jsx(Paperclip, {
                          size: 16
                        })
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                        type: "button",
                        "aria-label": `Desfazer pagamento de ${formatBRL(payment.amountCents)} de ${formatDateBR(payment.paymentDate)}`,
                        onClick: () => onUndoPayment(payment),
                        className: "flex items-center gap-1.5 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-semibold text-[var(--dim)]",
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsx(Undo2, {
                            size: 15
                          }),
                          " Desfazer"
                        ]
                      })
                    ]
                  })
                ]
              }, payment.id)),
              payments.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                text: "Nenhum pagamento registrado nesta fatura ainda."
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("p", {
            className: "mt-2 px-1 text-xs leading-relaxed text-[var(--dim)]",
            children: "Pagar baixa o saldo da conta uma vez e não cria despesa nova — ela já contou na compra."
          })
        ]
      })
    ]
  });
}
function AnticipateInstallmentsForm({
  state,
  tx,
  busy,
  onClose,
  onSubmit
}) {
  const card = state.cards.find((c) => c.id === tx.cardId);
  const group = state.transactions.filter((item) => item.groupId === tx.groupId);
  const { targetMonth, items } = card ? anticipatableInstallments(card, group, state.transactions, state.invoicePayments, todayLocalISO()) : { targetMonth: monthKey(todayLocalISO()), items: [] };
  const [count, setCount] = import_react.useState(items.length);
  const [discountText, setDiscountText] = import_react.useState("");
  const selected = items.slice(0, Math.max(1, Math.min(count, items.length)));
  const originalTotal = selected.reduce((sum, item) => sum + item.amountCents, 0);
  const discountCents = Math.max(0, parseBRLToCents(discountText) ?? 0);
  const discountTooBig = discountCents > originalTotal;
  const finalAmounts = distributeAnticipationDiscount(selected.map((item) => item.amountCents), Math.min(discountCents, originalTotal));
  const finalTotal = originalTotal - Math.min(discountCents, originalTotal);
  const label = tx.groupLabel ?? tx.description;
  const currentMonth = monthKey(todayLocalISO());
  return /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
    title: "Antecipar parcelas",
    onClose,
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("p", {
        className: "text-sm leading-relaxed text-[var(--dim)]",
        children: [
          "“",
          label,
          "” no ",
          card?.name ?? "cartão",
          ": as parcelas futuras saem dos meses seguintes e entram na fatura aberta de",
          " ",
          /* @__PURE__ */ jsx_runtime2.jsx("strong", {
            className: "text-[var(--text)]",
            children: formatMonthBR(targetMonth)
          }),
          targetMonth !== currentMonth ? " (a fatura do mês atual já fechou ou já foi paga, então vão para a próxima aberta)" : "",
          ". O gasto muda de mês, não dobra — e dá para desfazer depois."
        ]
      }),
      items.length === 0 ? /* @__PURE__ */ jsx_runtime2.jsx("p", {
        className: "mt-4 rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--warn)]",
        children: "Não há parcelas futuras pendentes para antecipar nesta compra."
      }) : /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "mt-4 text-sm font-semibold",
            children: [
              "Quantas parcelas antecipar? (",
              items.length,
              " restante",
              items.length === 1 ? "" : "s",
              ")"
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("div", {
            className: "mt-2 flex flex-wrap gap-2",
            role: "group",
            "aria-label": "Quantidade de parcelas a antecipar",
            children: items.map((_, index) => {
              const value = index + 1;
              return /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                "aria-label": value === items.length ? `Antecipar todas as ${value} parcelas restantes` : `Antecipar ${value} parcela${value === 1 ? "" : "s"}`,
                "aria-pressed": count === value,
                onClick: () => setCount(value),
                className: "rounded-full px-3.5 py-1.5 text-sm font-semibold",
                style: {
                  background: count === value ? "var(--accent)" : "var(--surface-2)",
                  color: count === value ? "var(--on-accent)" : "var(--dim)"
                },
                children: value === items.length ? `Todas (${value})` : value
              }, value);
            })
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("ul", {
            className: "mt-4 space-y-2",
            children: selected.map((item, index) => /* @__PURE__ */ jsx_runtime2.jsxs("li", {
              className: "flex items-center justify-between gap-2 rounded-2xl bg-[var(--surface-2)] px-4 py-2.5 text-sm",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                  children: [
                    "Parcela ",
                    item.installmentNumber,
                    "/",
                    item.installmentTotal,
                    " · sai de ",
                    card ? formatMonthBR(invoiceMonthOf(card, item)) : ""
                  ]
                }),
                /* @__PURE__ */ jsx_runtime2.jsx("span", {
                  className: "money font-bold",
                  children: discountCents > 0 && finalAmounts[index] !== item.amountCents ? /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "mr-1.5 font-medium text-[var(--dim)] line-through",
                        children: formatBRL(item.amountCents)
                      }),
                      formatBRL(finalAmounts[index] ?? item.amountCents)
                    ]
                  }) : formatBRL(item.amountCents)
                })
              ]
            }, item.id))
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("label", {
            className: "mt-4 block",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: "mb-1 block text-sm font-semibold",
                children: "Desconto da antecipação (opcional)"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": "Desconto da antecipação em reais",
                className: inputCls,
                inputMode: "decimal",
                placeholder: "0,00",
                value: discountText,
                onChange: (e) => setDiscountText(e.target.value)
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: "mt-1 block text-xs text-[var(--dim)]",
                children: "Se o banco deu desconto para antecipar, digite o valor do desconto; ele é distribuído entre as parcelas."
              })
            ]
          }),
          discountTooBig && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "mt-2 text-sm font-semibold text-[var(--expense)]",
            children: [
              "O desconto não pode passar do total das parcelas (",
              formatBRL(originalTotal),
              ")."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-4 space-y-1 rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                className: "flex justify-between",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("span", {
                    className: "text-[var(--dim)]",
                    children: "Total original"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("span", {
                    className: "money font-semibold",
                    children: formatBRL(originalTotal)
                  })
                ]
              }),
              discountCents > 0 && !discountTooBig && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                className: "flex justify-between",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("span", {
                    className: "text-[var(--dim)]",
                    children: "Desconto"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                    className: "money font-semibold text-[var(--income)]",
                    children: [
                      "−",
                      formatBRL(discountCents)
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                className: "flex justify-between",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                    className: "font-semibold",
                    children: [
                      "Entra na fatura de ",
                      formatMonthBR(targetMonth)
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("span", {
                    className: "money font-bold",
                    children: formatBRL(finalTotal)
                  })
                ]
              })
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "mt-5 flex flex-col gap-2",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            disabled: busy || items.length === 0 || discountTooBig,
            onClick: () => onSubmit(selected.length, discountCents),
            className: "rounded-xl bg-[var(--accent)] px-4 py-2.5 font-semibold text-[var(--on-accent)] disabled:opacity-50",
            children: [
              "Antecipar ",
              selected.length,
              " parcela",
              selected.length === 1 ? "" : "s",
              " ·",
              " ",
              formatBRL(finalTotal)
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("button", {
            type: "button",
            onClick: onClose,
            className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
            children: "Cancelar"
          })
        ]
      })
    ]
  });
}
function PayInvoiceForm({
  state,
  cardId,
  month,
  busy,
  onClose,
  onSubmit
}) {
  const card = state.cards.find((c) => c.id === cardId);
  const invoice = card ? invoiceSummary(card, month, state.transactions, state.invoicePayments, todayLocalISO()) : null;
  const remaining = invoice?.remainingCents ?? 0;
  const activeAccounts = state.accounts.filter((a) => !a.archived);
  const [amount, setAmount] = import_react.useState(centsToInput(remaining));
  const [accountId, setAccountId] = import_react.useState(card?.defaultAccountId && activeAccounts.some((a) => a.id === card.defaultAccountId) ? card.defaultAccountId : activeAccounts[0]?.id ?? "");
  const [paymentDate, setPaymentDate] = import_react.useState(todayLocalISO());
  const [errors, setErrors] = import_react.useState({});
  const [receipt, setReceipt] = import_react.useState(null);
  const [receiptError, setReceiptError] = import_react.useState("");
  if (!card || !invoice) {
    return /* @__PURE__ */ jsx_runtime2.jsx(Modal, {
      title: "Pagar fatura",
      onClose,
      children: /* @__PURE__ */ jsx_runtime2.jsx("p", {
        className: "text-sm text-[var(--dim)]",
        children: "Cartão não encontrado."
      })
    });
  }
  const amountCents = parseBRLToCents(amount);
  const selectedAccount = state.accounts.find((a) => a.id === accountId);
  const remainingAfter = amountCents !== null ? remaining - amountCents : null;
  const submit = (event) => {
    event.preventDefault();
    const found = validateInvoicePaymentInput({
      amountCents,
      paymentDate,
      accountId: accountId || null,
      remainingCents: remaining
    });
    setErrors(found);
    if (hasErrors(found) || amountCents === null || !accountId)
      return;
    onSubmit({ amountCents, paymentDate, accountId }, receipt);
  };
  return /* @__PURE__ */ jsx_runtime2.jsx(Modal, {
    title: `Pagar fatura de ${formatMonthBR(month)}`,
    onClose,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("form", {
      onSubmit: submit,
      className: "space-y-4",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm text-[var(--dim)]",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("strong", {
              className: "text-[var(--text)]",
              children: card.name
            }),
            " · total",
            " ",
            formatBRL(invoice.totalCents),
            invoice.paidCents > 0 ? ` · já pago ${formatBRL(invoice.paidCents)}` : "",
            " ",
            "· restante",
            " ",
            /* @__PURE__ */ jsx_runtime2.jsx("strong", {
              className: "money text-[var(--text)]",
              children: formatBRL(remaining)
            }),
            " ",
            "· vence ",
            formatDateBR(invoice.dueDate),
            "."
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Valor do pagamento (R$)",
          error: errors.amount,
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            "aria-label": "Valor do pagamento da fatura em reais",
            className: inputCls,
            inputMode: "decimal",
            value: amount,
            onChange: (e) => setAmount(e.target.value),
            placeholder: "0,00"
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "-mt-2 text-xs text-[var(--dim)]",
          children: "Preenchido com o restante. Edite para pagar parcial — dá para fazer mais pagamentos depois, até quitar. Nunca acima do restante."
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Conta que paga",
          error: errors.accountId,
          children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
            "aria-label": "Conta que paga a fatura",
            className: inputCls,
            value: accountId,
            onChange: (e) => setAccountId(e.target.value),
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("option", {
                value: "",
                children: "Escolha a conta"
              }),
              activeAccounts.map((account) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
                value: account.id,
                children: [
                  account.name,
                  account.id === card.defaultAccountId ? " (padrão do cartão)" : ""
                ]
              }, account.id))
            ]
          })
        }),
        selectedAccount && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "-mt-2 text-xs text-[var(--dim)]",
          children: [
            "Na conta ",
            selectedAccount.name,
            " (total):",
            " ",
            formatBRL(accountRealBalance(selectedAccount, state.transactions, state.invoicePayments)),
            amountCents !== null && amountCents > 0 ? ` · depois do pagamento: ${formatBRL(accountRealBalance(selectedAccount, state.transactions, state.invoicePayments) - amountCents)}` : ""
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Data do pagamento",
          error: errors.paymentDate,
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            "aria-label": "Data do pagamento da fatura",
            type: "date",
            className: inputCls,
            value: paymentDate,
            onChange: (e) => setPaymentDate(e.target.value)
          })
        }),
        remainingAfter !== null && amountCents !== null && amountCents > 0 && /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "text-sm text-[var(--dim)]",
          children: remainingAfter === 0 ? "Quita a fatura: as compras dela ficam liquidadas e o limite é liberado por inteiro." : remainingAfter > 0 ? `Pagamento parcial: restam ${formatBRL(remainingAfter)} nesta fatura e o limite libera ${formatBRL(amountCents)} agora.` : "O valor passa do restante da fatura."
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Comprovante do pagamento (opcional)",
          error: receiptError,
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            "aria-label": "Comprovante opcional do pagamento da fatura",
            type: "file",
            accept: "image/jpeg,image/png,image/webp,image/gif,application/pdf",
            className: inputCls,
            onChange: (e) => {
              const file = e.target.files?.[0] ?? null;
              if (file && file.size > MAX_ATTACHMENT_BYTES) {
                setReceipt(null);
                setReceiptError("Arquivo acima de 5 MB. Reduza a foto ou o PDF — ou pague sem comprovante e anexe depois.");
                return;
              }
              setReceiptError("");
              setReceipt(file);
            }
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "-mt-2 text-xs text-[var(--dim)]",
          children: "Imagem ou PDF de até 5 MB. Pagar sem comprovante é o caminho normal; dá para anexar depois, na lista de pagamentos da fatura."
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "text-sm leading-relaxed text-[var(--dim)]",
          children: [
            "O pagamento baixa o saldo da conta na data escolhida e",
            " ",
            /* @__PURE__ */ jsx_runtime2.jsx("strong", {
              className: "text-[var(--text)]",
              children: "não cria despesa nova"
            }),
            " ",
            "— a despesa já contou na competência da compra."
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(FormButtons, {
          busy,
          submitLabel: remainingAfter === 0 ? "Pagar fatura inteira" : "Registrar pagamento",
          onClose
        })
      ]
    })
  });
}
function formatBytes(bytes) {
  if (bytes < 1024)
    return `${bytes} B`;
  if (bytes < 1024 * 1024)
    return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`;
}
function formatDateTimeBR(iso) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime()))
    return iso;
  const pad = (value) => value.toString().padStart(2, "0");
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()} às ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
function downloadTextFile(fileName, text) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
function BudgetScreen({
  state,
  month,
  onMonthChange,
  personFilter,
  onPersonFilterChange,
  busy,
  onDefine,
  onDelete,
  onCopy
}) {
  const [expanded, setExpanded] = import_react.useState(null);
  const [confirmCopy, setConfirmCopy] = import_react.useState(false);
  const [confirmDelete, setConfirmDelete] = import_react.useState(null);
  const personArg = personFilterArg(personFilter);
  const summaries = budgetSummary(month, state.budgets, state.transactions, state.cards, personArg);
  const totals = budgetTotals(summaries);
  const previousMonth = shiftMonthKey(month, -1);
  const copyPlan = planBudgetCopy(state.budgets, previousMonth, month);
  const summarizedIds = new Set(summaries.map((entry) => entry.categoryId));
  const idleCategories = state.categories.filter((category) => !category.archived && !summarizedIds.has(category.id));
  const personLabel = personFilter === "" ? "casa inteira" : personFilter === "sem" ? "sem pessoa" : nameOf(state.people, personFilter);
  return /* @__PURE__ */ jsx_runtime2.jsxs("section", {
    className: "mt-6 space-y-5",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "rounded-3xl bg-[var(--surface)] p-4",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("h2", {
            className: "flex items-center gap-2 text-lg font-bold",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(PiggyBank, {
                size: 20,
                className: "text-[var(--accent)]"
              }),
              " Orçamento"
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: [
              "Meta mensal por categoria; mês sem meta própria",
              " ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: "herda a anterior"
              }),
              ". Regras completas em Mais → Configurar."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("div", {
            className: "mt-4",
            children: /* @__PURE__ */ jsx_runtime2.jsx(MonthNav, {
              month,
              onChange: onMonthChange
            })
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("label", {
            className: "mt-3 block",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: "mb-1 block text-sm font-semibold",
                children: "Pessoa"
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                "aria-label": "Filtrar orçamento por pessoa",
                className: inputCls,
                value: personFilter,
                onChange: (e) => onPersonFilterChange(e.target.value),
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "",
                    children: "Todas as pessoas (casa inteira)"
                  }),
                  state.people.map((person) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
                    value: person.id,
                    children: [
                      person.name,
                      person.archived ? " (arquivada)" : ""
                    ]
                  }, person.id)),
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "sem",
                    children: "Sem pessoa"
                  })
                ]
              })
            ]
          }),
          personFilter !== "" && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "mt-2 rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm leading-relaxed text-[var(--warn)]",
            children: [
              "Recorte ativo: o gasto mostrado é só de ",
              personLabel,
              "; a meta continua sendo a da casa inteira, e cada categoria mostra também o gasto total da casa."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            disabled: busy || copyPlan.source.length === 0,
            onClick: () => setConfirmCopy(true),
            className: "mt-4 w-full rounded-xl bg-[var(--surface-2)] px-4 py-2.5 text-sm font-bold text-[var(--accent)] disabled:opacity-40",
            children: [
              "Copiar metas vigentes de ",
              formatMonthBR(previousMonth),
              " como próprias",
              copyPlan.source.length === 0 ? " (nenhuma meta vigente)" : ` (${copyPlan.source.length})`
            ]
          })
        ]
      }),
      summaries.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "rounded-3xl bg-[var(--surface)] p-5",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
            className: "font-bold",
            children: [
              "Resumo de ",
              formatMonthBR(month)
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-3 grid grid-cols-2 gap-3 text-sm",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "rounded-2xl bg-[var(--surface-2)] p-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "text-xs text-[var(--dim)]",
                    children: "Planejado (metas)"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "money mt-1 text-lg font-bold",
                    children: formatBRL(totals.plannedCents)
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                    className: "text-xs text-[var(--dim)]",
                    children: [
                      totals.categoriesWithBudget,
                      " categoria(s) com meta",
                      totals.categoriesInherited > 0 ? ` · ${totals.categoriesInherited} herdada(s)` : ""
                    ]
                  })
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "rounded-2xl bg-[var(--surface-2)] p-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                    className: "text-xs text-[var(--dim)]",
                    children: [
                      "Gasto (",
                      personLabel,
                      ")"
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "money mt-1 text-lg font-bold text-[var(--expense)]",
                    children: formatBRL(totals.spentCents)
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                    className: "text-xs text-[var(--dim)]",
                    children: [
                      "pago ",
                      formatBRL(totals.paidCents),
                      " · a pagar",
                      " ",
                      formatBRL(totals.openCents)
                    ]
                  })
                ]
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("p", {
            className: "money mt-3 font-bold",
            style: {
              color: totals.remainingCents < 0 ? "var(--expense)" : "var(--income)"
            },
            children: totals.categoriesWithBudget === 0 ? "Defina uma meta abaixo para acompanhar o mês." : totals.remainingCents < 0 ? `Estourou ${formatBRL(-totals.remainingCents)} além das metas` : `Restam ${formatBRL(totals.remainingCents)} dentro das metas`
          }),
          totals.unbudgetedSpentCents > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "mt-1 text-sm text-[var(--warn)]",
            children: [
              formatBRL(totals.unbudgetedSpentCents),
              " gastos em categorias sem orçamento neste mês."
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "space-y-3",
        children: [
          summaries.map((entry) => {
            const category = state.categories.find((c) => c.id === entry.categoryId);
            const Icon = category ? CATEGORY_ICONS[category.icon] ?? Tag : Tag;
            const planned = entry.plannedCents;
            const paidPct = planned && planned > 0 ? Math.min(100, entry.paidCents / planned * 100) : 0;
            const openPct = planned && planned > 0 ? Math.min(100 - paidPct, entry.openCents / planned * 100) : 0;
            const isExpanded = expanded === (entry.categoryId ?? "sem");
            return /* @__PURE__ */ jsx_runtime2.jsxs("article", {
              className: "rounded-3xl bg-[var(--surface)] p-4",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                  className: "flex items-start justify-between gap-3",
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
                      className: "flex min-w-0 items-center gap-2 font-bold",
                      children: [
                        /* @__PURE__ */ jsx_runtime2.jsx("span", {
                          className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                          style: {
                            background: `${category?.color ?? "#a99bc4"}33`,
                            color: category?.color ?? "var(--dim)"
                          },
                          children: /* @__PURE__ */ jsx_runtime2.jsx(Icon, {
                            size: 17
                          })
                        }),
                        /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                          className: "min-w-0",
                          children: [
                            category?.name ?? "Sem categoria",
                            category?.archived ? " (arquivada)" : "",
                            planned === null && /* @__PURE__ */ jsx_runtime2.jsx("span", {
                              className: "ml-2 rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-bold text-[var(--warn)]",
                              children: "sem orçamento"
                            }),
                            entry.inherited && entry.inheritedFromMonth && /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                              className: "ml-2 rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-bold text-[var(--accent)]",
                              children: [
                                "herdada de ",
                                formatMonthBR(entry.inheritedFromMonth)
                              ]
                            }),
                            entry.overCents > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                              className: "ml-2 rounded-full px-2 py-0.5 text-[11px] font-bold",
                              style: { background: "#fb718526", color: "var(--expense)" },
                              children: [
                                "estourou ",
                                formatBRL(entry.overCents)
                              ]
                            })
                          ]
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                      className: "money shrink-0 font-bold",
                      children: [
                        formatBRL(entry.spentCents),
                        planned !== null && /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                          className: "text-sm font-medium text-[var(--dim)]",
                          children: [
                            " ",
                            "/ ",
                            formatBRL(planned)
                          ]
                        })
                      ]
                    })
                  ]
                }),
                planned !== null ? /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                      className: "mt-3 flex h-2.5 overflow-hidden rounded-full bg-[var(--surface-2)]",
                      role: "img",
                      "aria-label": `Orçamento de ${category?.name ?? "categoria"}: ${Math.round(entry.percentUsed ?? 0)}% usado`,
                      children: [
                        /* @__PURE__ */ jsx_runtime2.jsx("div", {
                          className: "h-full",
                          style: {
                            width: `${paidPct}%`,
                            background: entry.overCents > 0 ? "var(--expense)" : "var(--income)"
                          }
                        }),
                        /* @__PURE__ */ jsx_runtime2.jsx("div", {
                          className: "h-full opacity-50",
                          style: {
                            width: `${openPct}%`,
                            background: entry.overCents > 0 ? "var(--expense)" : "var(--warn)"
                          }
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                      className: "mt-2 text-sm text-[var(--dim)]",
                      children: [
                        entry.percentUsed !== null && Number.isFinite(entry.percentUsed) ? `${Math.round(entry.percentUsed)}% da meta · ` : "",
                        "já pago",
                        " ",
                        /* @__PURE__ */ jsx_runtime2.jsx("span", {
                          className: "money font-semibold text-[var(--text)]",
                          children: formatBRL(entry.paidCents)
                        }),
                        " ",
                        "· a pagar",
                        " ",
                        /* @__PURE__ */ jsx_runtime2.jsx("span", {
                          className: "money font-semibold text-[var(--text)]",
                          children: formatBRL(entry.openCents)
                        }),
                        " ",
                        "·",
                        " ",
                        entry.remainingCents !== null && entry.remainingCents >= 0 ? /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
                          children: [
                            "restam",
                            " ",
                            /* @__PURE__ */ jsx_runtime2.jsx("span", {
                              className: "money font-semibold text-[var(--income)]",
                              children: formatBRL(entry.remainingCents)
                            })
                          ]
                        }) : /* @__PURE__ */ jsx_runtime2.jsx("span", {
                          className: "font-semibold text-[var(--expense)]",
                          children: "acima da meta"
                        })
                      ]
                    })
                  ]
                }) : /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                  className: "mt-2 text-sm text-[var(--dim)]",
                  children: [
                    "já pago",
                    " ",
                    /* @__PURE__ */ jsx_runtime2.jsx("span", {
                      className: "money font-semibold text-[var(--text)]",
                      children: formatBRL(entry.paidCents)
                    }),
                    " ",
                    "· a pagar",
                    " ",
                    /* @__PURE__ */ jsx_runtime2.jsx("span", {
                      className: "money font-semibold text-[var(--text)]",
                      children: formatBRL(entry.openCents)
                    }),
                    entry.categoryId ? " — defina uma meta para acompanhar." : " — despesa sem categoria não tem meta."
                  ]
                }),
                personFilter !== "" && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                  className: "mt-1 text-xs text-[var(--dim)]",
                  children: [
                    "Gasto da casa inteira nesta categoria:",
                    " ",
                    formatBRL(entry.householdSpentCents),
                    " (o valor acima é só de",
                    " ",
                    personLabel,
                    ")."
                  ]
                }),
                entry.subcategories.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsx("button", {
                      type: "button",
                      "aria-expanded": isExpanded,
                      onClick: () => setExpanded(isExpanded ? null : entry.categoryId ?? "sem"),
                      className: "mt-2 text-sm font-semibold text-[var(--accent)]",
                      children: isExpanded ? "Esconder subcategorias" : "Detalhe por subcategoria"
                    }),
                    isExpanded && /* @__PURE__ */ jsx_runtime2.jsx("ul", {
                      className: "mt-2 space-y-1.5",
                      children: entry.subcategories.map((sub) => /* @__PURE__ */ jsx_runtime2.jsxs("li", {
                        className: "flex items-center justify-between gap-3 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm",
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                            children: [
                              sub.subcategoryId ? nameOf(state.subcategories, sub.subcategoryId) : "Sem subcategoria",
                              /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                                className: "block text-xs text-[var(--dim)]",
                                children: [
                                  "pago ",
                                  formatBRL(sub.paidCents),
                                  " · a pagar",
                                  " ",
                                  formatBRL(sub.openCents)
                                ]
                              })
                            ]
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsx("span", {
                            className: "money font-bold",
                            children: formatBRL(sub.spentCents)
                          })
                        ]
                      }, sub.subcategoryId ?? "sem-sub"))
                    })
                  ]
                }),
                entry.categoryId && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                  className: "mt-3 flex gap-2",
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsx("button", {
                      type: "button",
                      "aria-label": `${planned === null ? "Definir" : entry.inherited ? "Definir meta própria de" : "Editar"} meta de ${category?.name ?? "categoria"}`,
                      onClick: () => onDefine(entry.categoryId),
                      className: "flex-1 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-bold text-[var(--accent)]",
                      children: planned === null ? "Definir meta" : entry.inherited ? "Definir meta própria deste mês" : "Editar meta"
                    }),
                    entry.budgetId !== null && /* @__PURE__ */ jsx_runtime2.jsx("button", {
                      type: "button",
                      "aria-label": `Excluir meta própria de ${category?.name ?? "categoria"}`,
                      onClick: () => setConfirmDelete(entry),
                      className: "rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-bold text-[var(--expense)]",
                      children: "Excluir meta"
                    })
                  ]
                })
              ]
            }, entry.categoryId ?? "sem-categoria");
          }),
          summaries.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
            text: idleCategories.length > 0 ? `Nenhuma meta nem despesa em ${formatMonthBR(month)}. Defina a primeira meta abaixo.` : `Nenhuma meta nem despesa em ${formatMonthBR(month)}. Crie uma categoria em Mais → Criar para definir metas.`
          })
        ]
      }),
      idleCategories.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx("h3", {
            className: "mb-2 px-1 font-bold",
            children: "Categorias sem meta neste mês"
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("div", {
            className: "space-y-2",
            children: idleCategories.map((category) => {
              const Icon = CATEGORY_ICONS[category.icon] ?? Tag;
              return /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "flex items-center justify-between gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                    className: "flex items-center gap-2 font-semibold",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "flex h-8 w-8 items-center justify-center rounded-xl",
                        style: { background: `${category.color}33`, color: category.color },
                        children: /* @__PURE__ */ jsx_runtime2.jsx(Icon, {
                          size: 17
                        })
                      }),
                      category.name,
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dim)]",
                        children: "sem orçamento"
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("button", {
                    type: "button",
                    "aria-label": `Definir meta de ${category.name}`,
                    onClick: () => onDefine(category.id),
                    className: "shrink-0 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-bold text-[var(--accent)]",
                    children: "Definir meta"
                  })
                ]
              }, category.id);
            })
          })
        ]
      }),
      confirmCopy && /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
        title: "Copiar metas do mês anterior?",
        onClose: () => setConfirmCopy(false),
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "text-sm leading-relaxed text-[var(--dim)]",
            children: [
              formatMonthBR(previousMonth),
              " tem ",
              copyPlan.source.length,
              " meta(s) vigente(s) (próprias ou herdadas).",
              " ",
              copyPlan.newCategoryIds.length,
              " entraria(m) nova(s) em",
              " ",
              formatMonthBR(month),
              copyPlan.existingCategoryIds.length > 0 ? ` e ${copyPlan.existingCategoryIds.length} categoria(s) já têm meta neste mês` : "",
              "."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-5 flex flex-col gap-2",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                disabled: busy,
                onClick: () => {
                  onCopy(previousMonth, false);
                  setConfirmCopy(false);
                },
                className: "rounded-xl bg-[var(--accent)] px-4 py-2.5 font-semibold text-[var(--on-accent)]",
                children: "Copiar só as que faltam"
              }),
              copyPlan.existingCategoryIds.length > 0 && /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                disabled: busy,
                onClick: () => {
                  onCopy(previousMonth, true);
                  setConfirmCopy(false);
                },
                className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
                children: "Substituir todas pelas do mês anterior"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: () => setConfirmCopy(false),
                className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
                children: "Cancelar"
              })
            ]
          })
        ]
      }),
      confirmDelete && /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
        title: "Excluir meta?",
        onClose: () => setConfirmDelete(null),
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "text-sm leading-relaxed text-[var(--dim)]",
            children: [
              "A meta própria de",
              " ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: nameOf(state.categories, confirmDelete.categoryId)
              }),
              " ",
              "em ",
              formatMonthBR(month),
              " (",
              formatBRL(confirmDelete.plannedCents ?? 0),
              ") será removida. Os lançamentos não mudam",
              (() => {
                const earlier = state.budgets.filter((b) => b.categoryId === confirmDelete.categoryId && b.month < month).sort((a, b) => b.month.localeCompare(a.month))[0];
                return earlier ? ` e a categoria volta a herdar ${formatBRL(earlier.limitCents)} de ${formatMonthBR(earlier.month)}.` : " e a categoria fica como “sem orçamento”.";
              })()
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-5 flex flex-col gap-2",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                disabled: busy,
                onClick: () => {
                  if (confirmDelete.categoryId)
                    onDelete(confirmDelete.categoryId);
                  setConfirmDelete(null);
                },
                className: "rounded-xl bg-[var(--expense)] px-4 py-2.5 font-semibold text-white",
                children: "Excluir meta"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: () => setConfirmDelete(null),
                className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
                children: "Cancelar"
              })
            ]
          })
        ]
      })
    ]
  });
}
function BudgetForm({
  state,
  categoryId,
  month,
  busy,
  onClose,
  onSubmit
}) {
  const existing = state.budgets.find((b) => b.categoryId === categoryId && b.month === month);
  const inherited = existing ? null : effectiveBudget(month, state.budgets, categoryId);
  const [selectedCategory, setSelectedCategory] = import_react.useState(categoryId);
  const [amount, setAmount] = import_react.useState(existing ? centsToInput(existing.limitCents) : inherited ? centsToInput(inherited.limitCents) : "");
  const [error, setError] = import_react.useState("");
  const spent = budgetSummary(month, state.budgets, state.transactions, state.cards).find((entry) => entry.categoryId === selectedCategory);
  const submit = (event) => {
    event.preventDefault();
    const cents = parseBRLToCents(amount);
    if (cents === null || cents < 0) {
      setError("Informe a meta do mês, como 1.200,00 (zero também vale).");
      return;
    }
    setError("");
    onSubmit(selectedCategory, cents);
  };
  return /* @__PURE__ */ jsx_runtime2.jsx(Modal, {
    title: `${existing ? "Editar" : inherited ? "Definir meta própria" : "Definir"} meta · ${formatMonthBR(month)}`,
    onClose,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("form", {
      onSubmit: submit,
      className: "space-y-4",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Categoria",
          children: /* @__PURE__ */ jsx_runtime2.jsx("select", {
            "aria-label": "Categoria da meta",
            className: inputCls,
            value: selectedCategory,
            onChange: (e) => {
              setSelectedCategory(e.target.value);
              const budget = state.budgets.find((b) => b.categoryId === e.target.value && b.month === month);
              const effective = budget ? null : effectiveBudget(month, state.budgets, e.target.value);
              setAmount(budget ? centsToInput(budget.limitCents) : effective ? centsToInput(effective.limitCents) : "");
            },
            children: state.categories.filter((c) => !c.archived || c.id === categoryId).map((category) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
              value: category.id,
              children: [
                category.name,
                category.archived ? " (arquivada)" : ""
              ]
            }, category.id))
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Meta do mês (R$)",
          error,
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            "aria-label": "Meta mensal em reais",
            className: inputCls,
            inputMode: "decimal",
            value: amount,
            onChange: (e) => setAmount(e.target.value),
            placeholder: "0,00"
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "text-sm leading-relaxed text-[var(--dim)]",
          children: [
            "Gasto por competência neste mês até agora:",
            " ",
            /* @__PURE__ */ jsx_runtime2.jsx("strong", {
              className: "money text-[var(--text)]",
              children: formatBRL(spent?.spentCents ?? 0)
            }),
            " ",
            "(pago ",
            formatBRL(spent?.paidCents ?? 0),
            " · a pagar",
            " ",
            formatBRL(spent?.openCents ?? 0),
            ").",
            inherited && selectedCategory === categoryId ? ` Hoje a meta é herdada de ${formatMonthBR(inherited.inheritedFromMonth ?? month)} (${formatBRL(inherited.limitCents)}); salvar cria a meta própria de ${formatMonthBR(month)}.` : ` A meta própria vale para ${formatMonthBR(month)} e é herdada pelos meses seguintes até você definir outra.`
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(FormButtons, {
          busy,
          submitLabel: existing ? "Salvar meta" : "Definir meta",
          onClose
        })
      ]
    })
  });
}
var HISTORY_KIND_LABEL = {
  lancamento_criado: "Lançamento criado",
  lancamento_editado: "Lançamento editado",
  lancamento_excluido: "Lançamento excluído",
  liquidacao: "Liquidação",
  liquidacao_desfeita: "Liquidação desfeita",
  fatura_paga: "Fatura paga",
  pagamento_desfeito: "Pagamento desfeito",
  orcamento_alterado: "Orçamento",
  comprovante: "Comprovante",
  recorrencia_criada: "Recorrência criada",
  recorrencia_editada: "Recorrência editada",
  recorrencia_pausada: "Recorrência pausada",
  recorrencia_retomada: "Recorrência retomada",
  recorrencia_encerrada: "Recorrência encerrada",
  recorrencia_excluida: "Recorrência excluída",
  meta_criada: "Meta criada",
  meta_editada: "Meta editada",
  reserva_guardada: "Reserva guardada",
  reserva_retirada: "Reserva retirada",
  backup_exportado: "Backup exportado",
  backup_importado: "Backup importado",
  importacao_pdf: "Importação de PDF",
  importacao_pdf_desfeita: "Importação desfeita",
  antecipacao_parcelas: "Antecipação de parcelas",
  antecipacao_desfeita: "Antecipação desfeita",
  importado_v1: "Histórico da v1",
  sistema: "Sistema"
};
function HistoryScreen({
  state,
  month,
  onMonthChange,
  onOpenTransaction,
  onOpenInvoice,
  onOpenBudget,
  onOpenBackup,
  onUndoAnticipation
}) {
  const [allMonths, setAllMonths] = import_react.useState(false);
  const [kindFilter, setKindFilter] = import_react.useState("");
  const [search, setSearch] = import_react.useState("");
  const query = search.trim().toLowerCase();
  const items = state.history.filter((event) => {
    if (!allMonths && monthKey(event.createdAt.slice(0, 10)) !== month) {
      const local = new Date(event.createdAt);
      const localMonth = `${local.getFullYear()}-${(local.getMonth() + 1).toString().padStart(2, "0")}`;
      if (localMonth !== month)
        return false;
    }
    if (kindFilter === "lancamentos" && !event.kind.startsWith("lancamento_"))
      return false;
    if (kindFilter === "liquidacoes" && !event.kind.startsWith("liquidacao"))
      return false;
    if (kindFilter === "faturas" && event.kind !== "fatura_paga" && event.kind !== "pagamento_desfeito" && !event.kind.startsWith("antecipacao")) {
      return false;
    }
    if (kindFilter === "orcamento" && event.kind !== "orcamento_alterado")
      return false;
    if (kindFilter === "backup" && !event.kind.startsWith("backup_"))
      return false;
    if (kindFilter === "pdf" && !event.kind.startsWith("importacao_pdf"))
      return false;
    if (kindFilter === "comprovantes" && event.kind !== "comprovante")
      return false;
    if (query) {
      const haystack = `${event.title} ${event.detail ?? ""}`.toLowerCase();
      if (!haystack.includes(query))
        return false;
    }
    return true;
  });
  const openEvent = (event) => {
    if (event.linkType === "transaction" && event.linkId) {
      const tx = state.transactions.find((item) => item.id === event.linkId);
      if (tx)
        return onOpenTransaction(tx);
    }
    if (event.cardId && event.competenceMonth) {
      return onOpenInvoice(event.cardId, event.competenceMonth);
    }
    if (event.linkType === "budget" && event.competenceMonth) {
      return onOpenBudget(event.competenceMonth);
    }
    if (event.kind.startsWith("backup_"))
      return onOpenBackup();
    return;
  };
  const isOpenable = (event) => event.linkType === "transaction" && state.transactions.some((tx) => tx.id === event.linkId) || Boolean(event.cardId && event.competenceMonth) || event.linkType === "budget" && Boolean(event.competenceMonth) || event.kind.startsWith("backup_");
  const groups = [];
  for (const event of items) {
    const local = new Date(event.createdAt);
    const day = `${local.getFullYear()}-${(local.getMonth() + 1).toString().padStart(2, "0")}-${local.getDate().toString().padStart(2, "0")}`;
    const last = groups[groups.length - 1];
    if (last && last.day === day)
      last.items.push(event);
    else
      groups.push({ day, items: [event] });
  }
  return /* @__PURE__ */ jsx_runtime2.jsxs("section", {
    className: "mt-6 space-y-5",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "rounded-3xl bg-[var(--surface)] p-4",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("h2", {
            className: "flex items-center gap-2 text-lg font-bold",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Clock3, {
                size: 20,
                className: "text-[var(--accent)]"
              }),
              " Histórico geral"
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: "Linha do tempo do que aconteceu no app. Toque num evento para abrir o lançamento ou a fatura, quando ainda existir."
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("div", {
            className: "mt-4",
            children: /* @__PURE__ */ jsx_runtime2.jsx(MonthNav, {
              month,
              onChange: onMonthChange,
              allMonths,
              onToggleAll: () => setAllMonths((value) => !value)
            })
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "relative mt-3",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Search, {
                size: 17,
                className: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--dim)]"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": "Buscar no histórico",
                className: `${inputCls} pl-9`,
                value: search,
                onChange: (e) => setSearch(e.target.value),
                placeholder: "Buscar por descrição…"
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("label", {
            className: "mt-3 block",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: "mb-1 block text-sm font-semibold",
                children: "Tipo de evento"
              }),
              /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                "aria-label": "Filtrar histórico por tipo",
                className: inputCls,
                value: kindFilter,
                onChange: (e) => setKindFilter(e.target.value),
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "",
                    children: "Todos os eventos"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "lancamentos",
                    children: "Lançamentos (criar/editar/excluir)"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "liquidacoes",
                    children: "Liquidações e desfazer"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "faturas",
                    children: "Faturas e pagamentos"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "orcamento",
                    children: "Orçamento"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "comprovantes",
                    children: "Comprovantes"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "backup",
                    children: "Backup"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("option", {
                    value: "pdf",
                    children: "Importações de PDF"
                  })
                ]
              })
            ]
          })
        ]
      }),
      items.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
        className: "px-1 text-sm text-[var(--dim)]",
        children: [
          items.length,
          " evento",
          items.length === 1 ? "" : "s",
          allMonths ? " em todos os meses" : ` em ${formatMonthBR(month)}`,
          state.history.length >= 1000 ? " (mostrando os 1000 mais recentes)" : ""
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "space-y-5",
        children: [
          groups.map((group) => /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
                className: "mb-2 flex items-center gap-2 px-1 text-sm font-bold text-[var(--dim)]",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx(CalendarClock, {
                    size: 15
                  }),
                  " ",
                  formatDateBR(group.day)
                ]
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("div", {
                className: "space-y-2",
                children: group.items.map((event) => {
                  const openable = isOpenable(event);
                  const content = /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                        className: "min-w-0 flex-1",
                        children: [
                          /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                            className: "flex flex-wrap items-center gap-2 font-semibold",
                            children: [
                              event.title,
                              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                                className: "rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dim)]",
                                children: HISTORY_KIND_LABEL[event.kind] ?? event.kind
                              })
                            ]
                          }),
                          /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                            className: "mt-0.5 block text-xs leading-relaxed text-[var(--dim)]",
                            children: [
                              formatDateTimeBR(event.createdAt),
                              event.detail ? ` · ${event.detail}` : "",
                              openable ? " · toque para abrir" : ""
                            ]
                          })
                        ]
                      }),
                      event.amountCents !== null && /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "money shrink-0 pt-0.5 font-bold",
                        children: formatBRL(event.amountCents)
                      })
                    ]
                  });
                  const undoableAnticipation = event.kind === "antecipacao_parcelas" && event.linkType === "anticipation" && event.linkId && state.transactions.some((tx) => tx.anticipationId === event.linkId) ? event.linkId : null;
                  if (undoableAnticipation) {
                    return /* @__PURE__ */ jsx_runtime2.jsxs("article", {
                      className: "rounded-2xl bg-[var(--surface)] px-4 py-3",
                      children: [
                        /* @__PURE__ */ jsx_runtime2.jsx("div", {
                          className: "flex w-full items-start gap-3",
                          children: content
                        }),
                        /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                          type: "button",
                          "aria-label": `Desfazer antecipação: ${event.title}`,
                          onClick: () => onUndoAnticipation(undoableAnticipation),
                          className: "mt-2 flex items-center gap-1 rounded-lg bg-[var(--surface-2)] px-2.5 py-1.5 text-xs font-bold text-[var(--accent)]",
                          children: [
                            /* @__PURE__ */ jsx_runtime2.jsx(Undo2, {
                              size: 14
                            }),
                            " Desfazer antecipação"
                          ]
                        })
                      ]
                    }, event.id);
                  }
                  return openable ? /* @__PURE__ */ jsx_runtime2.jsx("button", {
                    type: "button",
                    "aria-label": `Abrir evento: ${event.title}`,
                    onClick: () => openEvent(event),
                    className: "flex w-full items-start gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3 text-left",
                    children: content
                  }, event.id) : /* @__PURE__ */ jsx_runtime2.jsx("article", {
                    className: "flex items-start gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3",
                    children: content
                  }, event.id);
                })
              })
            ]
          }, group.day)),
          items.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
            text: state.history.length === 0 ? "Nenhum evento ainda. Lance, liquide, pague uma fatura ou ajuste um orçamento e o registro aparece aqui." : `Nenhum evento com esses filtros${allMonths ? "" : ` em ${formatMonthBR(month)}`}.`
          })
        ]
      })
    ]
  });
}
function AttachmentModal({
  state,
  linkType,
  linkId,
  label,
  busy,
  run,
  onClose
}) {
  const attachment = state.attachments.find((a) => a.linkType === linkType && a.linkId === linkId);
  const [error, setError] = import_react.useState("");
  const [confirmRemove, setConfirmRemove] = import_react.useState(false);
  const [uploading, setUploading] = import_react.useState(false);
  const handleFile = async (file) => {
    if (!file)
      return;
    const accepted = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "application/pdf"
    ];
    if (!accepted.includes(file.type)) {
      setError(`Tipo de arquivo não aceito (${file.type || "desconhecido"}). Envie imagem (JPG, PNG, WebP ou GIF) ou PDF.`);
      return;
    }
    if (file.size > MAX_ATTACHMENT_BYTES) {
      setError(`Arquivo acima de 5 MB (${formatBytes(file.size)}). Reduza a foto ou o PDF e tente de novo.`);
      return;
    }
    setError("");
    setUploading(true);
    try {
      const encoded = await fileToBase64(file);
      run(() => api.attachFile({
        linkType,
        linkId,
        fileName: file.name,
        mimeType: file.type,
        dataBase64: encoded.dataBase64
      }), () => setUploading(false));
    } catch {
      setUploading(false);
      setError("Não deu para ler o arquivo. Tente de novo.");
    }
  };
  return /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
    title: "Comprovante",
    onClose,
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("p", {
        className: "text-sm text-[var(--dim)]",
        children: [
          linkType === "transaction" ? "Lançamento" : "Pagamento de fatura",
          ":",
          " ",
          /* @__PURE__ */ jsx_runtime2.jsx("strong", {
            className: "text-[var(--text)]",
            children: label
          }),
          ". Comprovante é opcional — um por item, imagem ou PDF de até 5 MB."
        ]
      }),
      attachment ? /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "mt-4 space-y-3",
        children: [
          attachment.mimeType.startsWith("image/") ? /* @__PURE__ */ jsx_runtime2.jsx("img", {
            src: attachment.url,
            alt: `Comprovante ${attachment.fileName}`,
            className: "max-h-80 w-full rounded-2xl object-contain bg-[var(--surface-2)]"
          }) : /* @__PURE__ */ jsx_runtime2.jsx(PdfViewer, {
            src: attachment.url,
            ariaLabel: `Comprovante em PDF ${attachment.fileName}`,
            labels: {
              loading: "Carregando o PDF…",
              loadError: "Não deu para abrir o PDF.",
              pageError: "Não deu para mostrar esta página do PDF.",
              previousPage: "Página anterior",
              nextPage: "Próxima página",
              pageIndicator: (page, total) => `Página ${page} de ${total}`,
              navigationAriaLabel: "Navegação do PDF do comprovante",
              pageAriaLabel: (page, total) => `Página ${page} de ${total} do comprovante`
            },
            className: "h-80 w-full overflow-hidden rounded-2xl bg-[var(--surface-2)]"
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "text-sm text-[var(--dim)]",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("span", {
                className: "font-semibold text-[var(--text)]",
                children: attachment.fileName
              }),
              " ",
              "· ",
              formatBytes(attachment.sizeBytes),
              " · anexado em",
              " ",
              formatDateTimeBR(attachment.createdAt)
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("a", {
            href: attachment.url,
            download: attachment.fileName,
            className: "flex items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-2.5 text-sm font-bold text-[var(--accent)]",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Download, {
                size: 16
              }),
              " Baixar comprovante"
            ]
          })
        ]
      }) : /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
        nested: true,
        className: "mt-4",
        text: "Nenhum comprovante anexado ainda."
      }),
      /* @__PURE__ */ jsx_runtime2.jsx(Field, {
        label: attachment ? "Substituir comprovante" : "Anexar comprovante",
        error,
        children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
          "aria-label": attachment ? "Substituir comprovante" : "Anexar comprovante",
          type: "file",
          accept: "image/jpeg,image/png,image/webp,image/gif,application/pdf",
          className: `${inputCls} mt-4`,
          disabled: busy || uploading,
          onChange: (e) => void handleFile(e.target.files?.[0] ?? null)
        })
      }),
      (busy || uploading) && /* @__PURE__ */ jsx_runtime2.jsx("p", {
        className: "mt-2 text-sm text-[var(--dim)]",
        children: "Enviando…"
      }),
      attachment && !confirmRemove && /* @__PURE__ */ jsx_runtime2.jsx("button", {
        type: "button",
        onClick: () => setConfirmRemove(true),
        className: "mt-4 w-full rounded-xl bg-[var(--surface-2)] px-4 py-2.5 text-sm font-bold text-[var(--expense)]",
        children: "Remover comprovante"
      }),
      attachment && confirmRemove && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "mt-4 rounded-2xl bg-[var(--surface-2)] p-4",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "text-sm text-[var(--dim)]",
            children: [
              "Remover ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: attachment.fileName
              }),
              "? O lançamento/pagamento continua como está, só o anexo sai."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-3 flex gap-2",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                disabled: busy,
                onClick: () => run(() => api.removeAttachment({ id: attachment.id }), onClose),
                className: "flex-1 rounded-xl bg-[var(--expense)] px-4 py-2.5 font-semibold text-white",
                children: "Remover"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: () => setConfirmRemove(false),
                className: "flex-1 rounded-xl bg-[var(--surface)] px-4 py-2.5 font-semibold",
                children: "Cancelar"
              })
            ]
          })
        ]
      })
    ]
  });
}
var COUNT_LABELS = [
  ["accounts", "contas"],
  ["people", "pessoas"],
  ["categories", "categorias"],
  ["subcategories", "subcategorias"],
  ["cards", "cartões"],
  ["transactions", "lançamentos"],
  ["invoicePayments", "pagamentos de fatura"],
  ["budgets", "orçamentos"],
  ["history", "eventos de histórico"],
  ["attachments", "comprovantes"],
  ["recurrences", "recorrências"],
  ["goals", "metas"]
];
function BackupScreen({
  state,
  busy,
  run,
  onImported
}) {
  const [exporting, setExporting] = import_react.useState(false);
  const [localNotice, setLocalNotice] = import_react.useState("");
  const [analysis, setAnalysis] = import_react.useState(null);
  const [fileName, setFileName] = import_react.useState("");
  const [confirmed, setConfirmed] = import_react.useState(false);
  const exportBackup = async () => {
    setExporting(true);
    setLocalNotice("");
    try {
      const result = await api.exportData({});
      const exported = result.state;
      const attachments = [];
      for (const attachment of exported.attachments) {
        const response = await fetch(attachment.url);
        if (!response.ok) {
          throw new Error(`não deu para ler o comprovante ${attachment.fileName}`);
        }
        const blob = await response.blob();
        const encoded = await fileToBase64(blob);
        attachments.push({
          id: attachment.id,
          linkType: attachment.linkType,
          linkId: attachment.linkId,
          fileName: attachment.fileName,
          mimeType: attachment.mimeType,
          sizeBytes: attachment.sizeBytes,
          dataBase64: encoded.dataBase64,
          createdAt: attachment.createdAt
        });
      }
      const data = {
        accounts: exported.accounts,
        people: exported.people,
        categories: exported.categories,
        subcategories: exported.subcategories,
        cards: exported.cards,
        transactions: exported.transactions,
        invoicePayments: exported.invoicePayments,
        budgets: exported.budgets,
        history: exported.history,
        attachments,
        recurrences: exported.recurrences,
        goals: exported.goals,
        goalMovements: exported.goalMovements,
        notificationSettings: exported.notificationSettings,
        dismissedNotices: exported.dismissedNotices,
        learnedDescriptions: exported.learnedDescriptions,
        seededExample: exported.seeded
      };
      const file = buildBackupFile(data, new Date().toISOString());
      const stamp = todayLocalISO();
      downloadTextFile(`financas-v2-backup-${stamp}.json`, JSON.stringify(file, null, 2));
      setLocalNotice(`Backup exportado com ${data.transactions.length} lançamento(s), ${data.budgets.length} orçamento(s), ${data.recurrences.length} recorrência(s), ${data.goals.length} meta(s), ${data.history.length} evento(s) de histórico e ${attachments.length} comprovante(s). Guarde o arquivo com cuidado: é texto puro com seus dados financeiros.`);
    } catch (error) {
      setLocalNotice(`Não deu para exportar: ${error instanceof Error ? error.message : "erro inesperado"}. Nada foi alterado.`);
    } finally {
      setExporting(false);
    }
  };
  const handleImportFile = async (file) => {
    setAnalysis(null);
    setConfirmed(false);
    if (!file)
      return;
    setFileName(file.name);
    if (file.size > 25 * 1024 * 1024) {
      setAnalysis({
        source: "desconhecido",
        errors: [`Arquivo acima de 25 MB (${formatBytes(file.size)}). Nada foi alterado.`],
        warnings: [],
        unmappedFields: [],
        counts: null,
        data: null
      });
      return;
    }
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      setAnalysis(analyzeImport(parsed));
    } catch {
      setAnalysis({
        source: "desconhecido",
        errors: ["O arquivo não é um JSON válido. Nada foi alterado."],
        warnings: [],
        unmappedFields: [],
        counts: null,
        data: null
      });
    }
  };
  return /* @__PURE__ */ jsx_runtime2.jsxs("section", {
    className: "mt-6 space-y-5",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "rounded-3xl bg-[var(--surface)] p-5",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("h2", {
            className: "flex items-center gap-2 text-lg font-bold",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Download, {
                size: 20,
                className: "text-[var(--accent)]"
              }),
              " Exportar backup"
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: "Arquivo JSON com tudo — contas, cartões, lançamentos, metas, histórico e comprovantes — para restaurar depois, se precisar."
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "mt-3 rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm leading-relaxed text-[var(--warn)]",
            children: [
              "Atenção: o arquivo é ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                children: "texto puro"
              }),
              " com dados financeiros (valores, descrições e comprovantes). Guarde com cuidado e não compartilhe sem pensar."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "mt-3 text-sm text-[var(--dim)]",
            children: [
              "Hoje: ",
              state.transactions.length,
              " lançamento(s), ",
              state.accounts.length,
              " ",
              "conta(s), ",
              state.cards.length,
              " cartão(ões), ",
              state.budgets.length,
              " ",
              "orçamento(s), ",
              state.recurrences.length,
              " recorrência(s),",
              " ",
              state.goals.length,
              " meta(s), ",
              state.attachments.length,
              " comprovante(s)."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("button", {
            type: "button",
            disabled: busy || exporting,
            onClick: () => void exportBackup(),
            className: "mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-60",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Download, {
                size: 17
              }),
              exporting ? "Gerando backup…" : "Exportar backup (.json)"
            ]
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "rounded-3xl bg-[var(--surface)] p-5",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("h2", {
            className: "flex items-center gap-2 text-lg font-bold",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Upload, {
                size: 20,
                className: "text-[var(--accent)]"
              }),
              " Importar backup"
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: [
              "Aceita backup da v2 (inclusive antigo, sem recorrências/metas), backup do app original (v1) e catálogo avulso de categorias com subcategorias aninhadas. Primeiro vem a",
              " ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: "prévia"
              }),
              " com contagens e avisos; nada é gravado até você confirmar. Backup",
              " ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: "substitui todos os dados atuais"
              }),
              " ",
              "pelos do arquivo; catálogo de categorias só",
              " ",
              /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                className: "text-[var(--text)]",
                children: "mescla por nome"
              }),
              ", sem duplicar nem apagar nada. Arquivo inválido não altera nada."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx(Field, {
            label: "Arquivo de backup (.json)",
            children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
              "aria-label": "Arquivo de backup para importar",
              type: "file",
              accept: "application/json,.json",
              className: `${inputCls} mt-3`,
              onChange: (e) => void handleImportFile(e.target.files?.[0] ?? null)
            })
          }),
          analysis && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-4 rounded-2xl bg-[var(--surface-2)] p-4",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
                className: "font-bold",
                children: [
                  "Prévia de ",
                  fileName || "arquivo",
                  " ·",
                  " ",
                  analysis.source === "v2" ? "backup da v2" : analysis.source === "v1" ? "backup da v1 (app original)" : analysis.source === "catalogo" ? "catálogo de categorias" : "formato não reconhecido"
                ]
              }),
              analysis.errors.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "mt-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "text-sm font-semibold text-[var(--expense)]",
                    children: "Não dá para importar este arquivo — nada foi alterado:"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("ul", {
                    className: "mt-1 list-disc space-y-1 pl-5 text-sm text-[var(--dim)]",
                    children: analysis.errors.map((error) => /* @__PURE__ */ jsx_runtime2.jsx("li", {
                      children: error
                    }, error))
                  })
                ]
              }),
              analysis.counts && /* @__PURE__ */ jsx_runtime2.jsx("ul", {
                className: "mt-3 grid grid-cols-2 gap-x-4 gap-y-1 text-sm",
                children: COUNT_LABELS.map(([key, label]) => /* @__PURE__ */ jsx_runtime2.jsxs("li", {
                  className: "flex justify-between gap-2",
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsx("span", {
                      className: "text-[var(--dim)]",
                      children: label
                    }),
                    /* @__PURE__ */ jsx_runtime2.jsx("span", {
                      className: "money font-bold",
                      children: analysis.counts?.[key] ?? 0
                    })
                  ]
                }, key))
              }),
              analysis.warnings.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "mt-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "text-sm font-semibold",
                    children: "Avisos do mapeamento:"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("ul", {
                    className: "mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[var(--dim)]",
                    children: analysis.warnings.map((warning) => /* @__PURE__ */ jsx_runtime2.jsx("li", {
                      children: warning
                    }, warning))
                  })
                ]
              }),
              analysis.unmappedFields.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                className: "mt-3",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "text-sm font-semibold text-[var(--warn)]",
                    children: "Campos do arquivo sem destino na v2 (não serão importados):"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("p", {
                    className: "mt-1 break-words text-sm text-[var(--dim)]",
                    children: analysis.unmappedFields.join(", ")
                  })
                ]
              }),
              analysis.data && analysis.source === "catalogo" && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                    className: "mt-4 text-sm leading-relaxed text-[var(--dim)]",
                    children: [
                      "Ao confirmar, as categorias e subcategorias acima são",
                      " ",
                      /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                        className: "text-[var(--text)]",
                        children: "mescladas por nome"
                      }),
                      " ",
                      "com as atuais: o que já existe é reaproveitado, sem duplicar e sem apagar lançamentos ou qualquer outro dado."
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("button", {
                    type: "button",
                    disabled: busy,
                    onClick: () => {
                      if (!analysis.data)
                        return;
                      const data = analysis.data;
                      run(() => api.importBackup({ source: "catalogo", data }), () => {
                        setAnalysis(null);
                        setConfirmed(false);
                        onImported();
                      });
                    },
                    className: "mt-3 w-full rounded-xl bg-[var(--accent)] px-4 py-3 font-bold text-[var(--on-accent)] disabled:opacity-40",
                    children: "Mesclar categorias e subcategorias"
                  })
                ]
              }),
              analysis.data && analysis.source !== "catalogo" && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                    className: "mt-4 text-sm leading-relaxed text-[var(--dim)]",
                    children: [
                      "Ao confirmar, os dados atuais (",
                      state.transactions.length,
                      " ",
                      "lançamento(s), ",
                      state.accounts.length,
                      " conta(s),",
                      " ",
                      state.budgets.length,
                      " orçamento(s)) são",
                      " ",
                      /* @__PURE__ */ jsx_runtime2.jsx("strong", {
                        className: "text-[var(--text)]",
                        children: "substituídos"
                      }),
                      " ",
                      "pelos do arquivo. Se quiser, exporte o backup atual antes."
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                    type: "button",
                    disabled: busy || exporting,
                    onClick: () => void exportBackup(),
                    className: "mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-2.5 text-sm font-bold text-[var(--accent)] disabled:opacity-60",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx(Download, {
                        size: 16
                      }),
                      " Exportar o atual antes de substituir"
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("label", {
                    className: "mt-4 flex items-start gap-2 text-sm",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("input", {
                        type: "checkbox",
                        "aria-label": "Confirmo que a importação substitui todos os dados atuais",
                        checked: confirmed,
                        onChange: (e) => setConfirmed(e.target.checked),
                        className: "mt-1 h-4 w-4 shrink-0"
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        children: "Entendi que a importação substitui todos os dados atuais pelos deste arquivo."
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("button", {
                    type: "button",
                    disabled: busy || !confirmed,
                    onClick: () => {
                      if (!analysis.data)
                        return;
                      const data = analysis.data;
                      const source = analysis.source === "v1" ? "v1" : "v2";
                      run(() => api.importBackup({ source, data }), () => {
                        setAnalysis(null);
                        setConfirmed(false);
                        onImported();
                      });
                    },
                    className: "mt-3 w-full rounded-xl bg-[var(--expense)] px-4 py-3 font-bold text-white disabled:opacity-40",
                    children: "Substituir tudo e importar"
                  })
                ]
              })
            ]
          })
        ]
      }),
      localNotice && /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        role: "status",
        className: "flex items-start justify-between gap-3 rounded-2xl bg-[var(--surface)] px-4 py-3 text-sm",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx("span", {
            children: localNotice
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("button", {
            type: "button",
            "aria-label": "Fechar aviso do backup",
            onClick: () => setLocalNotice(""),
            className: "shrink-0 text-[var(--dim)]",
            children: /* @__PURE__ */ jsx_runtime2.jsx(X, {
              size: 18
            })
          })
        ]
      })
    ]
  });
}
var NOTICE_KIND_LABEL = {
  vencendo: "vencendo",
  vencido: "vencido",
  fatura_vencendo: "fatura vencendo",
  fatura_vencida: "fatura vencida",
  fatura_fechando: "fatura fechando"
};
function NoticesListScreen({
  state,
  notices,
  busy,
  run,
  onOpenTransaction,
  onOpenInvoice,
  onOpenSettings
}) {
  const [showDismissed, setShowDismissed] = import_react.useState(false);
  const open = notices.filter((notice) => !notice.dismissed);
  const dismissed = notices.filter((notice) => notice.dismissed);
  const visible = showDismissed ? notices : open;
  return /* @__PURE__ */ jsx_runtime2.jsxs("section", {
    className: "mt-4 space-y-5",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "rounded-3xl bg-[var(--surface)] p-5",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("h2", {
            className: "flex items-center gap-2 text-lg font-bold",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx(Bell, {
                size: 20,
                className: "text-[var(--accent)]"
              }),
              " Central de avisos",
              open.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                className: "rounded-full bg-[var(--expense)] px-2.5 py-0.5 text-xs font-extrabold text-white",
                children: [
                  open.length,
                  " em aberto"
                ]
              })
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("p", {
            className: "mt-1 text-sm leading-relaxed text-[var(--dim)]",
            children: "Vencendo, vencido, fechamento e vencimento de fatura, gerados ao abrir o app. Dispensar não apaga o lançamento."
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-4 space-y-2",
            children: [
              visible.map((notice) => /* @__PURE__ */ jsx_runtime2.jsxs("article", {
                className: "flex items-start gap-2 rounded-2xl bg-[var(--surface-2)] px-4 py-3",
                style: { opacity: notice.dismissed ? 0.55 : 1 },
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                    type: "button",
                    "aria-label": `Abrir aviso: ${notice.title}, ${notice.detail}`,
                    onClick: () => {
                      if (notice.link.type === "transaction") {
                        const tx = state.transactions.find((item) => notice.link.type === "transaction" && item.id === notice.link.transactionId);
                        if (tx)
                          onOpenTransaction(tx);
                      } else {
                        onOpenInvoice(notice.link.cardId, notice.link.month);
                      }
                    },
                    className: "min-w-0 flex-1 text-left",
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                        className: "flex flex-wrap items-center gap-2 font-semibold",
                        children: [
                          notice.title,
                          /* @__PURE__ */ jsx_runtime2.jsx("span", {
                            className: "rounded-full px-2 py-0.5 text-[11px] font-bold",
                            style: {
                              background: notice.daysUntil < 0 ? "#fb718526" : notice.daysUntil === 0 ? "#fbbf2426" : "#38bdf826",
                              color: notice.daysUntil < 0 ? "var(--expense)" : notice.daysUntil === 0 ? "var(--warn)" : "#38bdf8"
                            },
                            children: NOTICE_KIND_LABEL[notice.kind]
                          }),
                          notice.dismissed && /* @__PURE__ */ jsx_runtime2.jsx("span", {
                            className: "rounded-full bg-[var(--surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dim)]",
                            children: "dispensado"
                          })
                        ]
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                        className: "mt-0.5 block text-xs leading-relaxed text-[var(--dim)]",
                        children: [
                          notice.detail,
                          " · ",
                          formatDateBR(notice.date),
                          notice.amountCents !== null ? ` · ${formatBRL(notice.amountCents)}` : ""
                        ]
                      })
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsx("button", {
                    type: "button",
                    disabled: busy,
                    "aria-label": notice.dismissed ? `Restaurar aviso ${notice.title}` : `Dispensar aviso ${notice.title}`,
                    onClick: () => run(() => api.dismissNotice({
                      noticeKey: notice.key,
                      dismissed: !notice.dismissed
                    })),
                    className: "shrink-0 rounded-lg bg-[var(--surface)] px-2.5 py-2 text-xs font-bold text-[var(--accent)]",
                    children: notice.dismissed ? "Restaurar" : "Dispensar"
                  })
                ]
              }, notice.key)),
              visible.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
                nested: true,
                text: "Nenhum aviso em aberto com as configurações atuais."
              })
            ]
          }),
          dismissed.length > 0 && /* @__PURE__ */ jsx_runtime2.jsx("button", {
            type: "button",
            "aria-pressed": showDismissed,
            onClick: () => setShowDismissed((value) => !value),
            className: "mt-3 text-sm font-semibold text-[var(--accent)]",
            children: showDismissed ? "Esconder dispensados" : `Mostrar ${dismissed.length} dispensado(s)`
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsx("button", {
        type: "button",
        onClick: onOpenSettings,
        className: "rounded-xl bg-[var(--surface)] px-4 py-2.5 text-sm font-bold text-[var(--accent)]",
        children: "Configurar notificações em Mais → Configurar"
      })
    ]
  });
}
function NotificationSettingsScreen({
  state,
  busy,
  run,
  openNoticesCount,
  onOpenNotices
}) {
  const [permission, setPermission] = import_react.useState(() => typeof Notification === "undefined" ? "indisponível" : Notification.permission);
  const [deviceNotice, setDeviceNotice] = import_react.useState("");
  const settings = state.notificationSettings;
  const saveSettings = (next) => run(() => api.saveNotificationSettings(next));
  const enableDeviceNotifications = async () => {
    if (typeof Notification === "undefined") {
      setDeviceNotice("Este aparelho/navegador não oferece notificação para o app aqui dentro. A central de avisos ao abrir continua valendo.");
      return;
    }
    try {
      const result = await Notification.requestPermission();
      setPermission(result);
      if (result === "granted") {
        localStorage.setItem("financas-v2-notificacoes-aparelho", "1");
        new Notification("Finanças v2 · avisos ativados", {
          body: openNoticesCount > 0 ? `${openNoticesCount} aviso(s) em aberto no app.` : "Você será avisado aqui quando algo vencer, ao abrir o app."
        });
        setDeviceNotice("Notificação do aparelho ativada. Ela avisa ao abrir o app quando algo estiver vencido ou vencendo.");
      } else {
        setDeviceNotice("Permissão não concedida. Sem problema: a central de avisos dentro do app continua funcionando.");
      }
    } catch {
      setDeviceNotice("Não deu para ativar a notificação do aparelho aqui. A central de avisos ao abrir continua valendo.");
    }
  };
  const toggleRow = (label, key) => /* @__PURE__ */ jsx_runtime2.jsxs("label", {
    className: "flex items-center justify-between gap-3 rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm font-semibold",
    children: [
      label,
      /* @__PURE__ */ jsx_runtime2.jsx("input", {
        type: "checkbox",
        "aria-label": label,
        checked: settings[key],
        disabled: busy,
        onChange: (e) => saveSettings({ ...settings, [key]: e.target.checked }),
        className: "h-5 w-5 shrink-0"
      })
    ]
  });
  return /* @__PURE__ */ jsx_runtime2.jsxs("div", {
    className: "rounded-3xl bg-[var(--surface)] p-5",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("h2", {
        className: "flex items-center gap-2 text-lg font-bold",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx(Bell, {
            size: 20,
            className: "text-[var(--accent)]"
          }),
          " Notificações de vencimento e fechamento"
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("button", {
        type: "button",
        onClick: onOpenNotices,
        "aria-label": `Abrir central de avisos, ${openNoticesCount} em aberto`,
        className: "mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-2.5 text-sm font-bold text-[var(--accent)]",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx(Bell, {
            size: 16
          }),
          " Abrir central de avisos",
          openNoticesCount > 0 && /* @__PURE__ */ jsx_runtime2.jsx("span", {
            className: "rounded-full bg-[var(--expense)] px-2 py-0.5 text-[11px] font-extrabold text-white",
            children: openNoticesCount
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "mt-3 space-y-2",
        children: [
          toggleRow("Avisar vencimento próximo (lançamentos)", "notifyDueSoon"),
          toggleRow("Avisar vencido/atrasado", "notifyOverdue"),
          toggleRow("Avisar fechamento de fatura", "notifyClosing"),
          toggleRow("Avisar vencimento de fatura", "notifyInvoiceDue")
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsx(Field, {
        label: "Antecedência (dias antes)",
        children: /* @__PURE__ */ jsx_runtime2.jsx("select", {
          "aria-label": "Antecedência dos avisos em dias",
          className: `${inputCls} mt-2`,
          value: settings.dueSoonDays,
          disabled: busy,
          onChange: (e) => saveSettings({ ...settings, dueSoonDays: Number(e.target.value) }),
          children: [0, 1, 2, 3, 5, 7, 10, 15, 30].map((days) => /* @__PURE__ */ jsx_runtime2.jsx("option", {
            value: days,
            children: days === 0 ? "Só no dia" : `${days} dia${days === 1 ? "" : "s"} antes`
          }, days))
        })
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("button", {
        type: "button",
        onClick: () => void enableDeviceNotifications(),
        className: "mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface-2)] px-4 py-2.5 text-sm font-bold text-[var(--accent)]",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx(BellRing, {
            size: 16
          }),
          permission === "granted" ? "Notificação do aparelho ativada (tocar para testar)" : "Ativar notificação do aparelho"
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsx("p", {
        className: "mt-2 text-xs leading-relaxed text-[var(--dim)]",
        children: "A permissão só é pedida ao tocar no botão. O alerta garantido é esta central ao abrir o app; a notificação do aparelho avisa nesse momento. São avisos do próprio app; nada lê as notificações do seu celular."
      }),
      deviceNotice && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
        nested: true,
        className: "mt-2",
        text: deviceNotice
      })
    ]
  });
}
var RECURRENCE_STATUS_LABEL = {
  ativa: "ativa",
  pausada: "pausada",
  encerrada: "encerrada"
};
function RecurrencesScreen({
  state,
  busy,
  run,
  onNew,
  onEdit,
  onDelete
}) {
  const [confirmEnd, setConfirmEnd] = import_react.useState(null);
  const today = todayLocalISO();
  const order = { ativa: 0, pausada: 1, encerrada: 2 };
  const items = [...state.recurrences].sort((a, b) => order[a.status] - order[b.status]);
  return /* @__PURE__ */ jsx_runtime2.jsxs("section", {
    className: "space-y-3",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx(SectionTitle, {
            title: "Regras de recorrência",
            actionLabel: "Nova recorrência",
            onAction: onNew,
            plus: true
          }),
          items.length > 0 && /* @__PURE__ */ jsx_runtime2.jsx("p", {
            className: "-mt-1 px-1 text-sm leading-relaxed text-[var(--dim)]",
            children: "Aqui você só gerencia a regra: pausar, retomar, encerrar ou editar o valor das próximas. As ocorrências são lançamentos pendentes e aparecem em Pendências, Transações, Orçamento e avisos com o selo “recorrente”."
          })
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsxs("div", {
        className: "space-y-3",
        children: [
          items.map((recurrence) => {
            const route = recurrence.cardId ? nameOf(state.cards, recurrence.cardId) : nameOf(state.accounts, recurrence.accountId);
            return /* @__PURE__ */ jsx_runtime2.jsxs("article", {
              className: "rounded-3xl bg-[var(--surface)] p-4",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                  className: "flex items-start justify-between gap-3",
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                      className: "min-w-0",
                      children: [
                        /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
                          className: "flex flex-wrap items-center gap-2 font-bold",
                          children: [
                            recurrence.description,
                            /* @__PURE__ */ jsx_runtime2.jsx("span", {
                              className: "rounded-full px-2 py-0.5 text-[11px] font-bold",
                              style: {
                                background: recurrence.status === "ativa" ? "#34d39926" : recurrence.status === "pausada" ? "#fbbf2426" : "var(--surface-2)",
                                color: recurrence.status === "ativa" ? "var(--income)" : recurrence.status === "pausada" ? "var(--warn)" : "var(--dim)"
                              },
                              children: RECURRENCE_STATUS_LABEL[recurrence.status]
                            }),
                            /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                              className: "rounded-full bg-[var(--surface-2)] px-2 py-0.5 text-[11px] font-semibold text-[var(--dim)]",
                              children: [
                                recurrence.type === "receita" ? "receita" : "despesa",
                                recurrence.cardId ? " no cartão" : ""
                              ]
                            })
                          ]
                        }),
                        /* @__PURE__ */ jsx_runtime2.jsxs("p", {
                          className: "mt-0.5 text-sm leading-relaxed text-[var(--dim)]",
                          children: [
                            "Todo dia ",
                            recurrence.dueDay,
                            " · desde",
                            " ",
                            formatDateBR(recurrence.startDate),
                            recurrence.endDate ? ` até ${formatDateBR(recurrence.endDate)}` : " · sem fim definido",
                            route ? ` · ${route}` : "",
                            nameOf(state.people, recurrence.personId) ? ` · ${nameOf(state.people, recurrence.personId)}` : "",
                            nameOf(state.categories, recurrence.categoryId) ? ` · ${nameOf(state.categories, recurrence.categoryId)}` : ""
                          ]
                        })
                      ]
                    }),
                    /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                      className: "money shrink-0 font-bold",
                      style: {
                        color: recurrence.type === "receita" ? "var(--income)" : "var(--expense)"
                      },
                      children: [
                        recurrence.type === "receita" ? "+" : "−",
                        formatBRL(recurrence.amountCents),
                        /* @__PURE__ */ jsx_runtime2.jsx("span", {
                          className: "block text-right text-xs font-medium text-[var(--dim)]",
                          children: "/mês"
                        })
                      ]
                    })
                  ]
                }),
                /* @__PURE__ */ jsx_runtime2.jsxs("div", {
                  className: "mt-2.5 flex gap-1.5",
                  children: [
                    /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                      type: "button",
                      "aria-label": `Editar recorrência ${recurrence.description}`,
                      onClick: () => onEdit(recurrence),
                      className: "flex items-center gap-1.5 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-bold text-[var(--accent)]",
                      children: [
                        /* @__PURE__ */ jsx_runtime2.jsx(Pencil, {
                          size: 15
                        }),
                        " Editar"
                      ]
                    }),
                    recurrence.status === "ativa" && /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                      type: "button",
                      disabled: busy,
                      "aria-label": `Pausar recorrência ${recurrence.description}`,
                      onClick: () => run(() => api.setRecurrenceStatus({
                        id: recurrence.id,
                        status: "pausada",
                        today
                      })),
                      className: "flex items-center gap-1.5 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-bold text-[var(--warn)]",
                      children: [
                        /* @__PURE__ */ jsx_runtime2.jsx(Pause, {
                          size: 15
                        }),
                        " Pausar"
                      ]
                    }),
                    recurrence.status !== "ativa" && /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                      type: "button",
                      disabled: busy,
                      "aria-label": `Retomar recorrência ${recurrence.description}`,
                      onClick: () => run(() => api.setRecurrenceStatus({
                        id: recurrence.id,
                        status: "ativa",
                        today
                      })),
                      className: "flex items-center gap-1.5 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-bold text-[var(--income)]",
                      children: [
                        /* @__PURE__ */ jsx_runtime2.jsx(Play, {
                          size: 15
                        }),
                        " Retomar"
                      ]
                    }),
                    recurrence.status !== "encerrada" && /* @__PURE__ */ jsx_runtime2.jsx("button", {
                      type: "button",
                      disabled: busy,
                      "aria-label": `Encerrar recorrência ${recurrence.description}`,
                      onClick: () => setConfirmEnd(recurrence),
                      className: "rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-bold text-[var(--dim)]",
                      children: "Encerrar"
                    }),
                    /* @__PURE__ */ jsx_runtime2.jsxs("button", {
                      type: "button",
                      disabled: busy,
                      "aria-label": `Excluir recorrência ${recurrence.description}`,
                      onClick: () => onDelete(recurrence),
                      className: "flex items-center gap-1.5 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm font-bold text-[var(--expense)]",
                      children: [
                        /* @__PURE__ */ jsx_runtime2.jsx(Trash2, {
                          size: 15
                        }),
                        " Excluir série"
                      ]
                    })
                  ]
                })
              ]
            }, recurrence.id);
          }),
          items.length === 0 && /* @__PURE__ */ jsx_runtime2.jsx(EmptyText, {
            text: "Nenhuma recorrência ainda. Crie a primeira: aluguel, internet, assinatura, DAS ou salário mensal."
          })
        ]
      }),
      confirmEnd && /* @__PURE__ */ jsx_runtime2.jsxs(Modal, {
        title: "Encerrar recorrência?",
        onClose: () => setConfirmEnd(null),
        children: [
          /* @__PURE__ */ jsx_runtime2.jsxs("p", {
            className: "text-sm leading-relaxed text-[var(--dim)]",
            children: [
              "“",
              confirmEnd.description,
              "” para de se repetir: as ocorrências futuras pendentes são apagadas e o passado (incluindo o já liquidado) fica como está. Dá para retomar depois, gerando a partir do mês da retomada."
            ]
          }),
          /* @__PURE__ */ jsx_runtime2.jsxs("div", {
            className: "mt-5 flex flex-col gap-2",
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                disabled: busy,
                onClick: () => run(() => api.setRecurrenceStatus({
                  id: confirmEnd.id,
                  status: "encerrada",
                  today
                }), () => setConfirmEnd(null)),
                className: "rounded-xl bg-[var(--expense)] px-4 py-2.5 font-semibold text-white",
                children: "Encerrar recorrência"
              }),
              /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                onClick: () => setConfirmEnd(null),
                className: "rounded-xl bg-[var(--surface-2)] px-4 py-2.5 font-semibold",
                children: "Cancelar"
              })
            ]
          })
        ]
      })
    ]
  });
}
function RecurrenceForm({
  state,
  item,
  busy,
  onClose,
  onSubmit
}) {
  const [type, setType] = import_react.useState(item?.type ?? "despesa");
  const [description, setDescription] = import_react.useState(item?.description ?? "");
  const [amount, setAmount] = import_react.useState(item ? centsToInput(item.amountCents) : "");
  const [personId, setPersonId] = import_react.useState(item?.personId ?? "");
  const [categoryId, setCategoryId] = import_react.useState(item?.categoryId ?? "");
  const [subcategoryId, setSubcategoryId] = import_react.useState(item?.subcategoryId ?? "");
  const [method, setMethod] = import_react.useState(item?.cardId ? "cartao" : "conta");
  const [accountId, setAccountId] = import_react.useState(item?.accountId ?? state.accounts.find((a) => !a.archived)?.id ?? "");
  const [cardId, setCardId] = import_react.useState(item?.cardId ?? state.cards.find((c) => !c.archived)?.id ?? "");
  const [dueDay, setDueDay] = import_react.useState(String(item?.dueDay ?? 10));
  const [startDate, setStartDate] = import_react.useState(item?.startDate ?? todayLocalISO());
  const [hasEnd, setHasEnd] = import_react.useState(Boolean(item?.endDate));
  const [endDate, setEndDate] = import_react.useState(item?.endDate ?? "");
  const [applyScope, setApplyScope] = import_react.useState("proximas");
  const [error, setError] = import_react.useState("");
  const cents = parseBRLToCents(amount);
  const dayNumber = Number(dueDay);
  const preview = cents !== null && cents > 0 && dayNumber >= 1 && dayNumber <= 31 && startDate ? plannedOccurrences({
    id: item?.id ?? "previa",
    type,
    description: description || "Recorrência",
    amountCents: cents,
    dueDay: dayNumber,
    startDate,
    endDate: hasEnd && endDate ? endDate : null,
    status: "ativa",
    generationFromMonth: item?.generationFromMonth ?? null,
    excludedMonths: item?.excludedMonths ?? []
  }, todayLocalISO()) : [];
  const next = nextOccurrence({
    id: item?.id ?? "previa",
    type,
    description,
    amountCents: cents ?? 0,
    dueDay: dayNumber || 1,
    startDate: startDate || todayLocalISO(),
    endDate: hasEnd && endDate ? endDate : null,
    status: "ativa"
  }, todayLocalISO());
  const submit = (event) => {
    event.preventDefault();
    if (!description.trim()) {
      setError("Informe a descrição, como Internet ou Aluguel.");
      return;
    }
    if (cents === null || cents <= 0) {
      setError("Informe o valor mensal, como 99,90.");
      return;
    }
    if (!Number.isInteger(dayNumber) || dayNumber < 1 || dayNumber > 31) {
      setError("O dia do vencimento vai de 1 a 31 (mês curto ajusta sozinho).");
      return;
    }
    if (!startDate) {
      setError("Informe a data de início.");
      return;
    }
    if (hasEnd && (!endDate || endDate < startDate)) {
      setError("A data de fim precisa ser depois do início.");
      return;
    }
    if (type === "despesa" && method === "cartao" && !cardId) {
      setError("Escolha o cartão da recorrência.");
      return;
    }
    if ((type === "receita" || method === "conta") && !accountId) {
      setError("Escolha a conta.");
      return;
    }
    setError("");
    onSubmit({
      id: item?.id ?? null,
      type,
      description: description.trim(),
      amountCents: cents,
      personId: personId || null,
      categoryId: type === "despesa" ? categoryId || null : null,
      subcategoryId: type === "despesa" ? subcategoryId || null : null,
      accountId: type === "despesa" && method === "cartao" ? null : accountId,
      cardId: type === "despesa" && method === "cartao" ? cardId : null,
      dueDay: dayNumber,
      startDate,
      endDate: hasEnd ? endDate : null,
      applyScope
    });
  };
  return /* @__PURE__ */ jsx_runtime2.jsx(Modal, {
    title: item ? `Editar recorrência` : "Nova recorrência",
    onClose,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("form", {
      onSubmit: submit,
      className: "space-y-4",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsx("div", {
          className: "grid grid-cols-2 gap-1 rounded-2xl bg-[var(--surface-2)] p-1",
          role: "group",
          "aria-label": "Tipo da recorrência",
          children: [
            ["despesa", "Despesa fixa"],
            ["receita", "Receita fixa"]
          ].map(([value, label]) => /* @__PURE__ */ jsx_runtime2.jsx("button", {
            type: "button",
            "aria-pressed": type === value,
            disabled: Boolean(item),
            onClick: () => setType(value),
            className: "rounded-xl px-2 py-2 text-sm font-bold disabled:opacity-60",
            style: {
              background: type === value ? "var(--accent)" : "transparent",
              color: type === value ? "var(--on-accent)" : "var(--dim)"
            },
            children: label
          }, value))
        }),
        item && /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "-mt-2 text-xs text-[var(--dim)]",
          children: "O tipo não muda na edição; para trocar, encerre esta e crie outra."
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Descrição",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            ...FIELDS.saveRecurrence.description,
            "aria-label": "Descrição da recorrência",
            className: inputCls,
            value: description,
            onChange: (e) => setDescription(e.target.value),
            placeholder: "Internet, aluguel, DAS, salário…"
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "grid grid-cols-2 gap-3",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: "Valor mensal (R$)",
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": "Valor mensal em reais",
                className: inputCls,
                inputMode: "decimal",
                value: amount,
                onChange: (e) => setAmount(e.target.value),
                placeholder: "0,00"
              })
            }),
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: "Dia do vencimento",
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                ...FIELDS.saveRecurrence.dueDay,
                "aria-label": "Dia do vencimento",
                className: inputCls,
                inputMode: "numeric",
                value: dueDay,
                onChange: (e) => setDueDay(e.target.value)
              })
            })
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Pessoa",
          children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
            "aria-label": "Pessoa da recorrência",
            className: inputCls,
            value: personId,
            onChange: (e) => setPersonId(e.target.value),
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("option", {
                value: "",
                children: "Sem pessoa"
              }),
              state.people.filter((person) => !person.archived || person.id === personId).map((person) => /* @__PURE__ */ jsx_runtime2.jsx("option", {
                value: person.id,
                children: person.name
              }, person.id))
            ]
          })
        }),
        type === "despesa" && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
          children: [
            /* @__PURE__ */ jsx_runtime2.jsxs("div", {
              className: "grid grid-cols-2 gap-3",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                  label: "Categoria",
                  children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                    "aria-label": "Categoria da recorrência",
                    className: inputCls,
                    value: categoryId,
                    onChange: (e) => {
                      setCategoryId(e.target.value);
                      setSubcategoryId("");
                    },
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("option", {
                        value: "",
                        children: "Sem categoria"
                      }),
                      state.categories.filter((c) => !c.archived || c.id === categoryId).map((category) => /* @__PURE__ */ jsx_runtime2.jsx("option", {
                        value: category.id,
                        children: category.name
                      }, category.id))
                    ]
                  })
                }),
                /* @__PURE__ */ jsx_runtime2.jsx(Field, {
                  label: "Subcategoria",
                  children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
                    "aria-label": "Subcategoria da recorrência",
                    className: inputCls,
                    value: subcategoryId,
                    onChange: (e) => setSubcategoryId(e.target.value),
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("option", {
                        value: "",
                        children: "Sem subcategoria"
                      }),
                      state.subcategories.filter((sub) => sub.categoryId === categoryId && (!sub.archived || sub.id === subcategoryId)).map((sub) => /* @__PURE__ */ jsx_runtime2.jsx("option", {
                        value: sub.id,
                        children: sub.name
                      }, sub.id))
                    ]
                  })
                })
              ]
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("div", {
              className: "grid grid-cols-2 gap-1 rounded-2xl bg-[var(--surface-2)] p-1",
              role: "group",
              "aria-label": "Forma de pagamento da recorrência",
              children: [
                ["conta", "Conta (Pix/débito)"],
                ["cartao", "Cartão de crédito"]
              ].map(([value, label]) => /* @__PURE__ */ jsx_runtime2.jsx("button", {
                type: "button",
                "aria-pressed": method === value,
                onClick: () => setMethod(value),
                className: "rounded-xl px-2 py-2 text-sm font-bold",
                style: {
                  background: method === value ? "var(--accent)" : "transparent",
                  color: method === value ? "var(--on-accent)" : "var(--dim)"
                },
                children: label
              }, value))
            })
          ]
        }),
        type === "receita" || method === "conta" ? /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: type === "receita" ? "Conta que recebe" : "Conta que paga",
          children: /* @__PURE__ */ jsx_runtime2.jsx("select", {
            "aria-label": "Conta da recorrência",
            className: inputCls,
            value: accountId,
            onChange: (e) => setAccountId(e.target.value),
            children: state.accounts.filter((a) => !a.archived || a.id === accountId).map((account) => /* @__PURE__ */ jsx_runtime2.jsx("option", {
              value: account.id,
              children: account.name
            }, account.id))
          })
        }) : /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Cartão",
          children: /* @__PURE__ */ jsx_runtime2.jsx("select", {
            "aria-label": "Cartão da recorrência",
            className: inputCls,
            value: cardId,
            onChange: (e) => setCardId(e.target.value),
            children: state.cards.filter((c) => !c.archived || c.id === cardId).map((card) => /* @__PURE__ */ jsx_runtime2.jsxs("option", {
              value: card.id,
              children: [
                card.name,
                " (fecha dia ",
                card.closingDay,
                ")"
              ]
            }, card.id))
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "grid grid-cols-2 gap-3",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: "Início",
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": "Data de início da recorrência",
                className: inputCls,
                type: "date",
                value: startDate,
                onChange: (e) => setStartDate(e.target.value)
              })
            }),
            /* @__PURE__ */ jsx_runtime2.jsx(Field, {
              label: "Fim (opcional)",
              children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
                "aria-label": "Data de fim da recorrência",
                className: inputCls,
                type: "date",
                value: endDate,
                disabled: !hasEnd,
                onChange: (e) => setEndDate(e.target.value)
              })
            })
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("label", {
          className: "flex items-center gap-2.5 text-sm font-semibold",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("input", {
              type: "checkbox",
              "aria-label": "Recorrência tem data de fim",
              checked: hasEnd,
              onChange: (e) => setHasEnd(e.target.checked),
              className: "h-5 w-5"
            }),
            "Tem data de fim (sem marcar = até pausar/encerrar)"
          ]
        }),
        item && /* @__PURE__ */ jsx_runtime2.jsxs("fieldset", {
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("legend", {
              className: "mb-1 text-sm font-semibold",
              children: "A edição vale para…"
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("div", {
              className: "space-y-2",
              children: [
                [
                  "proximas",
                  "Da próxima ocorrência em diante (padrão)",
                  "Passado e ocorrência já liquidada não mudam."
                ],
                [
                  "pendentes",
                  "Todas as ocorrências pendentes",
                  "Inclui a deste mês ainda não liquidada; liquidada não muda."
                ]
              ].map(([value, label, detail]) => /* @__PURE__ */ jsx_runtime2.jsxs("label", {
                className: "flex items-start gap-2.5 rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsx("input", {
                    type: "radio",
                    name: "applyScope",
                    "aria-label": label,
                    checked: applyScope === value,
                    onChange: () => setApplyScope(value),
                    className: "mt-0.5 h-5 w-5 shrink-0"
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                    children: [
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "font-semibold",
                        children: label
                      }),
                      /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "block text-xs text-[var(--dim)]",
                        children: detail
                      })
                    ]
                  })
                ]
              }, value))
            })
          ]
        }),
        preview.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm leading-relaxed text-[var(--dim)]",
          children: [
            "Prévia: ",
            preview.length,
            " ocorrência(s) materializada(s) num horizonte de 12 meses",
            next ? `, próxima em ${formatDateBR(next.date)}` : "",
            ". Dia",
            " ",
            dayNumber,
            " em mês curto cai no último dia e volta ao original no mês seguinte."
          ]
        }),
        error && /* @__PURE__ */ jsx_runtime2.jsx("p", {
          role: "alert",
          className: "text-sm font-semibold text-[var(--expense)]",
          children: error
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(FormButtons, {
          busy,
          submitLabel: item ? "Salvar recorrência" : "Criar recorrência",
          onClose
        })
      ]
    })
  });
}
function GoalsScreen({
  state,
  busy,
  run,
  onEdit,
  onMove
}) {
  const [expanded, setExpanded] = import_react.useState(null);
  const today = todayLocalISO();
  const active = state.goals.filter((goal) => !goal.archived);
  const archived = state.goals.filter((goal) => goal.archived);
  if (state.goals.length === 0)
    return null;
  const goalCard = (goal) => {
    const progress = goalProgress(goal, state.goalMovements, today);
    const movements = state.goalMovements.filter((movement) => movement.goalId === goal.id).slice().sort((a, b) => b.date.localeCompare(a.date));
    const isExpanded = expanded === goal.id;
    const detail = [
      goal.deadline ? `prazo ${formatDateBR(goal.deadline)}` : "",
      progress.monthlyNeededCents !== null ? `guardar ${formatBRL(progress.monthlyNeededCents)}/mês` : "",
      goal.accountId ? `em ${nameOf(state.accounts, goal.accountId)}` : ""
    ].filter(Boolean).join(" · ");
    return /* @__PURE__ */ jsx_runtime2.jsxs("article", {
      className: "rounded-[20px] bg-[var(--surface)] px-4 py-3",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "flex items-center justify-between gap-3",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsxs("h3", {
              className: "flex min-w-0 items-center gap-2 font-bold",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsx("span", {
                  className: "h-2.5 w-2.5 shrink-0 rounded-full",
                  style: { background: goal.color }
                }),
                /* @__PURE__ */ jsx_runtime2.jsx("span", {
                  className: "truncate",
                  children: goal.name
                }),
                goal.archived && /* @__PURE__ */ jsx_runtime2.jsx(ArchivedBadge, {}),
                progress.reached && /* @__PURE__ */ jsx_runtime2.jsx("span", {
                  className: "shrink-0 whitespace-nowrap rounded-full bg-[#34d39926] px-2 py-0.5 text-[11px] font-bold text-[var(--income)]",
                  children: "meta atingida"
                })
              ]
            }),
            /* @__PURE__ */ jsx_runtime2.jsxs("span", {
              className: "money shrink-0 whitespace-nowrap font-bold",
              children: [
                formatBRL(progress.savedCents),
                /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                  className: "text-xs font-medium text-[var(--dim)]",
                  children: [
                    " ",
                    "de ",
                    formatBRL(goal.targetCents)
                  ]
                })
              ]
            })
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "mt-2.5 flex items-center gap-2",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("div", {
              className: "h-2 min-w-0 flex-1 overflow-hidden rounded-full bg-[var(--surface-2)]",
              role: "img",
              "aria-label": `Meta ${goal.name}: ${Math.round(progress.percent)}% guardado`,
              children: /* @__PURE__ */ jsx_runtime2.jsx("div", {
                className: "h-full rounded-full",
                style: {
                  width: `${Math.min(100, Math.max(0, progress.percent))}%`,
                  background: goal.color
                }
              })
            }),
            /* @__PURE__ */ jsx_runtime2.jsxs("span", {
              className: "money w-10 shrink-0 text-right text-xs font-bold text-[var(--dim)]",
              children: [
                Math.round(progress.percent),
                "%"
              ]
            })
          ]
        }),
        detail && /* @__PURE__ */ jsx_runtime2.jsx("p", {
          className: "mt-1.5 truncate text-xs text-[var(--dim)]",
          children: detail
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("div", {
          className: "mt-2.5 flex gap-1.5",
          children: [
            !goal.archived && /* @__PURE__ */ jsx_runtime2.jsxs("button", {
              type: "button",
              "aria-label": `Guardar valor em ${goal.name}`,
              onClick: () => onMove(goal, "guardar"),
              className: "flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-[var(--accent)] px-2 text-[13px] font-bold text-[var(--on-accent)]",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsx(PiggyBank, {
                  size: 14
                }),
                " Guardar"
              ]
            }),
            /* @__PURE__ */ jsx_runtime2.jsx("button", {
              type: "button",
              "aria-label": `Retirar valor de ${goal.name}`,
              disabled: progress.savedCents <= 0,
              onClick: () => onMove(goal, "retirar"),
              className: "flex-1 whitespace-nowrap rounded-full bg-[var(--surface-2)] px-2 text-[13px] font-bold text-[var(--accent)] disabled:opacity-40",
              children: "Retirar"
            }),
            /* @__PURE__ */ jsx_runtime2.jsxs("button", {
              type: "button",
              "aria-label": `Editar meta ${goal.name}`,
              onClick: () => onEdit(goal),
              className: "flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-[var(--surface-2)] px-2 text-[13px] font-bold text-[var(--dim)]",
              children: [
                /* @__PURE__ */ jsx_runtime2.jsx(Pencil, {
                  size: 14
                }),
                " Editar"
              ]
            }),
            /* @__PURE__ */ jsx_runtime2.jsxs("button", {
              type: "button",
              disabled: busy,
              "aria-label": `${goal.archived ? "Desarquivar" : "Arquivar"} meta ${goal.name}`,
              onClick: () => run(() => api.setArchived({
                kind: "goal",
                id: goal.id,
                archived: !goal.archived
              })),
              className: "flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-[var(--surface-2)] px-2 text-[13px] font-bold text-[var(--dim)]",
              children: [
                goal.archived ? /* @__PURE__ */ jsx_runtime2.jsx(ArchiveRestore, {
                  size: 14
                }) : /* @__PURE__ */ jsx_runtime2.jsx(Archive, {
                  size: 14
                }),
                goal.archived ? "Desarquivar" : "Arquivar"
              ]
            })
          ]
        }),
        movements.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("button", {
              type: "button",
              "aria-expanded": isExpanded,
              onClick: () => setExpanded(isExpanded ? null : goal.id),
              className: "mt-3 text-sm font-semibold text-[var(--accent)]",
              children: isExpanded ? "Esconder movimentos" : `Histórico de movimentos (${movements.length})`
            }),
            isExpanded && /* @__PURE__ */ jsx_runtime2.jsx("ul", {
              className: "mt-2 space-y-1.5",
              children: movements.map((movement) => /* @__PURE__ */ jsx_runtime2.jsxs("li", {
                className: "flex items-center justify-between gap-3 rounded-xl bg-[var(--surface-2)] px-3 py-2 text-sm",
                children: [
                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                    children: [
                      movement.kind === "guardar" ? "Guardado" : "Retirado",
                      " ·",
                      " ",
                      formatDateBR(movement.date),
                      movement.note ? /* @__PURE__ */ jsx_runtime2.jsx("span", {
                        className: "block text-xs text-[var(--dim)]",
                        children: movement.note
                      }) : null
                    ]
                  }),
                  /* @__PURE__ */ jsx_runtime2.jsxs("span", {
                    className: "money font-bold",
                    style: {
                      color: movement.kind === "guardar" ? "var(--income)" : "var(--expense)"
                    },
                    children: [
                      movement.kind === "guardar" ? "+" : "−",
                      formatBRL(movement.amountCents)
                    ]
                  })
                ]
              }, movement.id))
            })
          ]
        })
      ]
    }, goal.id);
  };
  return /* @__PURE__ */ jsx_runtime2.jsxs("section", {
    id: "metas-inicio",
    className: "scroll-mt-4",
    children: [
      /* @__PURE__ */ jsx_runtime2.jsxs("h2", {
        className: "mb-2 flex items-center gap-1.5 px-0.5 text-base font-bold",
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx(Target, {
            size: 17,
            className: "text-[var(--accent)]"
          }),
          " Metas e reservas"
        ]
      }),
      /* @__PURE__ */ jsx_runtime2.jsx("div", {
        className: "space-y-2",
        children: active.map(goalCard)
      }),
      archived.length > 0 && /* @__PURE__ */ jsx_runtime2.jsxs(jsx_runtime2.Fragment, {
        children: [
          /* @__PURE__ */ jsx_runtime2.jsx("h3", {
            className: "mb-2 mt-4 px-0.5 text-sm font-bold",
            children: "Arquivadas"
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("div", {
            className: "space-y-2",
            children: archived.map(goalCard)
          }),
          /* @__PURE__ */ jsx_runtime2.jsx("p", {
            className: "px-1 text-xs text-[var(--dim)]",
            children: "Meta arquivada com dinheiro dentro continua reservando até você retirar o valor."
          })
        ]
      })
    ]
  });
}
function GoalForm({
  state,
  item,
  busy,
  onClose,
  onSubmit
}) {
  const [name, setName] = import_react.useState(item?.name ?? "");
  const [target, setTarget] = import_react.useState(item ? centsToInput(item.targetCents) : "");
  const [hasDeadline, setHasDeadline] = import_react.useState(Boolean(item?.deadline));
  const [deadline, setDeadline] = import_react.useState(item?.deadline ?? "");
  const [accountId, setAccountId] = import_react.useState(item?.accountId ?? "");
  const [color, setColor] = import_react.useState(item?.color ?? COLORS[1] ?? "#34d399");
  const [error, setError] = import_react.useState("");
  const submit = (event) => {
    event.preventDefault();
    const cents = parseBRLToCents(target);
    if (!name.trim()) {
      setError("Informe o nome da meta.");
      return;
    }
    if (cents === null || cents <= 0) {
      setError("Informe o valor alvo, como 6.000,00.");
      return;
    }
    if (hasDeadline && !deadline) {
      setError("Informe o prazo ou desmarque a opção.");
      return;
    }
    setError("");
    onSubmit({
      id: item?.id ?? null,
      name: name.trim(),
      targetCents: cents,
      deadline: hasDeadline ? deadline : null,
      accountId: accountId || null,
      color
    });
  };
  return /* @__PURE__ */ jsx_runtime2.jsx(Modal, {
    title: item ? "Editar meta" : "Nova meta",
    onClose,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("form", {
      onSubmit: submit,
      className: "space-y-4",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Nome",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            ...FIELDS.saveGoal.name,
            "aria-label": "Nome da meta",
            className: inputCls,
            value: name,
            onChange: (e) => setName(e.target.value),
            placeholder: "Reserva de emergência, viagem…"
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Valor alvo (R$)",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            "aria-label": "Valor alvo em reais",
            className: inputCls,
            inputMode: "decimal",
            value: target,
            onChange: (e) => setTarget(e.target.value),
            placeholder: "0,00"
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsxs("label", {
          className: "flex items-center gap-2.5 text-sm font-semibold",
          children: [
            /* @__PURE__ */ jsx_runtime2.jsx("input", {
              type: "checkbox",
              "aria-label": "Meta tem prazo",
              checked: hasDeadline,
              onChange: (e) => setHasDeadline(e.target.checked),
              className: "h-5 w-5"
            }),
            "Tem prazo (mostra quanto guardar por mês)"
          ]
        }),
        hasDeadline && /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Prazo",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            "aria-label": "Prazo da meta",
            className: inputCls,
            type: "date",
            value: deadline,
            onChange: (e) => setDeadline(e.target.value)
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Conta vinculada (opcional)",
          children: /* @__PURE__ */ jsx_runtime2.jsxs("select", {
            "aria-label": "Conta vinculada da meta",
            className: inputCls,
            value: accountId,
            onChange: (e) => setAccountId(e.target.value),
            children: [
              /* @__PURE__ */ jsx_runtime2.jsx("option", {
                value: "",
                children: "Sem conta vinculada"
              }),
              state.accounts.filter((a) => !a.archived || a.id === accountId).map((account) => /* @__PURE__ */ jsx_runtime2.jsx("option", {
                value: account.id,
                children: account.name
              }, account.id))
            ]
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(ColorPicker, {
          value: color,
          onChange: setColor
        }),
        error && /* @__PURE__ */ jsx_runtime2.jsx("p", {
          role: "alert",
          className: "text-sm font-semibold text-[var(--expense)]",
          children: error
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(FormButtons, {
          busy,
          submitLabel: item ? "Salvar meta" : "Criar meta",
          onClose
        })
      ]
    })
  });
}
function GoalMovementForm({
  state,
  goal,
  kind,
  busy,
  onClose,
  onSubmit
}) {
  const [amount, setAmount] = import_react.useState("");
  const [date, setDate] = import_react.useState(todayLocalISO());
  const [note, setNote] = import_react.useState("");
  const [error, setError] = import_react.useState("");
  const saved = goalSavedCents(goal.id, state.goalMovements);
  const realTotal = state.accounts.filter((a) => !a.archived).reduce((sum, account) => sum + accountRealBalance(account, state.transactions, state.invoicePayments), 0);
  const free = realTotal - totalReservedCents(state.goals, state.goalMovements);
  const linkedAccount = goal.accountId ? state.accounts.find((a) => a.id === goal.accountId) : undefined;
  const accountFree = linkedAccount ? accountRealBalance(linkedAccount, state.transactions, state.invoicePayments) - reservedInAccountCents(linkedAccount.id, state.goals, state.goalMovements) : null;
  const limit = kind === "retirar" ? saved : accountFree !== null ? Math.min(free, accountFree) : free;
  const submit = (event) => {
    event.preventDefault();
    const cents = parseBRLToCents(amount);
    if (cents === null || cents <= 0) {
      setError("Informe o valor, como 500,00.");
      return;
    }
    if (cents > limit) {
      setError(kind === "retirar" ? `Não dá para retirar ${formatBRL(cents)}: guardado é ${formatBRL(saved)}.` : `Não dá para guardar ${formatBRL(cents)}: o disponível é ${formatBRL(limit)}.`);
      return;
    }
    if (!date) {
      setError("Informe a data.");
      return;
    }
    setError("");
    onSubmit({
      goalId: goal.id,
      kind,
      amountCents: cents,
      date,
      note: note.trim() || null
    });
  };
  return /* @__PURE__ */ jsx_runtime2.jsx(Modal, {
    title: `${kind === "guardar" ? "Guardar em" : "Retirar de"} “${goal.name}”`,
    onClose,
    children: /* @__PURE__ */ jsx_runtime2.jsxs("form", {
      onSubmit: submit,
      className: "space-y-4",
      children: [
        /* @__PURE__ */ jsx_runtime2.jsxs("p", {
          className: "rounded-[20px] bg-[var(--surface-2)] px-4 py-3 text-sm leading-relaxed text-[var(--dim)]",
          children: [
            "Guardado:",
            " ",
            /* @__PURE__ */ jsx_runtime2.jsx("strong", {
              className: "money text-[var(--text)]",
              children: formatBRL(saved)
            }),
            " ",
            "de ",
            formatBRL(goal.targetCents),
            " · disponível:",
            " ",
            /* @__PURE__ */ jsx_runtime2.jsx("strong", {
              className: "money text-[var(--text)]",
              children: formatBRL(free)
            }),
            linkedAccount && accountFree !== null ? ` · disponível em ${linkedAccount.name}: ${formatBRL(accountFree)}` : "",
            ". ",
            kind === "guardar" ? "Guardar" : "Retirar",
            " não é despesa nem receita: resultado e orçamento não mudam."
          ]
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Valor (R$)",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            "aria-label": "Valor do movimento em reais",
            className: inputCls,
            inputMode: "decimal",
            value: amount,
            onChange: (e) => setAmount(e.target.value),
            placeholder: "0,00"
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsx("button", {
          type: "button",
          disabled: limit <= 0,
          onClick: () => setAmount(centsToInput(limit)),
          className: "text-sm font-semibold text-[var(--accent)] disabled:opacity-40",
          children: kind === "retirar" ? `Retirar tudo (${formatBRL(limit)})` : `Guardar todo o disponível (${formatBRL(limit)})`
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Data",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            "aria-label": "Data do movimento",
            className: inputCls,
            type: "date",
            value: date,
            onChange: (e) => setDate(e.target.value)
          })
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(Field, {
          label: "Observação (opcional)",
          children: /* @__PURE__ */ jsx_runtime2.jsx("input", {
            ...FIELDS.saveGoalMovement.note,
            "aria-label": "Observação do movimento",
            className: inputCls,
            value: note,
            onChange: (e) => setNote(e.target.value),
            placeholder: "Salário, 13º, conserto do carro…"
          })
        }),
        error && /* @__PURE__ */ jsx_runtime2.jsx("p", {
          role: "alert",
          className: "text-sm font-semibold text-[var(--expense)]",
          children: error
        }),
        /* @__PURE__ */ jsx_runtime2.jsx(FormButtons, {
          busy,
          submitLabel: kind === "guardar" ? "Guardar" : "Retirar",
          onClose
        })
      ]
    })
  });
}

// src/atualizacao.ts
var CHAVE_RECARGA = "financas-v2:recarga-por-atualizacao";
var INTERVALO_MINIMO_CHECAGEM_MS = 1e4;
var JANELA_ANTI_LOOP_MS = 60000;
var INTERVALO_CHECAGEM_PERIODICA_MS = 60 * 60 * 1000;
function registrarAtualizacaoAutomatica() {
  if (!("serviceWorker" in navigator))
    return;
  const tinhaControlador = Boolean(navigator.serviceWorker.controller);
  let recarregando = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!tinhaControlador || recarregando)
      return;
    try {
      const ultima = Number(sessionStorage.getItem(CHAVE_RECARGA) ?? 0);
      if (Date.now() - ultima < JANELA_ANTI_LOOP_MS)
        return;
      sessionStorage.setItem(CHAVE_RECARGA, String(Date.now()));
    } catch {}
    recarregando = true;
    window.location.reload();
  });
  const registrar = async () => {
    let registro;
    try {
      registro = await navigator.serviceWorker.register("./sw.js", {
        updateViaCache: "none"
      });
    } catch {
      return;
    }
    let ultimaChecagem = 0;
    const verificar = () => {
      const agora = Date.now();
      if (agora - ultimaChecagem < INTERVALO_MINIMO_CHECAGEM_MS)
        return;
      ultimaChecagem = agora;
      registro.update().catch(() => {
        return;
      });
    };
    verificar();
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible")
        verificar();
    });
    window.addEventListener("focus", verificar);
    window.addEventListener("online", verificar);
    window.setInterval(verificar, INTERVALO_CHECAGEM_PERIODICA_MS);
    if (registro.waiting) {
      registro.waiting.postMessage({ type: "SKIP_WAITING" });
    }
    registro.addEventListener("updatefound", () => {
      const novo = registro.installing;
      if (!novo)
        return;
      novo.addEventListener("statechange", () => {
        if (novo.state === "installed" && navigator.serviceWorker.controller) {
          novo.postMessage({ type: "SKIP_WAITING" });
        }
      });
    });
  };
  if (document.readyState === "complete") {
    registrar();
  } else {
    window.addEventListener("load", () => void registrar(), { once: true });
  }
}

// src/main.tsx
var jsx_runtime3 = __toESM(require_jsx_runtime());
var queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false }
  }
});
if (navigator.storage?.persist) {
  navigator.storage.persist().catch(() => {
    return;
  });
}
registrarAtualizacaoAutomatica();
var rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("missing root element");
}
import_client.createRoot(rootElement).render(/* @__PURE__ */ jsx_runtime3.jsx(import_react2.StrictMode, {
  children: /* @__PURE__ */ jsx_runtime3.jsx(QueryClientProvider, {
    client: queryClient,
    children: /* @__PURE__ */ jsx_runtime3.jsx(App, {})
  })
}));
