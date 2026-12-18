"use strict";
var Shogiground = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __objRest = (source, exclude) => {
    var target = {};
    for (var prop in source)
      if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
        target[prop] = source[prop];
    if (source != null && __getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(source)) {
        if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
          target[prop] = source[prop];
      }
    return target;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/index.ts
  var index_exports = {};
  __export(index_exports, {
    default: () => index_default
  });

  // src/constants.ts
  var colors = ["sente", "gote"];
  var files = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16"
  ];
  var ranks = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f",
    "g",
    "h",
    "i",
    "j",
    "k",
    "l",
    "m",
    "n",
    "o",
    "p"
  ];
  var allKeys = Array.prototype.concat(
    ...ranks.map((r) => files.map((f) => f + r))
  );

  // src/util.ts
  var pos2key = (pos) => allKeys[pos[0] + 16 * pos[1]];
  var key2pos = (k) => {
    if (k.length > 2) return [k.charCodeAt(1) - 39, k.charCodeAt(2) - 97];
    else return [k.charCodeAt(0) - 49, k.charCodeAt(1) - 97];
  };
  function memo(f) {
    let v;
    const ret = () => {
      if (v === void 0) v = f();
      return v;
    };
    ret.clear = () => {
      v = void 0;
    };
    return ret;
  }
  function callUserFunction(f, ...args) {
    if (f) setTimeout(() => f(...args), 1);
  }
  var opposite = (c) => c === "sente" ? "gote" : "sente";
  var sentePov = (o) => o === "sente";
  var distanceSq = (pos1, pos2) => {
    const dx = pos1[0] - pos2[0];
    const dy = pos1[1] - pos2[1];
    return dx * dx + dy * dy;
  };
  function isKey(value) {
    return typeof value === "string";
  }
  var samePiece = (p1, p2) => p1.role === p2.role && p1.color === p2.color;
  var posToTranslateBase = (pos, dims, asSente, xFactor, yFactor) => [
    (asSente ? dims.files - 1 - pos[0] : pos[0]) * xFactor,
    (asSente ? pos[1] : dims.ranks - 1 - pos[1]) * yFactor
  ];
  var posToTranslateAbs = (dims, bounds) => {
    const xFactor = bounds.width / dims.files;
    const yFactor = bounds.height / dims.ranks;
    return (pos, asSente) => posToTranslateBase(pos, dims, asSente, xFactor, yFactor);
  };
  var posToTranslateRel = (dims) => (pos, asSente) => posToTranslateBase(pos, dims, asSente, 100, 100);
  var translateAbs = (el, pos, scale) => {
    el.style.transform = `translate(${pos[0]}px,${pos[1]}px) scale(${scale})`;
  };
  var translateRel = (el, percents, scaleFactor, scale) => {
    el.style.transform = `translate(${percents[0] * scaleFactor}%,${percents[1] * scaleFactor}%) scale(${scale || scaleFactor})`;
  };
  var setDisplay = (el, v) => {
    el.style.display = v ? "" : "none";
  };
  var isMouseEvent = (e) => {
    return !!e.clientX || e.clientX === 0;
  };
  var eventPosition = (e) => {
    var _a;
    if (isMouseEvent(e)) return [e.clientX, e.clientY];
    if ((_a = e.targetTouches) == null ? void 0 : _a[0]) return [e.targetTouches[0].clientX, e.targetTouches[0].clientY];
    return;
  };
  var isRightButton = (e) => e.buttons === 2 || e.button === 2;
  var isMiddleButton = (e) => e.buttons === 4 || e.button === 1;
  var createEl = (tagName, className) => {
    const el = document.createElement(tagName);
    if (className) el.className = className;
    return el;
  };
  function pieceNameOf(piece) {
    return `${piece.color} ${piece.role}`;
  }
  function parsePieceName(pieceName) {
    const splitted = pieceName.split(" ", 2);
    return { color: splitted[0], role: splitted[1] };
  }
  function isPieceNode(el) {
    return el.tagName === "PIECE";
  }
  function isSquareNode(el) {
    return el.tagName === "SQ";
  }
  function computeSquareCenter(key, asSente, dims, bounds) {
    const pos = key2pos(key);
    if (asSente) {
      pos[0] = dims.files - 1 - pos[0];
      pos[1] = dims.ranks - 1 - pos[1];
    }
    return [
      bounds.left + bounds.width * pos[0] / dims.files + bounds.width / (dims.files * 2),
      bounds.top + bounds.height * (dims.ranks - 1 - pos[1]) / dims.ranks + bounds.height / (dims.ranks * 2)
    ];
  }
  function domSquareIndexOfKey(key, asSente, dims) {
    const pos = key2pos(key);
    let index = dims.files - 1 - pos[0] + pos[1] * dims.files;
    if (!asSente) index = dims.files * dims.ranks - 1 - index;
    return index;
  }
  function isInsideRect(rect, pos) {
    return rect.left <= pos[0] && rect.top <= pos[1] && rect.left + rect.width > pos[0] && rect.top + rect.height > pos[1];
  }
  function isNearRect(rect, pos, r) {
    const [x, y] = pos;
    const closestX = Math.max(rect.left, Math.min(x, rect.right));
    const closestY = Math.max(rect.top, Math.min(y, rect.bottom));
    const dx = x - closestX;
    const dy = y - closestY;
    return dx * dx + dy * dy <= r * r;
  }
  function getKeyAtDomPos(pos, asSente, dims, bounds) {
    let file = Math.floor(dims.files * (pos[0] - bounds.left) / bounds.width);
    if (asSente) file = dims.files - 1 - file;
    let rank = Math.floor(dims.ranks * (pos[1] - bounds.top) / bounds.height);
    if (!asSente) rank = dims.ranks - 1 - rank;
    return file >= 0 && file < dims.files && rank >= 0 && rank < dims.ranks ? pos2key([file, rank]) : void 0;
  }
  function getHandPieceAtDomPos(pos, roles, bounds) {
    for (const color of colors) {
      for (const role of roles) {
        const piece = { color, role };
        const pieceRect = bounds.get(pieceNameOf(piece));
        if (pieceRect && isInsideRect(pieceRect, pos)) return piece;
      }
    }
    return;
  }
  function posOfOutsideEl(left, top, asSente, dims, boardBounds) {
    const sqW = boardBounds.width / dims.files;
    const sqH = boardBounds.height / dims.ranks;
    if (!sqW || !sqH) return;
    let xOff = (left - boardBounds.left) / sqW;
    if (asSente) xOff = dims.files - 1 - xOff;
    let yOff = (top - boardBounds.top) / sqH;
    if (!asSente) yOff = dims.ranks - 1 - yOff;
    return [xOff, yOff];
  }

  // src/anim.ts
  function shouldAnimate({ enabled, duration }) {
    return enabled && duration >= 70;
  }
  function anim(mutation, state) {
    return shouldAnimate(state.animation) ? animate(mutation, state) : render(mutation, state);
  }
  function render(mutation, state) {
    const result = mutation(state);
    state.dom.redraw();
    return result;
  }
  function makePiece(key, piece) {
    return {
      key,
      pos: key2pos(key),
      piece
    };
  }
  function closer(piece, pieces) {
    return pieces.sort((p1, p2) => {
      return distanceSq(piece.pos, p1.pos) - distanceSq(piece.pos, p2.pos);
    })[0];
  }
  function computePlan(prevPieces, prevHands, current) {
    const anims = /* @__PURE__ */ new Map();
    const fadings = /* @__PURE__ */ new Map();
    const promotions = /* @__PURE__ */ new Map();
    const missings = [];
    const news = [];
    const prePieces = /* @__PURE__ */ new Map();
    for (const [k, p] of prevPieces) {
      prePieces.set(k, makePiece(k, p));
    }
    for (const key of allKeys) {
      const curP = current.pieces.get(key);
      const preP = prePieces.get(key);
      if (curP) {
        if (preP) {
          if (!samePiece(curP, preP.piece)) {
            missings.push(preP);
            news.push(makePiece(key, curP));
          }
        } else news.push(makePiece(key, curP));
      } else if (preP) missings.push(preP);
    }
    if (current.animation.hands) {
      for (const color of colors) {
        const curH = current.hands.handMap.get(color);
        const preH = prevHands.get(color);
        if (preH && curH) {
          for (const [role, n] of preH) {
            const piece = { role, color };
            const curN = curH.get(role) || 0;
            if (curN < n) {
              const handPieceOffset = current.dom.bounds.hands.pieceBounds().get(pieceNameOf(piece));
              const bounds = current.dom.bounds.board.bounds();
              const outPos = handPieceOffset && bounds ? posOfOutsideEl(
                handPieceOffset.left,
                handPieceOffset.top,
                sentePov(current.orientation),
                current.dimensions,
                bounds
              ) : void 0;
              if (outPos) {
                for (let i = 0; i < Math.min(n - curN, news.length); i++)
                  missings.push({ pos: outPos, piece });
              }
            }
          }
        }
      }
    }
    for (const newP of news) {
      const preP = closer(
        newP,
        missings.filter((p) => {
          if (samePiece(newP.piece, p.piece)) return true;
          const pRole = current.promotion.promotesTo(p.piece.role);
          const pPiece = pRole && { color: p.piece.color, role: pRole };
          const nRole = current.promotion.promotesTo(newP.piece.role);
          const nPiece = nRole && { color: newP.piece.color, role: nRole };
          return !!pPiece && samePiece(newP.piece, pPiece) || !!nPiece && samePiece(nPiece, p.piece);
        })
      );
      if (preP) {
        const vector = [preP.pos[0] - newP.pos[0], preP.pos[1] - newP.pos[1]];
        anims.set(newP.key, vector.concat(vector));
        missings.splice(missings.indexOf(preP), 1);
        if (!samePiece(newP.piece, preP.piece) && newP.key) promotions.set(newP.key, preP.piece);
      }
    }
    for (const p of missings) {
      if (p.key) fadings.set(p.key, p.piece);
    }
    return {
      anims,
      fadings,
      promotions
    };
  }
  function step(state, now) {
    const cur = state.animation.current;
    if (cur === void 0) {
      if (!state.dom.destroyed) state.dom.redrawNow();
      return;
    }
    const rest = 1 - (now - cur.start) * cur.frequency;
    if (rest <= 0) {
      state.animation.current = void 0;
      state.dom.redrawNow();
    } else {
      const ease = easing(rest);
      for (const cfg of cur.plan.anims.values()) {
        cfg[2] = cfg[0] * ease;
        cfg[3] = cfg[1] * ease;
      }
      state.dom.redrawNow(true);
      requestAnimationFrame((now2 = performance.now()) => step(state, now2));
    }
  }
  function animate(mutation, state) {
    var _a;
    const prevPieces = new Map(state.pieces);
    const prevHands = /* @__PURE__ */ new Map([
      ["sente", new Map(state.hands.handMap.get("sente"))],
      ["gote", new Map(state.hands.handMap.get("gote"))]
    ]);
    const result = mutation(state);
    const plan = computePlan(prevPieces, prevHands, state);
    if (plan.anims.size || plan.fadings.size) {
      const alreadyRunning = ((_a = state.animation.current) == null ? void 0 : _a.start) !== void 0;
      state.animation.current = {
        start: performance.now(),
        frequency: 1 / Math.max(state.animation.duration, 1),
        plan
      };
      if (!alreadyRunning) step(state, performance.now());
    } else {
      state.dom.redraw();
    }
    return result;
  }
  function easing(t) {
    return t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1;
  }

  // src/hands.ts
  function numberInHand(s, piece) {
    var _a;
    return ((_a = s.hands.handMap.get(piece.color)) == null ? void 0 : _a.get(piece.role)) || 0;
  }
  function addToHand(s, piece, cnt = 1) {
    const hand = s.hands.handMap.get(piece.color);
    const role = (s.hands.roles.includes(piece.role) ? piece.role : s.promotion.unpromotesTo(piece.role)) || piece.role;
    if (hand && s.hands.roles.includes(role)) hand.set(role, (hand.get(role) || 0) + cnt);
  }
  function removeFromHand(s, piece, cnt = 1) {
    const hand = s.hands.handMap.get(piece.color);
    const role = (s.hands.roles.includes(piece.role) ? piece.role : s.promotion.unpromotesTo(piece.role)) || piece.role;
    const num = hand == null ? void 0 : hand.get(role);
    if (hand && num) hand.set(role, Math.max(num - cnt, 0));
  }
  function renderHand(s, handEl) {
    handEl.classList.toggle("promotion", !!s.promotion.current);
    let wrapEl = handEl.firstElementChild;
    while (wrapEl) {
      const pieceEl = wrapEl.firstElementChild;
      const piece = { role: pieceEl.sgRole, color: pieceEl.sgColor };
      const cursor = s.keyboard.current;
      wrapEl.classList.toggle(
        "keyboard-cursor",
        s.keyboard.enabled && !s.viewOnly && !s.promotion.current && !!cursor && !isKey(cursor) && samePiece(cursor, piece)
      );
      wrapEl.classList.toggle("keyboard-focused", s.keyboard.focused);
      const num = numberInHand(s, piece);
      const isSelected = !!s.selectedPiece && samePiece(piece, s.selectedPiece) && !s.droppable.spare;
      wrapEl.classList.toggle(
        "selected",
        (s.activeColor === "both" || s.activeColor === s.turnColor) && isSelected
      );
      wrapEl.classList.toggle(
        "preselected",
        s.activeColor !== "both" && s.activeColor !== s.turnColor && isSelected
      );
      wrapEl.classList.toggle(
        "last-dest",
        s.highlight.lastDests && !!s.lastPiece && samePiece(piece, s.lastPiece)
      );
      wrapEl.classList.toggle("drawing", !!s.drawable.piece && samePiece(s.drawable.piece, piece));
      wrapEl.classList.toggle(
        "current-pre",
        !!s.predroppable.current && samePiece(s.predroppable.current.piece, piece)
      );
      wrapEl.dataset.nb = num.toString();
      wrapEl = wrapEl.nextElementSibling;
    }
  }

  // src/board.ts
  function toggleOrientation(state) {
    state.orientation = opposite(state.orientation);
    unselect(state);
    state.animation.current = state.draggable.current = state.hovered = void 0;
  }
  function reset(state) {
    unselect(state);
    unsetPremove(state);
    unsetPredrop(state);
    state.animation.current = state.draggable.current = state.hovered = void 0;
  }
  function setPieces(state, pieces) {
    for (const [key, piece] of pieces) {
      if (piece) state.pieces.set(key, piece);
      else state.pieces.delete(key);
    }
    unselectMissingPiece(state);
    clearPreDests(state);
  }
  function setChecks(state, checksValue) {
    if (Array.isArray(checksValue)) {
      state.checks = checksValue;
    } else {
      if (checksValue === true) checksValue = state.turnColor;
      if (checksValue) {
        const checks = [];
        for (const [k, p] of state.pieces) {
          if (state.highlight.checkRoles.includes(p.role) && p.color === checksValue) checks.push(k);
        }
        state.checks = checks;
      } else state.checks = void 0;
    }
  }
  function setPremove(state, orig, dest, prom) {
    const piece = state.pieces.get(orig);
    if (!piece) return;
    unsetPredrop(state);
    state.premovable.current = { piece: __spreadValues({}, piece), orig, dest, prom };
    callUserFunction(state.premovable.events.set, orig, dest, prom);
  }
  function unsetPremove(state) {
    if (state.premovable.current) {
      state.premovable.current = void 0;
      callUserFunction(state.premovable.events.unset);
    }
  }
  function setPredrop(state, piece, key, prom) {
    unsetPremove(state);
    state.predroppable.current = { piece, key, prom };
    callUserFunction(state.predroppable.events.set, piece, key, prom);
  }
  function unsetPredrop(state) {
    if (state.predroppable.current) {
      state.predroppable.current = void 0;
      callUserFunction(state.predroppable.events.unset);
    }
  }
  function baseMove(state, orig, dest, prom) {
    const origPiece = state.pieces.get(orig);
    const destPiece = state.pieces.get(dest);
    if (orig === dest || !origPiece) return false;
    const captured = destPiece && destPiece.color !== origPiece.color ? destPiece : void 0;
    const promPiece = prom && promotePiece(state, origPiece);
    if (dest === state.selected || orig === state.selected) unselect(state);
    state.pieces.set(dest, promPiece || origPiece);
    state.pieces.delete(orig);
    clearPreDests(state);
    state.lastDests = [orig, dest];
    state.lastPiece = void 0;
    state.checks = void 0;
    callUserFunction(state.events.move, orig, dest, prom, captured);
    callUserFunction(state.events.change);
    return captured || true;
  }
  function baseDrop(state, piece, key, prom, spare = state.droppable.spare) {
    const pieceCount = numberInHand(state, piece);
    if (!pieceCount && !spare) return false;
    const promPiece = prom && promotePiece(state, piece);
    if (key === state.selected || !spare && pieceCount === 1 && state.selectedPiece && samePiece(state.selectedPiece, piece))
      unselect(state);
    state.pieces.set(key, promPiece || piece);
    clearPreDests(state);
    state.lastDests = [key];
    state.lastPiece = piece;
    state.checks = void 0;
    if (!spare) removeFromHand(state, piece);
    callUserFunction(state.events.drop, piece, key, prom);
    callUserFunction(state.events.change);
    return true;
  }
  function baseUserMove(state, orig, dest, prom) {
    const result = baseMove(state, orig, dest, prom);
    if (result) {
      state.movable.dests = void 0;
      state.droppable.dests = void 0;
      state.turnColor = opposite(state.turnColor);
      state.animation.current = void 0;
    }
    return result;
  }
  function baseUserDrop(state, piece, key, prom, spare) {
    const result = baseDrop(state, piece, key, prom, spare);
    if (result) {
      state.movable.dests = void 0;
      state.droppable.dests = void 0;
      state.turnColor = opposite(state.turnColor);
      state.animation.current = void 0;
    }
    return result;
  }
  function userDrop(state, piece, key, prom) {
    const realProm = prom || state.promotion.forceDropPromotion(piece, key);
    if (canDrop(state, piece, key)) {
      const result = baseUserDrop(state, piece, key, realProm, state.droppable.spare);
      if (result) {
        unselect(state);
        callUserFunction(state.droppable.events.after, piece, key, realProm, { premade: false });
        return true;
      }
    } else if (canPredrop(state, piece, key)) {
      setPredrop(state, piece, key, realProm);
      unselect(state);
      return true;
    }
    unselect(state);
    return false;
  }
  function userMove(state, orig, dest, prom) {
    const realProm = prom || state.promotion.forceMovePromotion(orig, dest);
    if (canMove(state, orig, dest)) {
      const result = baseUserMove(state, orig, dest, realProm);
      if (result) {
        unselect(state);
        const metadata = { premade: false };
        if (result !== true) metadata.captured = result;
        callUserFunction(state.movable.events.after, orig, dest, realProm, metadata);
        return true;
      }
    } else if (canPremove(state, orig, dest)) {
      setPremove(state, orig, dest, realProm);
      unselect(state);
      return true;
    }
    unselect(state);
    return false;
  }
  function basePromotionDialog(state, piece, key) {
    const promotedPiece = promotePiece(state, piece);
    if (state.viewOnly || state.promotion.current || !promotedPiece) return false;
    state.promotion.current = { piece, promotedPiece, key, dragged: !!state.draggable.current };
    state.hovered = key;
    return true;
  }
  function promotionDialogDrop(state, piece, key) {
    if (canDropPromote(state, piece, key) && (canDrop(state, piece, key) || canPredrop(state, piece, key))) {
      if (basePromotionDialog(state, piece, key)) {
        callUserFunction(state.promotion.events.initiated);
        return true;
      }
    }
    return false;
  }
  function promotionDialogMove(state, orig, dest) {
    if (canMovePromote(state, orig, dest) && (canMove(state, orig, dest) || canPremove(state, orig, dest))) {
      const piece = state.pieces.get(orig);
      if (piece && basePromotionDialog(state, piece, dest)) {
        callUserFunction(state.promotion.events.initiated);
        return true;
      }
    }
    return false;
  }
  function promotePiece(s, piece) {
    const promRole = s.promotion.promotesTo(piece.role);
    return promRole !== void 0 ? { color: piece.color, role: promRole } : void 0;
  }
  function deletePiece(state, key) {
    if (state.pieces.delete(key)) {
      clearPreDests(state);
      callUserFunction(state.events.change);
    }
  }
  function selectSquare(state, key, prom, force) {
    callUserFunction(state.events.select, key);
    if (!state.draggable.enabled && state.selected === key) {
      callUserFunction(state.events.unselect, key);
      unselect(state);
      return;
    }
    if (state.selectable.enabled || force || state.selectable.forceSpares && state.selectedPiece && state.droppable.spare) {
      if (state.selectedPiece && userDrop(state, state.selectedPiece, key, prom)) return;
      else if (state.selected && userMove(state, state.selected, key, prom)) return;
    }
    if ((state.selectable.enabled || state.draggable.enabled || force) && (isMovable(state, key) || isPremovable(state, key))) {
      setSelected(state, key);
    }
  }
  function selectPiece(state, piece, spare, force, api) {
    callUserFunction(state.events.pieceSelect, piece);
    if (state.selectable.addSparesToHand && state.droppable.spare && state.selectedPiece) {
      addToHand(state, { role: state.selectedPiece.role, color: piece.color });
      callUserFunction(state.events.change);
      unselect(state);
    } else if (!api && !state.draggable.enabled && state.selectedPiece && samePiece(state.selectedPiece, piece)) {
      callUserFunction(state.events.pieceUnselect, piece);
      unselect(state);
    } else if ((state.selectable.enabled || state.draggable.enabled || force) && (isDroppable(state, piece, !!spare) || isPredroppable(state, piece))) {
      setSelectedPiece(state, piece);
      state.droppable.spare = !!spare;
    } else {
      unselect(state);
    }
  }
  function setSelected(state, key) {
    unselect(state);
    state.selected = key;
  }
  function setSelectedPiece(state, piece) {
    unselect(state);
    state.selectedPiece = piece;
  }
  function clearPreDests(state) {
    state.premovable.dests = state.predroppable.dests = void 0;
  }
  function unselect(state) {
    state.selected = state.selectedPiece = void 0;
    state.droppable.spare = false;
    if (state.promotion.current) {
      state.promotion.current = state.hovered = void 0;
      callUserFunction(state.promotion.events.cancel);
    }
  }
  function unselectMissingPiece(state) {
    const piece = state.selected ? state.pieces.get(state.selected) : state.selectedPiece;
    if (state.promotion.current && (!piece || !samePiece(piece, state.promotion.current.piece)) || state.selected && !piece || state.selectedPiece && !state.droppable.spare && numberInHand(state, state.selectedPiece) <= 0)
      unselect(state);
  }
  function isMovable(state, orig) {
    const piece = state.pieces.get(orig);
    return !!piece && (state.activeColor === "both" || state.activeColor === piece.color && state.turnColor === piece.color);
  }
  function isDroppable(state, piece, spare) {
    return (spare || numberInHand(state, piece) > 0) && (state.activeColor === "both" || state.activeColor === piece.color && state.turnColor === piece.color);
  }
  function canMove(state, orig, dest) {
    var _a, _b;
    return orig !== dest && isMovable(state, orig) && (state.movable.free || !!((_b = (_a = state.movable.dests) == null ? void 0 : _a.get(orig)) == null ? void 0 : _b.includes(dest)));
  }
  function canDrop(state, piece, dest, spare = state.droppable.spare) {
    var _a, _b;
    return isDroppable(state, piece, spare) && (state.droppable.free || spare || !!((_b = (_a = state.droppable.dests) == null ? void 0 : _a.get(pieceNameOf(piece))) == null ? void 0 : _b.includes(dest)));
  }
  function canMovePromote(state, orig, dest) {
    const piece = state.pieces.get(orig);
    return !!piece && state.promotion.movePromotionDialog(orig, dest);
  }
  function canDropPromote(state, piece, key) {
    return !state.droppable.spare && state.promotion.dropPromotionDialog(piece, key);
  }
  function isPremovable(state, orig) {
    const piece = state.pieces.get(orig);
    return !!piece && state.premovable.enabled && state.activeColor === piece.color && state.turnColor !== piece.color;
  }
  function isPredroppable(state, piece) {
    return numberInHand(state, piece) > 0 && state.predroppable.enabled && state.activeColor === piece.color && state.turnColor !== piece.color;
  }
  function premoveDests(state, orig) {
    if (!isPremovable(state, orig) || !state.premovable.generate) return [];
    if (!state.premovable.dests) state.premovable.dests = /* @__PURE__ */ new Map();
    let dests = state.premovable.dests.get(orig);
    if (!dests) {
      dests = state.premovable.generate(orig, state.pieces);
      state.premovable.dests.set(orig, dests);
    }
    return dests;
  }
  function predropDests(state, piece) {
    if (!isPredroppable(state, piece) || !state.predroppable.generate) return [];
    if (!state.predroppable.dests) state.predroppable.dests = /* @__PURE__ */ new Map();
    const name = pieceNameOf(piece);
    let dests = state.predroppable.dests.get(name);
    if (!dests) {
      dests = state.predroppable.generate(piece, state.pieces);
      state.predroppable.dests.set(name, dests);
    }
    return dests;
  }
  function canPremove(state, orig, dest) {
    return orig !== dest && premoveDests(state, orig).includes(dest);
  }
  function canPredrop(state, piece, dest) {
    const destPiece = state.pieces.get(dest);
    return (!destPiece || destPiece.color !== state.activeColor) && predropDests(state, piece).includes(dest);
  }
  function isDraggable(state, piece, fromHand = false) {
    return state.draggable.enabled && (state.activeColor === "both" || state.activeColor === piece.color && (state.turnColor === piece.color || (fromHand ? state.predroppable.enabled : state.premovable.enabled)));
  }
  function playPremove(state) {
    const move3 = state.premovable.current;
    if (!move3) return false;
    const orig = move3.orig;
    const dest = move3.dest;
    const prom = move3.prom;
    let success = false;
    const piece = state.pieces.get(orig);
    if (piece && samePiece(piece, move3.piece) && canMove(state, orig, dest)) {
      const result = baseUserMove(state, orig, dest, prom);
      if (result) {
        const metadata = { premade: true };
        if (result !== true) metadata.captured = result;
        callUserFunction(state.movable.events.after, orig, dest, prom, metadata);
        success = true;
      }
    }
    unsetPremove(state);
    return success;
  }
  function playPredrop(state) {
    const drop = state.predroppable.current;
    if (!drop) return false;
    const piece = drop.piece;
    const key = drop.key;
    const prom = drop.prom;
    let success = false;
    if (canDrop(state, piece, key, false)) {
      if (baseUserDrop(state, piece, key, prom, false)) {
        callUserFunction(state.droppable.events.after, piece, key, prom, { premade: true });
        success = true;
      }
    }
    unsetPredrop(state);
    return success;
  }
  function cancelMoveOrDrop(state) {
    unsetPremove(state);
    unsetPredrop(state);
    unselect(state);
  }
  function stop(state) {
    state.activeColor = state.movable.dests = state.droppable.dests = state.draggable.current = state.animation.current = state.hovered = void 0;
    cancelMoveOrDrop(state);
  }

  // src/sfen.ts
  function inferDimensions(boardSfen) {
    const ranks2 = boardSfen.split(/[ _]/, 1)[0].split("/");
    const firstFile = ranks2[0].split("");
    let filesCnt = 0;
    let cnt = 0;
    for (const c of firstFile) {
      const nb = c.charCodeAt(0);
      if (nb < 58 && nb > 47) cnt = cnt * 10 + nb - 48;
      else if (c !== "+") {
        filesCnt += cnt + 1;
        cnt = 0;
      }
    }
    filesCnt += cnt;
    return { files: filesCnt, ranks: ranks2.length };
  }
  function sfenToBoard(sfen, dims, fromForsyth) {
    const sfenParser = fromForsyth || standardFromForsyth;
    const pieces = /* @__PURE__ */ new Map();
    let x = dims.files - 1;
    let y = 0;
    for (let i = 0; i < sfen.length; i++) {
      switch (sfen[i]) {
        case " ":
        case "_":
          return pieces;
        case "/":
          ++y;
          if (y > dims.ranks - 1) return pieces;
          x = dims.files - 1;
          break;
        default: {
          const nb1 = sfen[i].charCodeAt(0);
          const nb2 = sfen[i + 1] && sfen[i + 1].charCodeAt(0);
          if (nb1 < 58 && nb1 > 47) {
            if (nb2 && nb2 < 58 && nb2 > 47) {
              x -= (nb1 - 48) * 10 + (nb2 - 48);
              i++;
            } else x -= nb1 - 48;
          } else {
            const roleStr = sfen[i] === "+" && sfen.length > i + 1 ? `+${sfen[++i]}` : sfen[i];
            const role = sfenParser(roleStr);
            if (x >= 0 && role) {
              const color = roleStr === roleStr.toLowerCase() ? "gote" : "sente";
              pieces.set(pos2key([x, y]), {
                role,
                color
              });
            }
            --x;
          }
        }
      }
    }
    return pieces;
  }
  function boardToSfen(pieces, dims, toForsyth) {
    const sfenRenderer = toForsyth || standardToForsyth;
    const reversedFiles = files.slice(0, dims.files).reverse();
    return ranks.slice(0, dims.ranks).map(
      (y) => reversedFiles.map((x) => {
        const piece = pieces.get(x + y);
        const forsyth = piece && sfenRenderer(piece.role);
        if (forsyth) {
          return piece.color === "sente" ? forsyth.toUpperCase() : forsyth.toLowerCase();
        } else return "1";
      }).join("")
    ).join("/").replace(/1{2,}/g, (s) => s.length.toString());
  }
  function sfenToHands(sfen, fromForsyth) {
    const sfenParser = fromForsyth || standardFromForsyth;
    const sente = /* @__PURE__ */ new Map();
    const gote = /* @__PURE__ */ new Map();
    let tmpNum = 0;
    let num = 1;
    for (let i = 0; i < sfen.length; i++) {
      const nb = sfen[i].charCodeAt(0);
      if (nb < 58 && nb > 47) {
        tmpNum = tmpNum * 10 + nb - 48;
        num = tmpNum;
      } else {
        const roleStr = sfen[i] === "+" && sfen.length > i + 1 ? `+${sfen[++i]}` : sfen[i];
        const role = sfenParser(roleStr);
        if (role) {
          const color = roleStr === roleStr.toLowerCase() ? "gote" : "sente";
          if (color === "sente") sente.set(role, (sente.get(role) || 0) + num);
          else gote.set(role, (gote.get(role) || 0) + num);
        }
        tmpNum = 0;
        num = 1;
      }
    }
    return /* @__PURE__ */ new Map([
      ["sente", sente],
      ["gote", gote]
    ]);
  }
  function handsToSfen(hands, roles, toForsyth) {
    var _a, _b;
    const sfenRenderer = toForsyth || standardToForsyth;
    let senteHandStr = "";
    let goteHandStr = "";
    const orderedRoles = new Set(roles);
    for (const hand of hands.values()) {
      for (const [role, count] of hand) if (count > 0) orderedRoles.add(role);
    }
    for (const role of orderedRoles) {
      const forsyth = sfenRenderer(role);
      if (forsyth) {
        const senteCnt = (_a = hands.get("sente")) == null ? void 0 : _a.get(role);
        const goteCnt = (_b = hands.get("gote")) == null ? void 0 : _b.get(role);
        if (senteCnt) senteHandStr += senteCnt > 1 ? senteCnt.toString() + forsyth : forsyth;
        if (goteCnt) goteHandStr += goteCnt > 1 ? goteCnt.toString() + forsyth : forsyth;
      }
    }
    if (senteHandStr || goteHandStr) return senteHandStr.toUpperCase() + goteHandStr.toLowerCase();
    else return "-";
  }
  function standardFromForsyth(forsyth) {
    switch (forsyth.toLowerCase()) {
      case "p":
        return "pawn";
      case "l":
        return "lance";
      case "n":
        return "knight";
      case "s":
        return "silver";
      case "g":
        return "gold";
      case "b":
        return "bishop";
      case "r":
        return "rook";
      case "+p":
        return "tokin";
      case "+l":
        return "promotedlance";
      case "+n":
        return "promotedknight";
      case "+s":
        return "promotedsilver";
      case "+b":
        return "horse";
      case "+r":
        return "dragon";
      case "k":
        return "king";
      default:
        return;
    }
  }
  function standardToForsyth(role) {
    switch (role) {
      case "pawn":
        return "p";
      case "lance":
        return "l";
      case "knight":
        return "n";
      case "silver":
        return "s";
      case "gold":
        return "g";
      case "bishop":
        return "b";
      case "rook":
        return "r";
      case "tokin":
        return "+p";
      case "promotedlance":
        return "+l";
      case "promotedknight":
        return "+n";
      case "promotedsilver":
        return "+s";
      case "horse":
        return "+b";
      case "dragon":
        return "+r";
      case "king":
        return "k";
      default:
        return;
    }
  }

  // src/config.ts
  function applyAnimation(state, config) {
    if (config.animation) {
      deepMerge(state.animation, config.animation);
      if (!shouldAnimate(state.animation)) state.animation.current = void 0;
    }
  }
  function configure(state, config) {
    var _b;
    const _a = config, { sfen, lastPiece, selectedPiece, checks } = _a, options = __objRest(_a, ["sfen", "lastPiece", "selectedPiece", "checks"]);
    deepMerge(state, options);
    if ("lastPiece" in config) state.lastPiece = lastPiece;
    if ("selectedPiece" in config) state.selectedPiece = selectedPiece;
    const { shapes, autoShapes } = (_b = config.drawable) != null ? _b : {};
    if (shapes) state.drawable.shapes = shapes.slice();
    if (autoShapes) state.drawable.autoShapes = autoShapes.slice();
    if (sfen == null ? void 0 : sfen.board) {
      state.dimensions = inferDimensions(sfen.board);
      state.pieces = sfenToBoard(sfen.board, state.dimensions, state.forsyth.fromForsyth);
      if (!shapes) state.drawable.shapes = [];
    }
    if (sfen == null ? void 0 : sfen.hands) {
      state.hands.handMap = sfenToHands(sfen.hands, state.forsyth.fromForsyth);
    }
    if ((sfen == null ? void 0 : sfen.board) || (sfen == null ? void 0 : sfen.hands) || state.promotion.current) unselectMissingPiece(state);
    if ("checks" in config) setChecks(state, checks || false);
    clearPreDests(state);
    applyAnimation(state, config);
  }
  function deepMerge(base, extend) {
    for (const key in extend) {
      if (Object.prototype.hasOwnProperty.call(extend, key)) {
        if (Object.prototype.hasOwnProperty.call(base, key) && isPlainObject(base[key]) && isPlainObject(extend[key]))
          deepMerge(base[key], extend[key]);
        else base[key] = extend[key];
      }
    }
  }
  function isPlainObject(o) {
    if (typeof o !== "object" || o === null) return false;
    const proto = Object.getPrototypeOf(o);
    return proto === Object.prototype || proto === null;
  }

  // src/shapes.ts
  function createSVGElement(tagName) {
    return document.createElementNS("http://www.w3.org/2000/svg", tagName);
  }
  var outsideArrowHash = "outsideArrow";
  var defaultBrush = "primary";
  var markerPrefixes = /* @__PURE__ */ new WeakMap();
  var nextMarkerScope = 0;
  function getMarkerPrefix(svg) {
    let prefix = markerPrefixes.get(svg);
    if (!prefix) {
      prefix = `sg-arrowhead-${++nextMarkerScope}`;
      markerPrefixes.set(svg, prefix);
    }
    return prefix;
  }
  function markerId(prefix, brush) {
    return `${prefix}-${brush || defaultBrush}`;
  }
  function renderShapes(state, svg, customSvg, freePieces) {
    const d = state.drawable;
    const curD = d.current;
    const cur = (curD == null ? void 0 : curD.dest) ? curD : void 0;
    const outsideArrow = !!curD && !cur;
    const arrowDests = /* @__PURE__ */ new Map();
    const pieceMap = /* @__PURE__ */ new Map();
    const hashBounds = (piece) => {
      const bounds = state.dom.bounds.board.bounds();
      const pieceBounds = state.dom.bounds.hands.pieceBounds().get(pieceNameOf(piece));
      return bounds && pieceBounds ? [
        bounds.width,
        bounds.height,
        pieceBounds.left - bounds.left,
        pieceBounds.top - bounds.top,
        pieceBounds.width,
        pieceBounds.height
      ].join(":") : "";
    };
    for (const s of d.shapes.concat(d.autoShapes).concat(cur ? [cur] : [])) {
      const destName = isPiece(s.dest) ? pieceNameOf(s.dest) : s.dest;
      if (!samePieceOrKey(s.dest, s.orig))
        arrowDests.set(destName, (arrowDests.get(destName) || 0) + 1);
    }
    for (const s of d.shapes.concat(cur ? [cur] : []).concat(d.autoShapes)) {
      if (s.piece && !isPiece(s.orig)) pieceMap.set(s.orig, s);
    }
    const pieceShapes = [...pieceMap.values()].map((s) => {
      return {
        shape: s,
        hash: pieceShapeHash(s, state.scaleDownPieces)
      };
    });
    const shapes = d.autoShapes.concat(d.shapes).map((s) => {
      return {
        shape: s,
        hash: s.customSvg ? customShapeHash(s, hashBounds) : shapeHash(s, arrowDests, false, hashBounds)
      };
    });
    if (cur)
      shapes.push({
        shape: cur,
        hash: shapeHash(cur, arrowDests, true, hashBounds),
        current: true
      });
    const fullHash = shapes.map((sc) => sc.hash).join(";") + (outsideArrow ? outsideArrowHash : "") + state.scaleDownPieces;
    if (fullHash === state.drawable.prevSvgHash) return;
    state.drawable.prevSvgHash = fullHash;
    const markerPrefix = getMarkerPrefix(svg);
    const defsEl = svg.querySelector("defs");
    const shapesEl = svg.querySelector("g");
    const customSvgsEl = customSvg.querySelector("g");
    syncDefs(shapes, outsideArrow ? curD : void 0, defsEl, markerPrefix);
    syncShapes(
      shapes.filter((s) => !s.shape.customSvg && (!s.shape.piece || s.current)),
      shapesEl,
      (shape) => renderSVGShape(state, shape, arrowDests, markerPrefix),
      outsideArrow
    );
    syncShapes(
      shapes.filter((s) => s.shape.customSvg),
      customSvgsEl,
      (shape) => renderSVGShape(state, shape, arrowDests, markerPrefix)
    );
    syncShapes(pieceShapes, freePieces, (shape) => renderPiece(state, shape));
    if (!outsideArrow && curD) curD.arrow = void 0;
    if (outsideArrow && !curD.arrow) {
      const orig = pieceOrKeyToPos(curD.orig, state);
      if (orig) {
        const g = setAttributes(createSVGElement("g"), {
          class: shapeClass(curD.brush, true, true),
          sgHash: outsideArrowHash
        });
        const el = renderArrow(
          markerId(markerPrefix, curD.brush),
          orig,
          orig,
          state.squareRatio,
          true,
          false
        );
        g.appendChild(el);
        curD.arrow = el;
        shapesEl.appendChild(g);
      }
    }
  }
  function syncDefs(shapes, outsideShape, defsEl, markerPrefix) {
    const brushes2 = /* @__PURE__ */ new Set();
    for (const s of shapes) {
      if (!samePieceOrKey(s.shape.dest, s.shape.orig)) brushes2.add(s.shape.brush || defaultBrush);
    }
    if (outsideShape) brushes2.add(outsideShape.brush || defaultBrush);
    const keysInDom = /* @__PURE__ */ new Set();
    let el = defsEl.firstElementChild;
    while (el) {
      keysInDom.add(el.getAttribute("data-brush"));
      el = el.nextElementSibling;
    }
    for (const brush of brushes2) {
      if (!keysInDom.has(brush))
        defsEl.appendChild(renderMarker(markerId(markerPrefix, brush), brush));
    }
  }
  function syncShapes(shapes, root, renderShape, outsideArrow) {
    const elsInDom = /* @__PURE__ */ new Map();
    let el = root.firstElementChild;
    while (el) {
      const elHash = el.getAttribute("sgHash");
      if (!outsideArrow || elHash !== outsideArrowHash) {
        const els = elsInDom.get(elHash);
        if (els) els.push(el);
        else elsInDom.set(elHash, [el]);
      }
      el = el.nextElementSibling;
    }
    const kept = shapes.map((sc) => {
      var _a;
      return (_a = elsInDom.get(sc.hash)) == null ? void 0 : _a.shift();
    });
    for (const els of elsInDom.values()) {
      for (const el2 of els) root.removeChild(el2);
    }
    el = root.firstElementChild;
    shapes.forEach((sc, i) => {
      var _a;
      const shapeEl = kept[i] || renderShape(sc);
      if (shapeEl === el) el = (_a = el == null ? void 0 : el.nextElementSibling) != null ? _a : null;
      else if (shapeEl) root.insertBefore(shapeEl, el);
    });
  }
  function shapeHash({ orig, dest, brush, piece, description }, arrowDests, current, boundHash) {
    return [
      current,
      isPiece(orig) && boundHash(orig),
      isPiece(dest) && boundHash(dest),
      isPiece(orig) ? pieceHash(orig) : orig,
      isPiece(dest) ? pieceHash(dest) : dest,
      brush,
      (arrowDests.get(isPiece(dest) ? pieceNameOf(dest) : dest) || 0) > 1,
      piece && pieceHash(piece),
      description
    ].filter((x) => x).join(",");
  }
  function pieceShapeHash({ orig, piece }, scaleDown) {
    return [scaleDown, isPiece(orig) ? pieceHash(orig) : orig, piece && pieceHash(piece)].join(",");
  }
  function customShapeHash({ orig, brush, customSvg }, boundHash) {
    return [
      isPiece(orig) && boundHash(orig),
      isPiece(orig) ? pieceHash(orig) : orig,
      brush,
      customSvg && customSvgHash(customSvg)
    ].filter((x) => x).join(",");
  }
  function pieceHash(piece) {
    return [piece.color, piece.role, piece.scale].filter((x) => x).join(",");
  }
  function customSvgHash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) {
      h = (h << 5) - h + s.charCodeAt(i) >>> 0;
    }
    return `custom-${h.toString()}`;
  }
  function renderSVGShape(state, { shape, current, hash }, arrowDests, markerPrefix) {
    const orig = pieceOrKeyToPos(shape.orig, state);
    if (!orig) return;
    if (shape.customSvg) {
      return renderCustomSvg(shape.brush, shape.customSvg, orig, state.squareRatio, hash);
    } else {
      let el;
      const dest = !samePieceOrKey(shape.orig, shape.dest) && pieceOrKeyToPos(shape.dest, state);
      if (dest) {
        el = renderArrow(
          markerId(markerPrefix, shape.brush),
          orig,
          dest,
          state.squareRatio,
          !!current,
          (arrowDests.get(isPiece(shape.dest) ? pieceNameOf(shape.dest) : shape.dest) || 0) > 1
        );
      } else if (samePieceOrKey(shape.dest, shape.orig)) {
        let ratio = state.squareRatio;
        if (isPiece(shape.orig)) {
          const pieceBounds = state.dom.bounds.hands.pieceBounds().get(pieceNameOf(shape.orig));
          const bounds = state.dom.bounds.board.bounds();
          if (pieceBounds && bounds) {
            const heightBase = pieceBounds.height / (bounds.height / state.dimensions.ranks);
            ratio = [heightBase * state.squareRatio[0], heightBase * state.squareRatio[1]];
          }
        }
        el = renderEllipse(orig, ratio, !!current);
      }
      if (el) {
        const g = setAttributes(createSVGElement("g"), {
          class: shapeClass(shape.brush, !!current, false),
          sgHash: hash
        });
        g.appendChild(el);
        const descEl = shape.description && renderDescription(state, shape, arrowDests);
        if (descEl) g.appendChild(descEl);
        return g;
      } else return;
    }
  }
  function renderCustomSvg(brush, customSvg, pos, ratio, hash) {
    const [x, y] = pos;
    const g = setAttributes(createSVGElement("g"), {
      transform: `translate(${x},${y})`,
      sgHash: hash
    });
    const svg = setAttributes(createSVGElement("svg"), {
      class: brush,
      width: ratio[0],
      height: ratio[1],
      viewBox: `0 0 ${ratio[0] * 10} ${ratio[1] * 10}`
    });
    g.appendChild(svg);
    svg.innerHTML = customSvg;
    return g;
  }
  function renderEllipse(pos, ratio, current) {
    const o = pos;
    const widths = ellipseWidth(ratio);
    return setAttributes(createSVGElement("ellipse"), {
      "stroke-width": widths[current ? 0 : 1],
      fill: "none",
      cx: o[0],
      cy: o[1],
      rx: ratio[0] / 2 - widths[1] / 2,
      ry: ratio[1] / 2 - widths[1] / 2
    });
  }
  function renderArrow(markerId2, orig, dest, ratio, current, shorten) {
    const m = arrowMargin(shorten && !current, ratio);
    const a = orig;
    const b = dest;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const angle = Math.atan2(dy, dx);
    const xo = Math.cos(angle) * m;
    const yo = Math.sin(angle) * m;
    return setAttributes(createSVGElement("line"), {
      "stroke-width": lineWidth(current, ratio),
      "stroke-linecap": "round",
      "marker-end": `url(#${markerId2})`,
      x1: a[0],
      y1: a[1],
      x2: b[0] - xo,
      y2: b[1] - yo
    });
  }
  function renderPiece(state, { shape, hash }) {
    if (!shape.piece || isPiece(shape.orig)) return;
    const orig = shape.orig;
    const scale = (shape.piece.scale || 1) * (state.scaleDownPieces ? 0.5 : 1);
    const pieceEl = createEl("piece", pieceNameOf(shape.piece));
    pieceEl.setAttribute("sgHash", hash);
    pieceEl.sgKey = orig;
    pieceEl.sgScale = scale;
    translateRel(
      pieceEl,
      posToTranslateRel(state.dimensions)(key2pos(orig), sentePov(state.orientation)),
      state.scaleDownPieces ? 0.5 : 1,
      scale
    );
    return pieceEl;
  }
  function renderDescription(state, shape, arrowDests) {
    const orig = pieceOrKeyToPos(shape.orig, state);
    if (!orig || !shape.description) return;
    const dest = !samePieceOrKey(shape.orig, shape.dest) && pieceOrKeyToPos(shape.dest, state);
    const diff = dest ? [dest[0] - orig[0], dest[1] - orig[1]] : [0, 0];
    const offset = (arrowDests.get(isPiece(shape.dest) ? pieceNameOf(shape.dest) : shape.dest) || 0) > 1 ? 0.3 : 0.15;
    const close = (diff[0] === 0 || Math.abs(diff[0]) === state.squareRatio[0]) && (diff[1] === 0 || Math.abs(diff[1]) === state.squareRatio[1]);
    const ratio = dest ? 0.55 - (close ? offset : 0) : 0;
    const mid = [orig[0] + diff[0] * ratio, orig[1] + diff[1] * ratio];
    const textLength = shape.description.length;
    const g = setAttributes(createSVGElement("g"), { class: "description" });
    const circle = setAttributes(createSVGElement("ellipse"), {
      cx: mid[0],
      cy: mid[1],
      rx: textLength + 1.5,
      ry: 2.5
    });
    const text = setAttributes(createSVGElement("text"), {
      x: mid[0],
      y: mid[1],
      "text-anchor": "middle",
      "dominant-baseline": "central"
    });
    g.appendChild(circle);
    text.appendChild(document.createTextNode(shape.description));
    g.appendChild(text);
    return g;
  }
  function renderMarker(id, brush) {
    const marker = setAttributes(createSVGElement("marker"), {
      id,
      "data-brush": brush,
      orient: "auto",
      markerWidth: 4,
      markerHeight: 8,
      refX: 2.05,
      refY: 2.01
    });
    marker.appendChild(
      setAttributes(createSVGElement("path"), {
        d: "M0,0 V4 L3,2 Z"
      })
    );
    return marker;
  }
  function setAttributes(el, attrs) {
    for (const key in attrs) {
      if (Object.prototype.hasOwnProperty.call(attrs, key)) el.setAttribute(key, attrs[key]);
    }
    return el;
  }
  function pos2user(pos, color, dims, ratio) {
    return color === "sente" ? [(dims.files - 1 - pos[0]) * ratio[0], pos[1] * ratio[1]] : [pos[0] * ratio[0], (dims.ranks - 1 - pos[1]) * ratio[1]];
  }
  function isPiece(x) {
    return typeof x === "object";
  }
  function samePieceOrKey(kp1, kp2) {
    return isPiece(kp1) && isPiece(kp2) && samePiece(kp1, kp2) || kp1 === kp2;
  }
  function usesBounds(shapes) {
    return shapes.some((s) => isPiece(s.orig) || isPiece(s.dest));
  }
  function shapeClass(brush, current, outside) {
    return (brush || defaultBrush) + (current ? " current" : "") + (outside ? " outside" : "");
  }
  function ratioAverage(ratio) {
    return (ratio[0] + ratio[1]) / 2;
  }
  function ellipseWidth(ratio) {
    return [3 / 64 * ratioAverage(ratio), 4 / 64 * ratioAverage(ratio)];
  }
  function lineWidth(current, ratio) {
    return (current ? 8.5 : 10) / 64 * ratioAverage(ratio);
  }
  function arrowMargin(shorten, ratio) {
    return (shorten ? 20 : 10) / 64 * ratioAverage(ratio);
  }
  function pieceOrKeyToPos(kp, state) {
    if (isPiece(kp)) {
      const pieceBounds = state.dom.bounds.hands.pieceBounds().get(pieceNameOf(kp));
      const bounds = state.dom.bounds.board.bounds();
      const offset = sentePov(state.orientation) ? [0.5, -0.5] : [-0.5, 0.5];
      const pos = pieceBounds && bounds && posOfOutsideEl(
        pieceBounds.left + pieceBounds.width / 2,
        pieceBounds.top + pieceBounds.height / 2,
        sentePov(state.orientation),
        state.dimensions,
        bounds
      );
      return pos && pos2user(
        [pos[0] + offset[0], pos[1] + offset[1]],
        state.orientation,
        state.dimensions,
        state.squareRatio
      );
    } else return pos2user(key2pos(kp), state.orientation, state.dimensions, state.squareRatio);
  }

  // src/draw.ts
  var brushes = ["primary", "alternative0", "alternative1", "alternative2"];
  function start(state, e) {
    if (e.touches && e.touches.length > 1) return;
    e.stopPropagation();
    e.preventDefault();
    if (e.ctrlKey) unselect(state);
    else cancelMoveOrDrop(state);
    const pos = eventPosition(e);
    const bounds = state.dom.bounds.board.bounds();
    const orig = pos && bounds && getKeyAtDomPos(pos, sentePov(state.orientation), state.dimensions, bounds);
    const piece = state.drawable.piece;
    if (!orig) return;
    state.drawable.current = {
      orig,
      dest: void 0,
      pos,
      piece,
      brush: eventBrush(e, isRightButton(e) || state.drawable.forced)
    };
    processDraw(state);
  }
  function startFromHand(state, piece, e) {
    if (e.touches && e.touches.length > 1) return;
    e.stopPropagation();
    e.preventDefault();
    if (e.ctrlKey) unselect(state);
    else cancelMoveOrDrop(state);
    const pos = eventPosition(e);
    if (!pos) return;
    state.drawable.current = {
      orig: piece,
      dest: void 0,
      pos,
      brush: eventBrush(e, isRightButton(e) || state.drawable.forced)
    };
    processDraw(state);
  }
  function processDraw(state) {
    requestAnimationFrame(() => {
      const cur = state.drawable.current;
      const bounds = state.dom.bounds.board.bounds();
      if (cur && bounds) {
        const dest = getDestination(state, cur.pos);
        if (cur.dest !== dest && !(cur.dest && dest && samePieceOrKey(dest, cur.dest))) {
          cur.dest = dest;
          state.dom.redrawNow();
        }
        const outPos = posOfOutsideEl(
          cur.pos[0],
          cur.pos[1],
          sentePov(state.orientation),
          state.dimensions,
          bounds
        );
        if (!cur.dest && cur.arrow && outPos) {
          const dest2 = pos2user(outPos, state.orientation, state.dimensions, state.squareRatio);
          setAttributes(cur.arrow, {
            x2: dest2[0] - state.squareRatio[0] / 2,
            y2: dest2[1] - state.squareRatio[1] / 2
          });
        }
        processDraw(state);
      }
    });
  }
  function move(state, e) {
    const pos = eventPosition(e);
    if (pos && state.drawable.current) state.drawable.current.pos = pos;
  }
  function end(state, e) {
    const cur = state.drawable.current;
    if (cur) {
      cur.dest = getDestination(state, eventPosition(e) || cur.pos);
      addShape(state.drawable, cur);
      cancel(state);
    }
  }
  function getDestination(state, pos) {
    const bounds = state.dom.bounds.board.bounds();
    return bounds && (getKeyAtDomPos(pos, sentePov(state.orientation), state.dimensions, bounds) || getHandPieceAtDomPos(pos, state.hands.roles, state.dom.bounds.hands.pieceBounds()));
  }
  function cancel(state) {
    if (state.drawable.current) {
      state.drawable.current = void 0;
      state.dom.redraw();
    }
  }
  function clear(state) {
    const drawableLength = state.drawable.shapes.length;
    if (drawableLength || state.drawable.piece) {
      state.drawable.shapes = [];
      state.drawable.piece = void 0;
      state.dom.redraw();
      if (drawableLength) onChange(state.drawable);
    }
  }
  function setDrawPiece(state, piece) {
    if (state.drawable.piece && samePiece(state.drawable.piece, piece))
      state.drawable.piece = void 0;
    else state.drawable.piece = piece;
    state.dom.redraw();
  }
  function eventBrush(e, allowFirstModifier) {
    var _a;
    const modA = allowFirstModifier && (e.shiftKey || e.ctrlKey);
    const modB = e.altKey || e.metaKey || ((_a = e.getModifierState) == null ? void 0 : _a.call(e, "AltGraph"));
    return brushes[(modA ? 1 : 0) + (modB ? 2 : 0)];
  }
  function addShape(drawable, cur) {
    if (!cur.dest) return;
    const similarShape = (s) => cur.dest && samePieceOrKey(cur.orig, s.orig) && samePieceOrKey(cur.dest, s.dest);
    const piece = cur.piece;
    cur.piece = void 0;
    const similar = drawable.shapes.find(similarShape);
    const removePiece = drawable.shapes.find(
      (s) => similarShape(s) && piece && s.piece && samePiece(piece, s.piece)
    );
    const diffPiece = drawable.shapes.find(
      (s) => similarShape(s) && piece && s.piece && !samePiece(piece, s.piece)
    );
    if (similar) drawable.shapes = drawable.shapes.filter((s) => !similarShape(s));
    if (!isPiece(cur.orig) && piece && !removePiece) {
      drawable.shapes.push({
        orig: cur.orig,
        dest: cur.orig,
        piece,
        brush: cur.brush
      });
      if (!samePieceOrKey(cur.orig, cur.dest))
        drawable.shapes.push({
          orig: cur.orig,
          dest: cur.orig,
          brush: cur.brush
        });
    }
    if (!similar || diffPiece || similar.brush !== cur.brush)
      drawable.shapes.push({ orig: cur.orig, dest: cur.dest, brush: cur.brush });
    onChange(drawable);
  }
  function onChange(drawable) {
    if (drawable.onChange) drawable.onChange(drawable.shapes);
  }

  // src/drag.ts
  function start2(s, e) {
    var _a;
    const bounds = s.dom.bounds.board.bounds();
    const position = eventPosition(e);
    const orig = bounds && position && getKeyAtDomPos(position, sentePov(s.orientation), s.dimensions, bounds);
    if (!orig) return;
    const piece = s.pieces.get(orig);
    const previouslySelected = s.selected;
    if (!previouslySelected && s.drawable.enabled && (s.drawable.eraseOnClick || !piece || piece.color !== s.turnColor))
      clear(s);
    if (e.cancelable !== false && (!e.touches || s.blockTouchScroll || s.selectedPiece || piece || previouslySelected || pieceCloseTo(s, position, bounds)))
      e.preventDefault();
    const hadPremove = !!s.premovable.current;
    const hadPredrop = !!s.predroppable.current;
    if (s.selectable.deleteOnTouch) deletePiece(s, orig);
    else if (s.selected) {
      if (!s.selectable.enabled || !promotionDialogMove(s, s.selected, orig)) {
        if (canMove(s, s.selected, orig)) anim((state) => selectSquare(state, orig), s);
        else selectSquare(s, orig);
      }
    } else if (s.selectedPiece) {
      if (!s.selectable.enabled || !promotionDialogDrop(s, s.selectedPiece, orig)) {
        if (canDrop(s, s.selectedPiece, orig))
          anim((state) => selectSquare(state, orig), s);
        else selectSquare(s, orig);
      }
    } else {
      selectSquare(s, orig);
    }
    const stillSelected = s.selected === orig;
    const draggedEl = (_a = s.dom.elements.board) == null ? void 0 : _a.dragged;
    if (piece && draggedEl && stillSelected && isDraggable(s, piece)) {
      const touch = e.type === "touchstart";
      s.draggable.current = {
        piece,
        pos: position,
        origPos: position,
        started: s.draggable.autoDistance && !touch,
        spare: false,
        touch,
        originTarget: e.target,
        fromBoard: {
          orig,
          previouslySelected,
          keyHasChanged: false
        }
      };
      draggedEl.sgColor = piece.color;
      draggedEl.sgRole = piece.role;
      draggedEl.className = `dragging ${pieceNameOf(piece)}`;
      draggedEl.classList.toggle("touch", touch);
      processDrag(s);
    } else {
      if (hadPremove) unsetPremove(s);
      if (hadPredrop) unsetPredrop(s);
    }
    s.dom.redraw();
  }
  function pieceCloseTo(s, pos, bounds) {
    const asSente = sentePov(s.orientation);
    const radiusSq = (bounds.width / s.dimensions.files) ** 2;
    for (const key of s.pieces.keys()) {
      const center2 = computeSquareCenter(key, asSente, s.dimensions, bounds);
      if (distanceSq(center2, pos) <= radiusSq) return true;
    }
    return false;
  }
  function dragNewPiece(s, piece, e, spare) {
    var _a;
    const previouslySelectedPiece = s.selectedPiece;
    const draggedEl = (_a = s.dom.elements.board) == null ? void 0 : _a.dragged;
    const position = eventPosition(e);
    const touch = e.type === "touchstart";
    if (!previouslySelectedPiece && !spare && s.drawable.enabled && s.drawable.eraseOnClick)
      clear(s);
    if (!spare && s.selectable.deleteOnTouch) {
      removeFromHand(s, piece);
      unselect(s);
      callUserFunction(s.events.change);
    } else selectPiece(s, piece, spare);
    const hadPremove = !!s.premovable.current;
    const hadPredrop = !!s.predroppable.current;
    const stillSelected = s.selectedPiece && samePiece(s.selectedPiece, piece);
    if (e.cancelable !== false && (!e.touches || s.blockTouchScroll || s.selectedPiece || previouslySelectedPiece || stillSelected || numberInHand(s, piece) > 0 || position && handPieceCloseTo(s, position)))
      e.preventDefault();
    if (draggedEl && position && s.selectedPiece && stillSelected && isDraggable(s, piece, true)) {
      s.draggable.current = {
        piece: s.selectedPiece,
        pos: position,
        origPos: position,
        touch,
        started: s.draggable.autoDistance && !touch,
        spare: !!spare,
        originTarget: e.target,
        fromOutside: {
          originBounds: !spare ? s.dom.bounds.hands.pieceBounds().get(pieceNameOf(piece)) : void 0,
          leftOrigin: false,
          previouslySelectedPiece: !spare ? previouslySelectedPiece : void 0
        }
      };
      draggedEl.sgColor = piece.color;
      draggedEl.sgRole = piece.role;
      draggedEl.className = `dragging ${pieceNameOf(piece)}`;
      draggedEl.classList.toggle("touch", touch);
      processDrag(s);
    } else {
      if (hadPremove) unsetPremove(s);
      if (hadPredrop) unsetPredrop(s);
    }
    s.dom.redraw();
  }
  function isDragPieceValid(s, cur) {
    if (!cur.fromBoard) return cur.spare || numberInHand(s, cur.piece) > 0;
    const origPiece = s.pieces.get(cur.fromBoard.orig);
    return !!origPiece && samePiece(origPiece, cur.piece);
  }
  function tryStartDrag(s, cur, pos) {
    if (!cur.started && distanceSq(pos, cur.origPos) >= s.draggable.distance ** 2) return true;
    return false;
  }
  function processDrag(s) {
    requestAnimationFrame(() => {
      var _a, _b, _c, _d;
      const cur = s.draggable.current;
      const draggedEl = (_a = s.dom.elements.board) == null ? void 0 : _a.dragged;
      const bounds = s.dom.bounds.board.bounds();
      if (!cur || !draggedEl || !bounds) return;
      if (((_b = cur.fromBoard) == null ? void 0 : _b.orig) && ((_c = s.animation.current) == null ? void 0 : _c.plan.anims.has(cur.fromBoard.orig)))
        s.animation.current = void 0;
      if (!isDragPieceValid(s, cur)) cancel2(s);
      else {
        if (tryStartDrag(s, cur, cur.pos)) {
          cur.started = true;
          s.dom.redraw();
        }
        if (cur.started) {
          translateAbs(
            draggedEl,
            [
              cur.pos[0] - bounds.left - bounds.width / (s.dimensions.files * 2),
              cur.pos[1] - bounds.top - bounds.height / (s.dimensions.ranks * 2)
            ],
            s.scaleDownPieces ? 0.5 : 1
          );
          if (!draggedEl.sgDragging) {
            draggedEl.sgDragging = true;
            setDisplay(draggedEl, true);
          }
          const hover = getKeyAtDomPos(
            cur.pos,
            sentePov(s.orientation),
            s.dimensions,
            bounds
          );
          if (cur.fromBoard)
            cur.fromBoard.keyHasChanged = cur.fromBoard.keyHasChanged || cur.fromBoard.orig !== hover;
          else if (cur.fromOutside)
            cur.fromOutside.leftOrigin = cur.fromOutside.leftOrigin || !!cur.fromOutside.originBounds && !isInsideRect(cur.fromOutside.originBounds, cur.pos);
          if (hover !== s.hovered) {
            updateHoveredSquares(s, hover);
            if (cur.touch && ((_d = s.dom.elements.board) == null ? void 0 : _d.squareOver)) {
              if (hover && s.draggable.showTouchSquareOverlay) {
                translateAbs(
                  s.dom.elements.board.squareOver,
                  posToTranslateAbs(s.dimensions, bounds)(
                    key2pos(hover),
                    sentePov(s.orientation)
                  ),
                  1
                );
                setDisplay(s.dom.elements.board.squareOver, true);
              } else {
                setDisplay(s.dom.elements.board.squareOver, false);
              }
            }
          }
        }
      }
      processDrag(s);
    });
  }
  function move2(s, e) {
    if (s.draggable.current && (!e.touches || e.touches.length < 2)) {
      const pos = eventPosition(e);
      if (pos) s.draggable.current.pos = pos;
    } else if ((s.selected || s.selectedPiece || s.highlight.hovered) && !s.draggable.current && (!e.touches || e.touches.length < 2)) {
      const pos = eventPosition(e);
      const bounds = s.dom.bounds.board.bounds();
      const hover = pos && bounds && getKeyAtDomPos(pos, sentePov(s.orientation), s.dimensions, bounds);
      if (hover !== s.hovered) updateHoveredSquares(s, hover);
    }
  }
  function end2(s, e) {
    var _a, _b, _c;
    const cur = s.draggable.current;
    if (!cur) return;
    if (e.type === "touchend" && e.cancelable !== false) e.preventDefault();
    if (!isDragPieceValid(s, cur)) {
      cancel2(s);
      return;
    }
    if (e.type === "touchend" && cur.originTarget !== e.target && !cur.fromOutside) {
      s.draggable.current = void 0;
      if (s.hovered && !s.highlight.hovered) updateHoveredSquares(s, void 0);
      s.dom.redraw();
      return;
    }
    unsetPremove(s);
    unsetPredrop(s);
    const eventPos = eventPosition(e) || cur.pos;
    if (tryStartDrag(s, cur, eventPos)) {
      cur.started = true;
    }
    const bounds = s.dom.bounds.board.bounds();
    const dest = bounds && getKeyAtDomPos(eventPos, sentePov(s.orientation), s.dimensions, bounds);
    const originHandBounds = cur.fromOutside && !cur.spare ? s.dom.bounds.hands.bounds().get(cur.piece.color === s.orientation ? "bottom" : "top") || cur.fromOutside.originBounds : void 0;
    if (dest && cur.started && ((_a = cur.fromBoard) == null ? void 0 : _a.orig) !== dest) {
      if (cur.fromOutside && !promotionDialogDrop(s, cur.piece, dest))
        userDrop(s, cur.piece, dest);
      else if (cur.fromBoard && !promotionDialogMove(s, cur.fromBoard.orig, dest))
        userMove(s, cur.fromBoard.orig, dest);
    } else if (s.draggable.deleteOnDropOff && cur.started && !dest && (!originHandBounds || !isInsideRect(originHandBounds, eventPos))) {
      if (cur.fromBoard) {
        s.pieces.delete(cur.fromBoard.orig);
        clearPreDests(s);
      } else if (cur.fromOutside && !cur.spare) removeFromHand(s, cur.piece);
      if (s.draggable.addToHandOnDropOff) {
        const handBounds = s.dom.bounds.hands.bounds();
        const handBoundsTop = handBounds.get("top");
        const handBoundsBottom = handBounds.get("bottom");
        if (handBoundsTop && isInsideRect(handBoundsTop, eventPos))
          addToHand(s, {
            color: opposite(s.orientation),
            role: cur.piece.role
          });
        else if (handBoundsBottom && isInsideRect(handBoundsBottom, eventPos))
          addToHand(s, { color: s.orientation, role: cur.piece.role });
        unselect(s);
      }
      callUserFunction(s.events.change);
    }
    if (cur.fromBoard && (cur.fromBoard.orig === cur.fromBoard.previouslySelected || cur.fromBoard.keyHasChanged) && (cur.fromBoard.orig === dest || !dest)) {
      unselect2(s, cur, dest);
    } else if (!dest && ((_b = cur.fromOutside) == null ? void 0 : _b.leftOrigin) || ((_c = cur.fromOutside) == null ? void 0 : _c.originBounds) && isInsideRect(cur.fromOutside.originBounds, cur.pos) && cur.fromOutside.previouslySelectedPiece && samePiece(cur.fromOutside.previouslySelectedPiece, cur.piece)) {
      unselect2(s, cur, dest);
    } else if (!s.selectable.enabled && !s.promotion.current) {
      unselect2(s, cur, dest);
    }
    s.draggable.current = void 0;
    if (!s.highlight.hovered && !s.promotion.current) s.hovered = void 0;
    s.dom.redraw();
  }
  function handPieceCloseTo(s, pos) {
    for (const color of colors) {
      for (const role of s.hands.roles) {
        const piece = { color, role };
        const rect = s.dom.bounds.hands.pieceBounds().get(pieceNameOf(piece));
        if (rect && isNearRect(rect, pos, rect.width / 2) && numberInHand(s, piece) > 0)
          return true;
      }
    }
    return false;
  }
  function unselect2(s, cur, dest) {
    var _a;
    if (cur.fromBoard && cur.fromBoard.orig === dest)
      callUserFunction(s.events.unselect, cur.fromBoard.orig);
    else if (((_a = cur.fromOutside) == null ? void 0 : _a.originBounds) && isInsideRect(cur.fromOutside.originBounds, cur.pos))
      callUserFunction(s.events.pieceUnselect, cur.piece);
    unselect(s);
  }
  function cancel2(s) {
    if (s.draggable.current) {
      s.draggable.current = void 0;
      if (!s.highlight.hovered) s.hovered = void 0;
      unselect(s);
      s.dom.redraw();
    }
  }
  function unwantedEvent(e) {
    return !e.isTrusted || e.button !== void 0 && e.button !== 0 || !!e.touches && e.touches.length > 1;
  }
  function validDestToHover(s, key) {
    return !!s.selected && (canMove(s, s.selected, key) || canPremove(s, s.selected, key)) || !!s.selectedPiece && (canDrop(s, s.selectedPiece, key) || canPredrop(s, s.selectedPiece, key));
  }
  function updateHoveredSquares(s, key) {
    var _a;
    const sqaureEls = (_a = s.dom.elements.board) == null ? void 0 : _a.squares.children;
    if (!sqaureEls || s.promotion.current) return;
    const prevHover = s.hovered;
    if (s.highlight.hovered || key && validDestToHover(s, key)) s.hovered = key;
    else s.hovered = void 0;
    const asSente = sentePov(s.orientation);
    const curIndex = s.hovered && domSquareIndexOfKey(s.hovered, asSente, s.dimensions);
    const curHoverEl = curIndex !== void 0 && sqaureEls[curIndex];
    if (curHoverEl) curHoverEl.classList.add("hover");
    const prevIndex = prevHover && domSquareIndexOfKey(prevHover, asSente, s.dimensions);
    const prevHoverEl = prevIndex !== void 0 && sqaureEls[prevIndex];
    if (prevHoverEl) prevHoverEl.classList.remove("hover");
  }

  // src/promotion.ts
  function choosePromotion(s, piece) {
    const cur = s.promotion.current;
    if (piece && cur) {
      s.promotion.current = s.hovered = void 0;
      const prom = !samePiece(cur.piece, piece);
      const turn = s.turnColor;
      const play = (s2) => {
        if (s2.selected) userMove(s2, s2.selected, cur.key, prom);
        else if (s2.selectedPiece) userDrop(s2, s2.selectedPiece, cur.key, prom);
      };
      if (cur.dragged || turn !== s.activeColor && s.activeColor !== "both") play(s);
      else {
        callUserFunction(s.events.select, cur.key);
        anim(play, s);
      }
      if (s.turnColor !== turn) callUserFunction(s.promotion.events.after, piece);
      else callUserFunction(s.promotion.events.cancel);
    } else if (cur) unselect(s);
    s.dom.redraw();
  }

  // src/keyboard.ts
  var directions = {
    ArrowLeft: [-1, 0],
    ArrowRight: [1, 0],
    ArrowUp: [0, -1],
    ArrowDown: [0, 1]
  };
  var defaultAriaLabel = "Shogi board. Use arrow keys to navigate, Enter to select, Escape to cancel.";
  var keyboardAttributes = /* @__PURE__ */ new WeakMap();
  function focusBoard(s) {
    var _a;
    if (s.keyboard.enabled && !s.viewOnly && !s.dom.destroyed)
      (_a = s.dom.elements.board) == null ? void 0 : _a.board.focus({ preventScroll: true });
  }
  function bindKeyboard(s, el) {
    const focus = () => focusBoard(s);
    const redraw = () => {
      if (s.keyboard.enabled) s.dom.redraw();
    };
    const keydown = (event) => {
      var _a, _b;
      if (!s.keyboard.enabled || s.viewOnly || s.dom.destroyed || document.activeElement !== el || event.target !== el || event.defaultPrevented || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
        return;
      const direction = directions[event.key];
      if (!direction && event.key !== "Enter" && event.key !== "Escape") return;
      if ((s.draggable.current || s.drawable.current) && event.key !== "Escape") return;
      event.preventDefault();
      event.stopPropagation();
      if (event.repeat && !direction) return;
      if (event.key === "Escape") {
        const hasSelection = !!(s.selected || s.selectedPiece || s.promotion.current || s.draggable.current || s.drawable.current);
        cancel2(s);
        cancel(s);
        cancelMoveOrDrop(s);
        if (!hasSelection) el.blur();
      } else if (s.promotion.current) {
        const cur = s.promotion.current;
        if (direction) cur.keyboardChoice = !((_a = cur.keyboardChoice) != null ? _a : true);
        else choosePromotion(s, ((_b = cur.keyboardChoice) != null ? _b : true) ? cur.promotedPiece : cur.piece);
      } else {
        const cursor = currentCursor(s);
        if (direction) moveCursor(s, cursor, direction);
        else activate(s, cursor);
      }
      s.dom.redraw();
    };
    el.addEventListener("keydown", keydown);
    el.addEventListener("mousedown", focus, true);
    el.addEventListener("focus", redraw);
    el.addEventListener("blur", redraw);
    return () => {
      el.removeEventListener("keydown", keydown);
      el.removeEventListener("mousedown", focus, true);
      el.removeEventListener("focus", redraw);
      el.removeEventListener("blur", redraw);
      s.keyboard.focused = false;
    };
  }
  function syncKeyboardState(s, elements) {
    const enabled = s.keyboard.enabled && !s.viewOnly;
    if (enabled) currentCursor(s);
    s.keyboard.focused = enabled && document.activeElement === elements.board;
  }
  function renderKeyboard(s, elements) {
    var _a, _b;
    const enabled = s.keyboard.enabled && !s.viewOnly;
    const el = elements.board;
    const previous = keyboardAttributes.get(el);
    if (enabled) {
      const ariaLabel = (_a = s.keyboard.ariaLabel) != null ? _a : defaultAriaLabel;
      if (!previous) {
        const attributes = /* @__PURE__ */ new Map([
          ["tabindex", "0"],
          ["role", "group"],
          ["aria-label", ariaLabel]
        ]);
        const originalAttributes = /* @__PURE__ */ new Map();
        for (const [name, value] of attributes) {
          originalAttributes.set(name, el.getAttribute(name));
          el.setAttribute(name, value);
        }
        keyboardAttributes.set(el, { originalAttributes, ariaLabel });
      } else if (previous.ariaLabel !== ariaLabel) {
        el.setAttribute("aria-label", ariaLabel);
        previous.ariaLabel = ariaLabel;
      }
    } else if (previous) {
      for (const [name, value] of previous.originalAttributes) {
        if (value === null) el.removeAttribute(name);
        else el.setAttribute(name, value);
      }
      keyboardAttributes.delete(el);
    }
    if (!enabled && !previous) return;
    const choices = (_b = elements.promotion) == null ? void 0 : _b.querySelectorAll("piece");
    choices == null ? void 0 : choices.forEach((piece, index) => {
      var _a2;
      piece.classList.toggle(
        "keyboard-cursor",
        enabled && !!s.promotion.current && index === (((_a2 = s.promotion.current.keyboardChoice) != null ? _a2 : true) ? 0 : 1)
      );
      piece.classList.toggle("keyboard-focused", s.keyboard.focused);
    });
  }
  function currentCursor(s) {
    const cur = s.keyboard.current;
    if (isKey(cur)) {
      const [file, rank] = key2pos(cur);
      if (file >= 0 && file < s.dimensions.files && rank >= 0 && rank < s.dimensions.ranks)
        return cur;
    } else if (cur && s.hands.roles.includes(cur.role) && handTargets(s, cur.color).some(
      (target) => !isKey(target.cursor) && target.cursor.role === cur.role
    ))
      return cur;
    s.keyboard.current = pos2key([
      Math.floor(s.dimensions.files / 2),
      Math.floor(s.dimensions.ranks / 2)
    ]);
    return s.keyboard.current;
  }
  function screenPos(s, key) {
    const [file, rank] = key2pos(key);
    return sentePov(s.orientation) ? [s.dimensions.files - 1 - file, rank] : [file, s.dimensions.ranks - 1 - rank];
  }
  function screenKey(s, [x, y]) {
    return pos2key(
      sentePov(s.orientation) ? [s.dimensions.files - 1 - x, y] : [x, s.dimensions.ranks - 1 - y]
    );
  }
  function center(rect) {
    return [rect.left + rect.width / 2, rect.top + rect.height / 2];
  }
  function handTargets(s, color) {
    var _a;
    const hand = (_a = s.dom.elements.hands) == null ? void 0 : _a[color === s.orientation ? "bottom" : "top"];
    if (!hand || getComputedStyle(hand).visibility === "hidden") return [];
    const targets = [];
    for (const [name, bounds] of s.dom.bounds.hands.pieceBounds()) {
      const piece = parsePieceName(name);
      if (piece.color === color && bounds.width > 0 && bounds.height > 0)
        targets.push({ cursor: piece, center: center(bounds) });
    }
    return targets;
  }
  function nearest(targets, origin) {
    return targets.reduce(
      (best, target) => !best || distanceSq(target.center, origin) < distanceSq(best.center, origin) ? target : best,
      void 0
    );
  }
  function beyond(rect, bounds, [dx, dy]) {
    return dx < 0 ? rect.right <= bounds.left + 1 : dx > 0 ? rect.left >= bounds.right - 1 : dy < 0 ? rect.bottom <= bounds.top + 1 : rect.top >= bounds.bottom - 1;
  }
  function moveCursor(s, cursor, direction) {
    var _a, _b, _c, _d;
    const bounds = s.dom.bounds.board.bounds();
    if (!bounds || !bounds.width || !bounds.height) return;
    if (isKey(cursor)) {
      const [x, y] = screenPos(s, cursor);
      const next = [x + direction[0], y + direction[1]];
      if (next[0] >= 0 && next[0] < s.dimensions.files && next[1] >= 0 && next[1] < s.dimensions.ranks) {
        s.keyboard.current = screenKey(s, next);
        return;
      }
      const targets = [];
      for (const [slot, rect] of s.dom.bounds.hands.bounds()) {
        if (beyond(rect, bounds, direction))
          targets.push(
            ...handTargets(s, slot === "bottom" ? s.orientation : opposite(s.orientation))
          );
      }
      const origin = computeSquareCenter(cursor, sentePov(s.orientation), s.dimensions, bounds);
      s.keyboard.current = (_b = (_a = nearest(targets, origin)) == null ? void 0 : _a.cursor) != null ? _b : cursor;
    } else {
      const rect = s.dom.bounds.hands.pieceBounds().get(pieceNameOf(cursor));
      if (!rect || !rect.width || !rect.height) {
        s.keyboard.current = void 0;
        currentCursor(s);
        return;
      }
      const origin = center(rect);
      const [dx, dy] = direction;
      const targets = handTargets(s, cursor.color).filter((target) => {
        const x = target.center[0] - origin[0];
        const y = target.center[1] - origin[1];
        const forward = x * dx + y * dy;
        const sideways = Math.abs(x * dy - y * dx);
        return forward > 1 && sideways <= forward + 1;
      });
      if (dx > 0 && origin[0] < bounds.left || dx < 0 && origin[0] > bounds.right || dy > 0 && origin[1] < bounds.top || dy < 0 && origin[1] > bounds.bottom) {
        const x = Math.max(
          0,
          Math.min(
            s.dimensions.files - 1,
            Math.floor((origin[0] - bounds.left) / bounds.width * s.dimensions.files)
          )
        );
        const y = Math.max(
          0,
          Math.min(
            s.dimensions.ranks - 1,
            Math.floor((origin[1] - bounds.top) / bounds.height * s.dimensions.ranks)
          )
        );
        const key = screenKey(s, [x, y]);
        targets.push({
          cursor: key,
          center: computeSquareCenter(key, sentePov(s.orientation), s.dimensions, bounds)
        });
      }
      s.keyboard.current = (_d = (_c = nearest(targets, origin)) == null ? void 0 : _c.cursor) != null ? _d : cursor;
    }
  }
  function activate(s, cursor) {
    unsetPremove(s);
    unsetPredrop(s);
    const wasSelected = isKey(cursor) ? s.selected === cursor : !!s.selectedPiece && samePiece(s.selectedPiece, cursor);
    if (!isKey(cursor)) {
      if (s.selectable.deleteOnTouch) {
        removeFromHand(s, cursor);
        unselect(s);
        callUserFunction(s.events.change);
      } else selectPiece(s, cursor, false, true);
    } else if (s.selectable.deleteOnTouch) deletePiece(s, cursor);
    else if (!(s.selected && promotionDialogMove(s, s.selected, cursor)) && !(s.selectedPiece && promotionDialogDrop(s, s.selectedPiece, cursor))) {
      anim((state) => selectSquare(state, cursor, void 0, !state.droppable.spare), s);
    }
    if (wasSelected && s.draggable.enabled) {
      if (isKey(cursor) && s.selected === cursor) {
        callUserFunction(s.events.unselect, cursor);
        unselect(s);
      } else if (!isKey(cursor) && s.selectedPiece && samePiece(s.selectedPiece, cursor)) {
        callUserFunction(s.events.pieceUnselect, cursor);
        unselect(s);
      }
    }
  }

  // src/events.ts
  function clearBounds(s) {
    s.dom.bounds.board.bounds.clear();
    s.dom.bounds.hands.bounds.clear();
    s.dom.bounds.hands.pieceBounds.clear();
  }
  function refreshBounds(s) {
    clearBounds(s);
    if (usesBounds(s.drawable.shapes.concat(s.drawable.autoShapes))) s.dom.redrawShapes();
  }
  function onResize(s) {
    return () => refreshBounds(s);
  }
  function bindBoard(s, boardEls) {
    observeResize(s, boardEls.board);
    const unbinds = [];
    if (!s.viewOnly) {
      const piecesEl = boardEls.pieces;
      const promotionEl = boardEls.promotion;
      const onStart = startDragOrDraw(s);
      for (const ev of ["touchstart", "mousedown"])
        unbinds.push(unbindable(piecesEl, ev, onStart, { passive: false }));
      unbinds.push(
        unbindable(piecesEl, "contextmenu", (e) => {
          if (s.disableContextMenu || s.drawable.enabled) e.preventDefault();
        })
      );
      if (promotionEl) {
        const pieceSelection = (e) => promote(s, e);
        unbinds.push(unbindable(promotionEl, "click", pieceSelection));
        unbinds.push(
          unbindable(promotionEl, "contextmenu", (e) => {
            if (s.disableContextMenu) e.preventDefault();
          })
        );
      }
      unbinds.push(bindKeyboard(s, boardEls.board));
    }
    return () => {
      unbinds.forEach((f) => {
        f();
      });
    };
  }
  function bindHand(s, handEl) {
    observeResize(s, handEl);
    const unbinds = [];
    if (!s.viewOnly) {
      const onStart = startDragFromHand(s);
      for (const ev of ["mousedown", "touchstart"])
        unbinds.push(unbindable(handEl, ev, onStart, { passive: false }));
      unbinds.push(
        unbindable(handEl, "click", () => {
          if (s.promotion.current) {
            unselect(s);
            s.dom.redraw();
          }
        }),
        unbindable(handEl, "contextmenu", (e) => {
          if (s.disableContextMenu || s.drawable.enabled) e.preventDefault();
        })
      );
      unbinds.push(unbindable(handEl, "mousedown", () => focusBoard(s), { capture: true }));
    }
    return () => {
      unbinds.forEach((f) => {
        f();
      });
    };
  }
  function observeResize(s, el) {
    if ("ResizeObserver" in window) {
      if (!s.dom.resizeObserver) s.dom.resizeObserver = new ResizeObserver(onResize(s));
      s.dom.resizeObserver.observe(el);
    }
  }
  function bindDocument(s) {
    const unbinds = [];
    unbinds.push(() => {
      var _a;
      return (_a = s.dom.resizeObserver) == null ? void 0 : _a.disconnect();
    });
    unbinds.push(unbindable(document.body, "shogiground.resize", onResize(s)));
    if (!s.viewOnly) {
      const onmove = dragOrDraw(s, move2, move);
      const onend = dragOrDraw(s, end2, end);
      const oncancel = dragOrDraw(s, cancel2, cancel);
      for (const ev of ["touchmove", "mousemove"])
        unbinds.push(unbindable(document, ev, onmove));
      for (const ev of ["touchend", "mouseup"])
        unbinds.push(unbindable(document, ev, onend));
      unbinds.push(unbindable(document, "touchcancel", oncancel));
      unbinds.push(
        unbindable(document, "scroll", () => clearBounds(s), { capture: true, passive: true })
      );
      unbinds.push(unbindable(window, "resize", () => clearBounds(s), { passive: true }));
    }
    return () => unbinds.forEach((f) => {
      f();
    });
  }
  function unbindable(el, eventName, callback, options) {
    el.addEventListener(eventName, callback, options);
    return () => el.removeEventListener(eventName, callback, options);
  }
  function startDragOrDraw(s) {
    return (e) => {
      clearBounds(s);
      if (s.draggable.current) cancel2(s);
      else if (s.drawable.current) cancel(s);
      else if (e.shiftKey || isRightButton(e) || s.drawable.forced) {
        if (s.drawable.enabled) start(s, e);
      } else if (!s.viewOnly && !unwantedEvent(e)) start2(s, e);
    };
  }
  function dragOrDraw(s, withDrag, withDraw) {
    return (e) => {
      if (s.drawable.current) {
        if (s.drawable.enabled) withDraw(s, e);
      } else if (!s.viewOnly) withDrag(s, e);
    };
  }
  function startDragFromHand(s) {
    return (e) => {
      if (s.promotion.current) return;
      clearBounds(s);
      const pos = eventPosition(e);
      const piece = pos && getHandPieceAtDomPos(pos, s.hands.roles, s.dom.bounds.hands.pieceBounds());
      if (piece) {
        if (s.draggable.current) cancel2(s);
        else if (s.drawable.current) cancel(s);
        else if (isMiddleButton(e)) {
          if (s.drawable.enabled) {
            if (e.cancelable !== false) e.preventDefault();
            setDrawPiece(s, piece);
          }
        } else if (e.shiftKey || isRightButton(e) || s.drawable.forced) {
          if (s.drawable.enabled) startFromHand(s, piece, e);
        } else if (!s.viewOnly && !unwantedEvent(e)) {
          dragNewPiece(s, piece, e);
        }
      }
    };
  }
  function promote(s, e) {
    e.stopPropagation();
    const target = e.target;
    choosePromotion(
      s,
      target && isPieceNode(target) ? { color: target.sgColor, role: target.sgRole } : void 0
    );
  }

  // src/render.ts
  function render2(s, boardEls) {
    var _a, _b, _c;
    const asSente = sentePov(s.orientation);
    const scaleDown = s.scaleDownPieces ? 0.5 : 1;
    const posToTranslate = posToTranslateRel(s.dimensions);
    const squaresEl = boardEls.squares;
    const piecesEl = boardEls.pieces;
    const draggedEl = boardEls.dragged;
    const squareOverEl = boardEls.squareOver;
    const promotionEl = boardEls.promotion;
    const pieces = s.pieces;
    const curAnim = s.animation.current;
    const anims = curAnim ? curAnim.plan.anims : /* @__PURE__ */ new Map();
    const fadings = curAnim ? curAnim.plan.fadings : /* @__PURE__ */ new Map();
    const promotions = curAnim ? curAnim.plan.promotions : /* @__PURE__ */ new Map();
    const curDrag = s.draggable.current;
    const curPromKey = ((_a = s.promotion.current) == null ? void 0 : _a.dragged) ? s.selected : void 0;
    syncKeyboardState(s, boardEls);
    const squares = computeSquareClasses(s);
    const samePieces = /* @__PURE__ */ new Set();
    const movedPieces = /* @__PURE__ */ new Map();
    if (!curDrag && (draggedEl == null ? void 0 : draggedEl.sgDragging)) {
      draggedEl.sgDragging = false;
      setDisplay(draggedEl, false);
      if (squareOverEl) setDisplay(squareOverEl, false);
    }
    let k;
    let el;
    let pieceAtKey;
    let elPieceName;
    let anim2;
    let fading;
    let prom;
    let pMvdset;
    let pMvd;
    el = piecesEl.firstElementChild;
    while (el) {
      if (isPieceNode(el)) {
        k = el.sgKey;
        pieceAtKey = pieces.get(k);
        anim2 = anims.get(k);
        fading = fadings.get(k);
        prom = promotions.get(k);
        elPieceName = pieceNameOf({ color: el.sgColor, role: el.sgRole });
        if (((curDrag == null ? void 0 : curDrag.started) && ((_b = curDrag.fromBoard) == null ? void 0 : _b.orig) === k || curPromKey && curPromKey === k) && !el.sgGhost) {
          el.sgGhost = true;
          el.classList.add("ghost");
        } else if (el.sgGhost && (!curDrag || ((_c = curDrag.fromBoard) == null ? void 0 : _c.orig) !== k) && (!curPromKey || curPromKey !== k)) {
          el.sgGhost = false;
          el.classList.remove("ghost");
          setDisplay(el, true);
        }
        if (el.sgGhost) setDisplay(el, s.draggable.showGhost || curPromKey === k);
        if (!fading && el.sgFading) {
          el.sgFading = false;
          el.classList.remove("fading");
        }
        if (pieceAtKey) {
          if (anim2 && el.sgAnimating && (elPieceName === pieceNameOf(pieceAtKey) || prom && elPieceName === pieceNameOf(prom))) {
            const pos = key2pos(k);
            pos[0] += anim2[2];
            pos[1] += anim2[3];
            translateRel(el, posToTranslate(pos, asSente), scaleDown);
            el.sgScaledDown = s.scaleDownPieces;
          } else if (el.sgAnimating || el.sgScaledDown !== s.scaleDownPieces) {
            if (el.sgAnimating) {
              el.sgAnimating = false;
              el.classList.remove("anim");
            }
            translateRel(el, posToTranslate(key2pos(k), asSente), scaleDown);
            el.sgScaledDown = s.scaleDownPieces;
          }
          if (elPieceName === pieceNameOf(pieceAtKey) && (!fading || !el.sgFading)) {
            samePieces.add(k);
          } else {
            if (fading && elPieceName === pieceNameOf(fading)) {
              el.sgFading = true;
              el.classList.add("fading");
            } else if (prom && elPieceName === pieceNameOf(prom)) {
              samePieces.add(k);
            } else {
              appendValue(movedPieces, elPieceName, el);
            }
          }
        } else {
          appendValue(movedPieces, elPieceName, el);
        }
      }
      el = el.nextElementSibling;
    }
    let sqEl = squaresEl.firstElementChild;
    while (sqEl && isSquareNode(sqEl)) {
      sqEl.className = squares.get(sqEl.sgKey) || "";
      sqEl = sqEl.nextElementSibling;
    }
    for (const [k2, p] of pieces) {
      const piece = promotions.get(k2) || p;
      anim2 = anims.get(k2);
      if (!samePieces.has(k2)) {
        pMvdset = movedPieces.get(pieceNameOf(piece));
        pMvd = pMvdset == null ? void 0 : pMvdset.pop();
        if (pMvd) {
          pMvd.sgKey = k2;
          if (pMvd.sgFading) {
            pMvd.sgFading = false;
            pMvd.classList.remove("fading");
          }
          const pos = key2pos(k2);
          if (anim2) {
            pMvd.sgAnimating = true;
            pMvd.classList.add("anim");
            pos[0] += anim2[2];
            pos[1] += anim2[3];
          }
          translateRel(pMvd, posToTranslate(pos, asSente), scaleDown);
          pMvd.sgScaledDown = s.scaleDownPieces;
        } else {
          const pieceNode = createEl("piece", pieceNameOf(p));
          const pos = key2pos(k2);
          pieceNode.sgColor = p.color;
          pieceNode.sgRole = p.role;
          pieceNode.sgKey = k2;
          if (anim2) {
            pieceNode.sgAnimating = true;
            pos[0] += anim2[2];
            pos[1] += anim2[3];
          }
          translateRel(pieceNode, posToTranslate(pos, asSente), scaleDown);
          pieceNode.sgScaledDown = s.scaleDownPieces;
          piecesEl.appendChild(pieceNode);
        }
      }
    }
    for (const nodes of movedPieces.values()) {
      for (const node of nodes) {
        piecesEl.removeChild(node);
      }
    }
    if (promotionEl) renderPromotion(s, promotionEl);
    renderKeyboard(s, boardEls);
  }
  function appendValue(map, key, value) {
    const arr = map.get(key);
    if (arr) arr.push(value);
    else map.set(key, [value]);
  }
  function computeSquareClasses(s) {
    var _a, _b;
    const squares = /* @__PURE__ */ new Map();
    if (s.keyboard.enabled && !s.viewOnly && !s.promotion.current && isKey(s.keyboard.current))
      addSquare(
        squares,
        s.keyboard.current,
        `keyboard-cursor${s.keyboard.focused ? " keyboard-focused" : ""}`
      );
    if (s.lastDests && s.highlight.lastDests)
      for (const k of s.lastDests) addSquare(squares, k, "last-dest");
    if (s.checks && s.highlight.check)
      for (const check of s.checks) addSquare(squares, check, "check");
    if (s.hovered) addSquare(squares, s.hovered, "hover");
    if (s.selected) {
      if (s.activeColor === "both" || s.activeColor === s.turnColor)
        addSquare(squares, s.selected, "selected");
      else addSquare(squares, s.selected, "preselected");
      if (s.movable.showDests) {
        const dests = (_a = s.movable.dests) == null ? void 0 : _a.get(s.selected);
        if (dests)
          for (const k of dests) {
            addSquare(squares, k, `dest${s.pieces.has(k) ? " oc" : ""}`);
          }
      }
      if (s.premovable.showDests) {
        for (const k of premoveDests(s, s.selected)) {
          addSquare(squares, k, `pre-dest${s.pieces.has(k) ? " oc" : ""}`);
        }
      }
    } else if (s.selectedPiece) {
      if (s.droppable.showDests) {
        const dests = (_b = s.droppable.dests) == null ? void 0 : _b.get(pieceNameOf(s.selectedPiece));
        if (dests)
          for (const k of dests) {
            addSquare(squares, k, "dest");
          }
      }
      if (s.predroppable.showDests) {
        for (const k of predropDests(s, s.selectedPiece)) {
          addSquare(squares, k, `pre-dest${s.pieces.has(k) ? " oc" : ""}`);
        }
      }
    }
    const premove = s.premovable.current;
    if (premove) {
      addSquare(squares, premove.orig, "current-pre");
      addSquare(squares, premove.dest, `current-pre${premove.prom ? " prom" : ""}`);
    } else if (s.predroppable.current)
      addSquare(
        squares,
        s.predroppable.current.key,
        `current-pre${s.predroppable.current.prom ? " prom" : ""}`
      );
    for (const sqh of s.drawable.squares) {
      addSquare(squares, sqh.key, sqh.className);
    }
    return squares;
  }
  function addSquare(squares, key, klass) {
    const classes = squares.get(key);
    if (classes) squares.set(key, `${classes} ${klass}`);
    else squares.set(key, klass);
  }
  function renderPromotion(s, promotionEl) {
    const cur = s.promotion.current;
    const key = cur == null ? void 0 : cur.key;
    const pieces = cur ? [cur.promotedPiece, cur.piece] : [];
    const hash = promotionHash(!!cur, key, pieces);
    if (s.promotion.prevPromotionHash === hash) return;
    s.promotion.prevPromotionHash = hash;
    if (key) {
      const asSente = sentePov(s.orientation);
      const initPos = key2pos(key);
      const color = cur.piece.color;
      const promotionSquare = createEl("sg-promotion-square");
      const promotionChoices = createEl("sg-promotion-choices");
      if (s.orientation !== color) promotionChoices.classList.add("reversed");
      translateRel(promotionSquare, posToTranslateRel(s.dimensions)(initPos, asSente), 1);
      for (const p of pieces) {
        const pieceNode = createEl("piece", pieceNameOf(p));
        pieceNode.sgColor = p.color;
        pieceNode.sgRole = p.role;
        promotionChoices.appendChild(pieceNode);
      }
      promotionEl.innerHTML = "";
      promotionSquare.appendChild(promotionChoices);
      promotionEl.appendChild(promotionSquare);
      setDisplay(promotionEl, true);
    } else {
      setDisplay(promotionEl, false);
    }
  }
  function promotionHash(active, key, pieces) {
    return [active, key, pieces.map((p) => pieceNameOf(p)).join(" ")].join(" ");
  }

  // src/coords.ts
  function coords(notation) {
    switch (notation) {
      case "dizhi":
        return [
          "",
          "",
          "",
          "",
          "亥",
          "戌",
          "酉",
          "申",
          "未",
          "午",
          "巳",
          "辰",
          "卯",
          "寅",
          "丑",
          "子"
        ];
      case "japanese":
        return [
          "十六",
          "十五",
          "十四",
          "十三",
          "十二",
          "十一",
          "十",
          "九",
          "八",
          "七",
          "六",
          "五",
          "四",
          "三",
          "二",
          "一"
        ];
      case "engine":
        return ["p", "o", "n", "m", "l", "k", "j", "i", "h", "g", "f", "e", "d", "c", "b", "a"];
      case "hex":
        return ["10", "f", "e", "d", "c", "b", "a", "9", "8", "7", "6", "5", "4", "3", "2", "1"];
      default:
        return [
          "16",
          "15",
          "14",
          "13",
          "12",
          "11",
          "10",
          "9",
          "8",
          "7",
          "6",
          "5",
          "4",
          "3",
          "2",
          "1"
        ];
    }
  }

  // src/wrap.ts
  function wrapBoard(boardWrap, s) {
    const board = createEl("sg-board");
    const squares = renderSquares(s.dimensions, s.orientation);
    board.appendChild(squares);
    const pieces = createEl("sg-pieces");
    board.appendChild(pieces);
    let dragged;
    let promotion;
    let squareOver;
    if (!s.viewOnly) {
      dragged = createEl("piece");
      setDisplay(dragged, false);
      board.appendChild(dragged);
      promotion = createEl("sg-promotion");
      setDisplay(promotion, false);
      board.appendChild(promotion);
      squareOver = createEl("sg-square-over");
      setDisplay(squareOver, false);
      board.appendChild(squareOver);
    }
    let shapes;
    if (s.drawable.visible) {
      const svg = setAttributes(createSVGElement("svg"), {
        class: "sg-shapes",
        viewBox: `-${s.squareRatio[0] / 2} -${s.squareRatio[1] / 2} ${s.dimensions.files * s.squareRatio[0]} ${s.dimensions.ranks * s.squareRatio[1]}`
      });
      svg.appendChild(createSVGElement("defs"));
      svg.appendChild(createSVGElement("g"));
      const customSvg = setAttributes(createSVGElement("svg"), {
        class: "sg-custom-svgs",
        viewBox: `0 0 ${s.dimensions.files * s.squareRatio[0]} ${s.dimensions.ranks * s.squareRatio[1]}`
      });
      customSvg.appendChild(createSVGElement("g"));
      const freePieces = createEl("sg-free-pieces");
      board.appendChild(svg);
      board.appendChild(customSvg);
      board.appendChild(freePieces);
      shapes = {
        svg,
        freePieces,
        customSvg
      };
    }
    if (s.coordinates.enabled) {
      const orientClass = s.orientation === "gote" ? " gote" : "";
      const ranks2 = coords(s.coordinates.ranks);
      const files2 = coords(s.coordinates.files);
      board.appendChild(renderCoords(ranks2, `ranks${orientClass}`, s.dimensions.ranks));
      board.appendChild(renderCoords(files2, `files${orientClass}`, s.dimensions.files));
    }
    boardWrap.innerHTML = "";
    const dimCls = `d-${s.dimensions.files}x${s.dimensions.ranks}`;
    for (const c of Array.from(boardWrap.classList)) {
      if (/^d-\d+x\d+$/.test(c) && c !== dimCls) boardWrap.classList.remove(c);
    }
    boardWrap.classList.add("sg-wrap", dimCls);
    for (const c of colors) boardWrap.classList.toggle(`orientation-${c}`, s.orientation === c);
    boardWrap.classList.toggle("manipulable", !s.viewOnly);
    boardWrap.appendChild(board);
    let hands;
    if (s.hands.inlined) {
      const handWrapTop = createEl("sg-hand-wrap", "inlined");
      const handWrapBottom = createEl("sg-hand-wrap", "inlined");
      boardWrap.insertBefore(handWrapBottom, board.nextElementSibling);
      boardWrap.insertBefore(handWrapTop, board);
      hands = {
        top: handWrapTop,
        bottom: handWrapBottom
      };
    }
    return {
      board,
      squares,
      pieces,
      promotion,
      squareOver,
      dragged,
      shapes,
      hands
    };
  }
  function wrapHand(handWrap, pos, s) {
    const hand = renderHand2(pos === "top" ? opposite(s.orientation) : s.orientation, s.hands.roles);
    handWrap.innerHTML = "";
    const roleCntCls = `r-${s.hands.roles.length}`;
    for (const c of Array.from(handWrap.classList)) {
      if (/^r-\d+$/.test(c) && c !== roleCntCls) handWrap.classList.remove(c);
    }
    handWrap.classList.add("sg-hand-wrap", `hand-${pos}`, roleCntCls);
    handWrap.appendChild(hand);
    for (const c of colors) handWrap.classList.toggle(`orientation-${c}`, s.orientation === c);
    handWrap.classList.toggle("manipulable", !s.viewOnly);
    return hand;
  }
  function renderCoords(elems, className, trim) {
    const el = createEl("coords", className);
    let f;
    for (const elem of elems.slice(-trim)) {
      f = createEl("coord");
      f.textContent = elem;
      el.appendChild(f);
    }
    return el;
  }
  function renderSquares(dims, orientation) {
    const squares = createEl("sg-squares");
    for (let i = 0; i < dims.ranks * dims.files; i++) {
      const sq = createEl("sq");
      sq.sgKey = orientation === "sente" ? pos2key([dims.files - 1 - i % dims.files, Math.floor(i / dims.files)]) : pos2key([i % dims.files, dims.ranks - 1 - Math.floor(i / dims.files)]);
      squares.appendChild(sq);
    }
    return squares;
  }
  function renderHand2(color, roles) {
    const hand = createEl("sg-hand");
    for (const role of roles) {
      const piece = { role, color };
      const wrapEl = createEl("sg-hp-wrap");
      const pieceEl = createEl("piece", pieceNameOf(piece));
      pieceEl.sgColor = color;
      pieceEl.sgRole = role;
      wrapEl.appendChild(pieceEl);
      hand.appendChild(wrapEl);
    }
    return hand;
  }

  // src/dom.ts
  function attachBoard(state, boardWrap) {
    var _a;
    const restoreFocus = state.keyboard.enabled && !state.viewOnly && ((_a = state.dom.elements.board) == null ? void 0 : _a.board) === document.activeElement;
    detachElements({ board: true }, state, true);
    const elements = wrapBoard(boardWrap, state);
    if (elements.hands) attachHands(state, elements.hands.top, elements.hands.bottom);
    state.dom.wrapElements.board = boardWrap;
    state.dom.elements.board = elements;
    state.dom.bounds.board.bounds.clear();
    state.dom.elementUnbinds.set(elements.board, bindBoard(state, elements));
    state.drawable.prevSvgHash = "";
    state.promotion.prevPromotionHash = "";
    render2(state, elements);
    if (restoreFocus) elements.board.focus({ preventScroll: true });
  }
  function attachHands(state, handTopWrap, handBottomWrap) {
    var _a, _b, _c, _d;
    if (handTopWrap) (_b = (_a = state.dom.elements.hands) == null ? void 0 : _a.top) == null ? void 0 : _b.remove();
    if (handBottomWrap) (_d = (_c = state.dom.elements.hands) == null ? void 0 : _c.bottom) == null ? void 0 : _d.remove();
    detachElements({ hands: { top: !!handTopWrap, bottom: !!handBottomWrap } }, state, true);
    if (!state.dom.elements.hands) state.dom.elements.hands = {};
    if (handTopWrap) {
      const handTop = wrapHand(handTopWrap, "top", state);
      state.dom.elements.hands.top = handTop;
      state.dom.elementUnbinds.set(handTop, bindHand(state, handTop));
      renderHand(state, handTop);
    }
    if (handBottomWrap) {
      const handBottom = wrapHand(handBottomWrap, "bottom", state);
      state.dom.elements.hands.bottom = handBottom;
      state.dom.elementUnbinds.set(handBottom, bindHand(state, handBottom));
      renderHand(state, handBottom);
    }
    if (handTopWrap || handBottomWrap) {
      state.dom.bounds.hands.bounds.clear();
      state.dom.bounds.hands.pieceBounds.clear();
    }
  }
  function redrawAll(wrapElements, state) {
    var _a, _b, _c, _d, _e, _f, _g;
    if (state.dom.destroyed) return;
    if (wrapElements.hands) {
      if (!state.dom.wrapElements.hands) state.dom.wrapElements.hands = {};
      if (wrapElements.hands.top) state.dom.wrapElements.hands.top = wrapElements.hands.top;
      if (wrapElements.hands.bottom) state.dom.wrapElements.hands.bottom = wrapElements.hands.bottom;
    }
    if (wrapElements.board) attachBoard(state, wrapElements.board);
    if (wrapElements.hands && !state.hands.inlined)
      attachHands(state, wrapElements.hands.top, wrapElements.hands.bottom);
    else if (state.hands.inlined && !state.dom.elements.board) {
      (_b = (_a = state.dom.elements.hands) == null ? void 0 : _a.top) == null ? void 0 : _b.remove();
      (_d = (_c = state.dom.elements.hands) == null ? void 0 : _c.bottom) == null ? void 0 : _d.remove();
      detachElements({ hands: { top: true, bottom: true } }, state, true);
    }
    state.dom.redrawShapes();
    const hands = state.hands.inlined && wrapElements.board ? (_e = state.dom.elements.board) == null ? void 0 : _e.hands : wrapElements.hands;
    if (state.events.insert)
      state.events.insert(wrapElements.board && state.dom.elements.board, {
        top: (hands == null ? void 0 : hands.top) && ((_f = state.dom.elements.hands) == null ? void 0 : _f.top),
        bottom: (hands == null ? void 0 : hands.bottom) && ((_g = state.dom.elements.hands) == null ? void 0 : _g.bottom)
      });
  }
  function detachElements(web, state, keepWrapElements = false) {
    var _a, _b, _c, _d, _e, _f, _g;
    const inlineHands = web.board ? (_a = state.dom.elements.board) == null ? void 0 : _a.hands : void 0;
    const detachTop = ((_b = web.hands) == null ? void 0 : _b.top) || !!(inlineHands == null ? void 0 : inlineHands.top) && inlineHands.top.firstElementChild === ((_c = state.dom.elements.hands) == null ? void 0 : _c.top);
    const detachBottom = ((_d = web.hands) == null ? void 0 : _d.bottom) || !!(inlineHands == null ? void 0 : inlineHands.bottom) && inlineHands.bottom.firstElementChild === ((_e = state.dom.elements.hands) == null ? void 0 : _e.bottom);
    if (!keepWrapElements) {
      if (web.board) state.dom.wrapElements.board = void 0;
      if (((_f = web.hands) == null ? void 0 : _f.top) && state.dom.wrapElements.hands)
        state.dom.wrapElements.hands.top = void 0;
      if (((_g = web.hands) == null ? void 0 : _g.bottom) && state.dom.wrapElements.hands)
        state.dom.wrapElements.hands.bottom = void 0;
    }
    if (web.board) {
      if (state.dom.elements.board) unbindElement(state, state.dom.elements.board.board);
      state.dom.elements.board = void 0;
      state.dom.bounds.board.bounds.clear();
    }
    if (state.dom.elements.hands) {
      if (detachTop) {
        if (state.dom.elements.hands.top) unbindElement(state, state.dom.elements.hands.top);
        state.dom.elements.hands.top = void 0;
      }
      if (detachBottom) {
        if (state.dom.elements.hands.bottom) unbindElement(state, state.dom.elements.hands.bottom);
        state.dom.elements.hands.bottom = void 0;
      }
      if (detachTop || detachBottom) {
        state.dom.bounds.hands.bounds.clear();
        state.dom.bounds.hands.pieceBounds.clear();
      }
    }
  }
  function unbindElement(state, el) {
    var _a, _b;
    (_a = state.dom.elementUnbinds.get(el)) == null ? void 0 : _a();
    state.dom.elementUnbinds.delete(el);
    (_b = state.dom.resizeObserver) == null ? void 0 : _b.unobserve(el);
  }

  // src/api.ts
  function start3(state) {
    return {
      attach(wrapElements) {
        redrawAll(wrapElements, state);
      },
      detach(wrapElementsBoolean) {
        detachElements(wrapElementsBoolean, state);
      },
      set(update, skipAnimation) {
        var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k;
        if (state.dom.destroyed) return;
        const config = __spreadProps(__spreadValues({}, update), { viewOnly: (_a = update.viewOnly) != null ? _a : state.viewOnly });
        const changed = (value, current) => value !== void 0 && value !== current;
        const viewOnlyChanged = changed(config.viewOnly, state.viewOnly);
        const newDims = ((_b = config.sfen) == null ? void 0 : _b.board) && inferDimensions(config.sfen.board);
        const toRedraw = viewOnlyChanged || changed(config.orientation, state.orientation) || changed((_c = config.coordinates) == null ? void 0 : _c.enabled, state.coordinates.enabled) || changed((_d = config.coordinates) == null ? void 0 : _d.files, state.coordinates.files) || changed((_e = config.coordinates) == null ? void 0 : _e.ranks, state.coordinates.ranks) || changed((_f = config.drawable) == null ? void 0 : _f.visible, state.drawable.visible) || changed((_g = config.hands) == null ? void 0 : _g.inlined, state.hands.inlined) || !!((_h = config.squareRatio) == null ? void 0 : _h.some((value, i) => value !== state.squareRatio[i])) || !!(newDims && (newDims.files !== state.dimensions.files || newDims.ranks !== state.dimensions.ranks)) || !!(((_i = config.hands) == null ? void 0 : _i.roles) && (config.hands.roles.length !== state.hands.roles.length || config.hands.roles.some((r, i) => r !== state.hands.roles[i])));
        if (toRedraw || ((_j = config.drawable) == null ? void 0 : _j.enabled) === false) state.drawable.current = void 0;
        if (toRedraw) {
          reset(state);
          configure(state, config);
          if (viewOnlyChanged) {
            state.dom.unbind();
            state.dom.unbind = bindDocument(state);
          }
          redrawAll(state.dom.wrapElements, state);
        } else {
          applyAnimation(state, config);
          if (skipAnimation) state.animation.current = void 0;
          (((_k = config.sfen) == null ? void 0 : _k.board) && !skipAnimation ? anim : render)(
            (state2) => configure(state2, config),
            state
          );
        }
      },
      state,
      getBoardSfen: () => boardToSfen(state.pieces, state.dimensions, state.forsyth.toForsyth),
      getHandsSfen: () => handsToSfen(state.hands.handMap, state.hands.roles, state.forsyth.toForsyth),
      toggleOrientation() {
        toggleOrientation(state);
        redrawAll(state.dom.wrapElements, state);
      },
      move(orig, dest, prom) {
        anim(
          (state2) => baseMove(state2, orig, dest, prom || state2.promotion.forceMovePromotion(orig, dest)),
          state
        );
      },
      drop(piece, key, prom, spare) {
        anim(
          (state2) => baseDrop(
            state2,
            piece,
            key,
            prom || state2.promotion.forceDropPromotion(piece, key),
            !!spare
          ),
          state
        );
      },
      setPieces(pieces) {
        anim((state2) => setPieces(state2, pieces), state);
      },
      addToHand(piece, count) {
        render((state2) => addToHand(state2, piece, count), state);
      },
      removeFromHand(piece, count) {
        render((state2) => {
          removeFromHand(state2, piece, count);
          unselectMissingPiece(state2);
        }, state);
      },
      selectSquare(key, prom, force) {
        if (key) anim((state2) => selectSquare(state2, key, prom, force), state);
        else if (state.selected) {
          unselect(state);
          state.dom.redraw();
        }
      },
      selectPiece(piece, spare, force) {
        if (piece) render((state2) => selectPiece(state2, piece, spare, force, true), state);
        else if (state.selectedPiece) {
          unselect(state);
          state.dom.redraw();
        }
      },
      playPremove() {
        if (state.premovable.current) {
          if (anim(playPremove, state)) return true;
          state.dom.redraw();
        }
        return false;
      },
      playPredrop() {
        if (state.predroppable.current) {
          if (anim(playPredrop, state)) return true;
          state.dom.redraw();
        }
        return false;
      },
      cancelPremove() {
        render(unsetPremove, state);
      },
      cancelPredrop() {
        render(unsetPredrop, state);
      },
      cancelMoveOrDrop() {
        render((state2) => {
          cancelMoveOrDrop(state2);
          cancel2(state2);
        }, state);
      },
      stop() {
        render((state2) => {
          stop(state2);
        }, state);
      },
      setAutoShapes(shapes) {
        render((state2) => {
          state2.drawable.autoShapes = shapes.slice();
        }, state);
      },
      setShapes(shapes) {
        render((state2) => {
          state2.drawable.shapes = shapes.slice();
        }, state);
      },
      setSquareHighlights(squares) {
        render((state2) => {
          state2.drawable.squares = squares;
        }, state);
      },
      dragNewPiece(piece, event, spare) {
        clearBounds(state);
        dragNewPiece(state, piece, event, spare);
      },
      refreshBounds() {
        refreshBounds(state);
      },
      destroy() {
        stop(state);
        state.drawable.current = void 0;
        state.dom.elementUnbinds.forEach((unbind) => {
          unbind();
        });
        state.dom.elementUnbinds.clear();
        state.dom.unbind();
        state.dom.destroyed = true;
      }
    };
  }

  // src/redraw.ts
  function redrawShapesNow(state) {
    var _a;
    if ((_a = state.dom.elements.board) == null ? void 0 : _a.shapes)
      renderShapes(
        state,
        state.dom.elements.board.shapes.svg,
        state.dom.elements.board.shapes.customSvg,
        state.dom.elements.board.shapes.freePieces
      );
  }
  function redrawNow(state, skipShapes) {
    const boardEls = state.dom.elements.board;
    if (boardEls) {
      render2(state, boardEls);
      if (!skipShapes) redrawShapesNow(state);
    }
    const handEls = state.dom.elements.hands;
    if (handEls) {
      if (handEls.top) renderHand(state, handEls.top);
      if (handEls.bottom) renderHand(state, handEls.bottom);
    }
  }

  // src/state.ts
  function defaults() {
    return {
      pieces: /* @__PURE__ */ new Map(),
      dimensions: { files: 9, ranks: 9 },
      orientation: "sente",
      turnColor: "sente",
      activeColor: "both",
      viewOnly: false,
      squareRatio: [11, 12],
      disableContextMenu: true,
      blockTouchScroll: false,
      scaleDownPieces: true,
      coordinates: { enabled: true, files: "numeric", ranks: "numeric" },
      highlight: { lastDests: true, check: true, checkRoles: ["king"], hovered: false },
      animation: { enabled: true, hands: true, duration: 250 },
      hands: {
        inlined: false,
        handMap: /* @__PURE__ */ new Map([
          ["sente", /* @__PURE__ */ new Map()],
          ["gote", /* @__PURE__ */ new Map()]
        ]),
        roles: ["rook", "bishop", "gold", "silver", "knight", "lance", "pawn"]
      },
      movable: { free: true, showDests: true, events: {} },
      droppable: { free: true, showDests: true, spare: false, events: {} },
      premovable: { enabled: true, showDests: true, events: {} },
      predroppable: { enabled: true, showDests: true, events: {} },
      draggable: {
        enabled: true,
        distance: 3,
        autoDistance: true,
        showGhost: true,
        showTouchSquareOverlay: true,
        deleteOnDropOff: false,
        addToHandOnDropOff: false
      },
      selectable: { enabled: true, forceSpares: false, deleteOnTouch: false, addSparesToHand: false },
      keyboard: { enabled: false, focused: false },
      promotion: {
        movePromotionDialog: () => false,
        forceMovePromotion: () => false,
        dropPromotionDialog: () => false,
        forceDropPromotion: () => false,
        promotesTo: () => void 0,
        unpromotesTo: () => void 0,
        events: {},
        prevPromotionHash: ""
      },
      forsyth: {},
      events: {},
      drawable: {
        enabled: true,
        // can draw
        visible: true,
        // can view
        forced: false,
        // can only draw
        eraseOnClick: true,
        shapes: [],
        autoShapes: [],
        squares: [],
        prevSvgHash: ""
      }
    };
  }

  // src/shogiground.ts
  function Shogiground(config, wrapElements) {
    const state = defaults();
    configure(state, config || {});
    const redrawStateNow = (skipShapes) => {
      redrawNow(state, skipShapes);
    };
    state.dom = {
      wrapElements: {},
      elements: {},
      bounds: {
        board: {
          bounds: memo(() => {
            var _a;
            return (_a = state.dom.elements.board) == null ? void 0 : _a.pieces.getBoundingClientRect();
          })
        },
        hands: {
          bounds: memo(() => {
            const handsRects = /* @__PURE__ */ new Map();
            const handEls = state.dom.elements.hands;
            if (handEls == null ? void 0 : handEls.top) handsRects.set("top", handEls.top.getBoundingClientRect());
            if (handEls == null ? void 0 : handEls.bottom) handsRects.set("bottom", handEls.bottom.getBoundingClientRect());
            return handsRects;
          }),
          pieceBounds: memo(() => {
            const handPiecesRects = /* @__PURE__ */ new Map();
            const handEls = state.dom.elements.hands;
            if (handEls == null ? void 0 : handEls.top) {
              let wrapEl = handEls.top.firstElementChild;
              while (wrapEl) {
                const pieceEl = wrapEl.firstElementChild;
                const piece = { role: pieceEl.sgRole, color: pieceEl.sgColor };
                handPiecesRects.set(pieceNameOf(piece), pieceEl.getBoundingClientRect());
                wrapEl = wrapEl.nextElementSibling;
              }
            }
            if (handEls == null ? void 0 : handEls.bottom) {
              let wrapEl = handEls.bottom.firstElementChild;
              while (wrapEl) {
                const pieceEl = wrapEl.firstElementChild;
                const piece = { role: pieceEl.sgRole, color: pieceEl.sgColor };
                handPiecesRects.set(pieceNameOf(piece), pieceEl.getBoundingClientRect());
                wrapEl = wrapEl.nextElementSibling;
              }
            }
            return handPiecesRects;
          })
        }
      },
      redrawNow: redrawStateNow,
      redraw: debounceRedraw(redrawStateNow),
      redrawShapes: debounceRedraw(() => redrawShapesNow(state)),
      unbind: bindDocument(state),
      elementUnbinds: /* @__PURE__ */ new Map(),
      destroyed: false
    };
    if (wrapElements) redrawAll(wrapElements, state);
    return start3(state);
  }
  function debounceRedraw(f) {
    let redrawing = false;
    return (...args) => {
      if (redrawing) return;
      redrawing = true;
      requestAnimationFrame(() => {
        try {
          f(...args);
        } finally {
          redrawing = false;
        }
      });
    };
  }

  // src/index.ts
  var index_default = Shogiground;
  return __toCommonJS(index_exports);
})();
Shogiground = Shogiground.default;
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL2luZGV4LnRzIiwgIi4uL3NyYy9jb25zdGFudHMudHMiLCAiLi4vc3JjL3V0aWwudHMiLCAiLi4vc3JjL2FuaW0udHMiLCAiLi4vc3JjL2hhbmRzLnRzIiwgIi4uL3NyYy9ib2FyZC50cyIsICIuLi9zcmMvc2Zlbi50cyIsICIuLi9zcmMvY29uZmlnLnRzIiwgIi4uL3NyYy9zaGFwZXMudHMiLCAiLi4vc3JjL2RyYXcudHMiLCAiLi4vc3JjL2RyYWcudHMiLCAiLi4vc3JjL3Byb21vdGlvbi50cyIsICIuLi9zcmMva2V5Ym9hcmQudHMiLCAiLi4vc3JjL2V2ZW50cy50cyIsICIuLi9zcmMvcmVuZGVyLnRzIiwgIi4uL3NyYy9jb29yZHMudHMiLCAiLi4vc3JjL3dyYXAudHMiLCAiLi4vc3JjL2RvbS50cyIsICIuLi9zcmMvYXBpLnRzIiwgIi4uL3NyYy9yZWRyYXcudHMiLCAiLi4vc3JjL3N0YXRlLnRzIiwgIi4uL3NyYy9zaG9naWdyb3VuZC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiaW1wb3J0IHsgU2hvZ2lncm91bmQgfSBmcm9tICcuL3Nob2dpZ3JvdW5kLmpzJztcblxuZXhwb3J0IGRlZmF1bHQgU2hvZ2lncm91bmQ7XG4iLCAiaW1wb3J0IHR5cGUgeyBLZXkgfSBmcm9tICcuL3R5cGVzLmpzJztcblxuZXhwb3J0IGNvbnN0IGNvbG9ycyA9IFsnc2VudGUnLCAnZ290ZSddIGFzIGNvbnN0O1xuXG5leHBvcnQgY29uc3QgZmlsZXMgPSBbXG4gICcxJyxcbiAgJzInLFxuICAnMycsXG4gICc0JyxcbiAgJzUnLFxuICAnNicsXG4gICc3JyxcbiAgJzgnLFxuICAnOScsXG4gICcxMCcsXG4gICcxMScsXG4gICcxMicsXG4gICcxMycsXG4gICcxNCcsXG4gICcxNScsXG4gICcxNicsXG5dIGFzIGNvbnN0O1xuZXhwb3J0IGNvbnN0IHJhbmtzID0gW1xuICAnYScsXG4gICdiJyxcbiAgJ2MnLFxuICAnZCcsXG4gICdlJyxcbiAgJ2YnLFxuICAnZycsXG4gICdoJyxcbiAgJ2knLFxuICAnaicsXG4gICdrJyxcbiAgJ2wnLFxuICAnbScsXG4gICduJyxcbiAgJ28nLFxuICAncCcsXG5dIGFzIGNvbnN0O1xuXG5leHBvcnQgY29uc3QgYWxsS2V5czogcmVhZG9ubHkgS2V5W10gPSBBcnJheS5wcm90b3R5cGUuY29uY2F0KFxuICAuLi5yYW5rcy5tYXAoKHIpID0+IGZpbGVzLm1hcCgoZikgPT4gZiArIHIpKSxcbik7XG5cbmV4cG9ydCBjb25zdCBub3RhdGlvbnMgPSBbJ251bWVyaWMnLCAnamFwYW5lc2UnLCAnZW5naW5lJywgJ2hleCcsICdkaXpoaSddIGFzIGNvbnN0O1xuIiwgImltcG9ydCB7IGFsbEtleXMsIGNvbG9ycyB9IGZyb20gJy4vY29uc3RhbnRzLmpzJztcbmltcG9ydCB0eXBlICogYXMgc2cgZnJvbSAnLi90eXBlcy5qcyc7XG5cbmV4cG9ydCBjb25zdCBwb3Mya2V5ID0gKHBvczogc2cuUG9zKTogc2cuS2V5ID0+IGFsbEtleXNbcG9zWzBdICsgMTYgKiBwb3NbMV1dO1xuXG5leHBvcnQgY29uc3Qga2V5MnBvcyA9IChrOiBzZy5LZXkpOiBzZy5Qb3MgPT4ge1xuICBpZiAoay5sZW5ndGggPiAyKSByZXR1cm4gW2suY2hhckNvZGVBdCgxKSAtIDM5LCBrLmNoYXJDb2RlQXQoMikgLSA5N107XG4gIGVsc2UgcmV0dXJuIFtrLmNoYXJDb2RlQXQoMCkgLSA0OSwgay5jaGFyQ29kZUF0KDEpIC0gOTddO1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIG1lbW88QT4oZjogKCkgPT4gQSk6IHNnLk1lbW88QT4ge1xuICBsZXQgdjogQSB8IHVuZGVmaW5lZDtcbiAgY29uc3QgcmV0ID0gKCk6IEEgPT4ge1xuICAgIGlmICh2ID09PSB1bmRlZmluZWQpIHYgPSBmKCk7XG4gICAgcmV0dXJuIHY7XG4gIH07XG4gIHJldC5jbGVhciA9ICgpID0+IHtcbiAgICB2ID0gdW5kZWZpbmVkO1xuICB9O1xuICByZXR1cm4gcmV0O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FsbFVzZXJGdW5jdGlvbjxUIGV4dGVuZHMgKC4uLmFyZ3M6IGFueVtdKSA9PiB2b2lkPihcbiAgZjogVCB8IHVuZGVmaW5lZCxcbiAgLi4uYXJnczogUGFyYW1ldGVyczxUPlxuKTogdm9pZCB7XG4gIGlmIChmKSBzZXRUaW1lb3V0KCgpID0+IGYoLi4uYXJncyksIDEpO1xufVxuXG5leHBvcnQgY29uc3Qgb3Bwb3NpdGUgPSAoYzogc2cuQ29sb3IpOiBzZy5Db2xvciA9PiAoYyA9PT0gJ3NlbnRlJyA/ICdnb3RlJyA6ICdzZW50ZScpO1xuXG5leHBvcnQgY29uc3Qgc2VudGVQb3YgPSAobzogc2cuQ29sb3IpOiBib29sZWFuID0+IG8gPT09ICdzZW50ZSc7XG5cbmV4cG9ydCBjb25zdCBkaXN0YW5jZVNxID0gKHBvczE6IHNnLlBvcywgcG9zMjogc2cuUG9zKTogbnVtYmVyID0+IHtcbiAgY29uc3QgZHggPSBwb3MxWzBdIC0gcG9zMlswXTtcbiAgY29uc3QgZHkgPSBwb3MxWzFdIC0gcG9zMlsxXTtcbiAgcmV0dXJuIGR4ICogZHggKyBkeSAqIGR5O1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIGlzS2V5KHZhbHVlOiBzZy5LZXkgfCBzZy5QaWVjZSB8IHVuZGVmaW5lZCk6IHZhbHVlIGlzIHNnLktleSB7XG4gIHJldHVybiB0eXBlb2YgdmFsdWUgPT09ICdzdHJpbmcnO1xufVxuXG5leHBvcnQgY29uc3Qgc2FtZVBpZWNlID0gKHAxOiBzZy5QaWVjZSwgcDI6IHNnLlBpZWNlKTogYm9vbGVhbiA9PlxuICBwMS5yb2xlID09PSBwMi5yb2xlICYmIHAxLmNvbG9yID09PSBwMi5jb2xvcjtcblxuY29uc3QgcG9zVG9UcmFuc2xhdGVCYXNlID0gKFxuICBwb3M6IHNnLlBvcyxcbiAgZGltczogc2cuRGltZW5zaW9ucyxcbiAgYXNTZW50ZTogYm9vbGVhbixcbiAgeEZhY3RvcjogbnVtYmVyLFxuICB5RmFjdG9yOiBudW1iZXIsXG4pOiBzZy5OdW1iZXJQYWlyID0+IFtcbiAgKGFzU2VudGUgPyBkaW1zLmZpbGVzIC0gMSAtIHBvc1swXSA6IHBvc1swXSkgKiB4RmFjdG9yLFxuICAoYXNTZW50ZSA/IHBvc1sxXSA6IGRpbXMucmFua3MgLSAxIC0gcG9zWzFdKSAqIHlGYWN0b3IsXG5dO1xuXG5leHBvcnQgY29uc3QgcG9zVG9UcmFuc2xhdGVBYnMgPSAoXG4gIGRpbXM6IHNnLkRpbWVuc2lvbnMsXG4gIGJvdW5kczogRE9NUmVjdCxcbik6ICgocG9zOiBzZy5Qb3MsIGFzU2VudGU6IGJvb2xlYW4pID0+IHNnLk51bWJlclBhaXIpID0+IHtcbiAgY29uc3QgeEZhY3RvciA9IGJvdW5kcy53aWR0aCAvIGRpbXMuZmlsZXM7XG4gIGNvbnN0IHlGYWN0b3IgPSBib3VuZHMuaGVpZ2h0IC8gZGltcy5yYW5rcztcbiAgcmV0dXJuIChwb3MsIGFzU2VudGUpID0+IHBvc1RvVHJhbnNsYXRlQmFzZShwb3MsIGRpbXMsIGFzU2VudGUsIHhGYWN0b3IsIHlGYWN0b3IpO1xufTtcblxuZXhwb3J0IGNvbnN0IHBvc1RvVHJhbnNsYXRlUmVsID1cbiAgKGRpbXM6IHNnLkRpbWVuc2lvbnMpOiAoKHBvczogc2cuUG9zLCBhc1NlbnRlOiBib29sZWFuKSA9PiBzZy5OdW1iZXJQYWlyKSA9PlxuICAocG9zLCBhc1NlbnRlKSA9PlxuICAgIHBvc1RvVHJhbnNsYXRlQmFzZShwb3MsIGRpbXMsIGFzU2VudGUsIDEwMCwgMTAwKTtcblxuZXhwb3J0IGNvbnN0IHRyYW5zbGF0ZUFicyA9IChlbDogSFRNTEVsZW1lbnQsIHBvczogc2cuTnVtYmVyUGFpciwgc2NhbGU6IG51bWJlcik6IHZvaWQgPT4ge1xuICBlbC5zdHlsZS50cmFuc2Zvcm0gPSBgdHJhbnNsYXRlKCR7cG9zWzBdfXB4LCR7cG9zWzFdfXB4KSBzY2FsZSgke3NjYWxlfSlgO1xufTtcblxuZXhwb3J0IGNvbnN0IHRyYW5zbGF0ZVJlbCA9IChcbiAgZWw6IEhUTUxFbGVtZW50LFxuICBwZXJjZW50czogc2cuTnVtYmVyUGFpcixcbiAgc2NhbGVGYWN0b3I6IG51bWJlcixcbiAgc2NhbGU/OiBudW1iZXIsXG4pOiB2b2lkID0+IHtcbiAgZWwuc3R5bGUudHJhbnNmb3JtID0gYHRyYW5zbGF0ZSgke3BlcmNlbnRzWzBdICogc2NhbGVGYWN0b3J9JSwke3BlcmNlbnRzWzFdICogc2NhbGVGYWN0b3J9JSkgc2NhbGUoJHtcbiAgICBzY2FsZSB8fCBzY2FsZUZhY3RvclxuICB9KWA7XG59O1xuXG5leHBvcnQgY29uc3Qgc2V0RGlzcGxheSA9IChlbDogSFRNTEVsZW1lbnQsIHY6IGJvb2xlYW4pOiB2b2lkID0+IHtcbiAgZWwuc3R5bGUuZGlzcGxheSA9IHYgPyAnJyA6ICdub25lJztcbn07XG5cbmNvbnN0IGlzTW91c2VFdmVudCA9IChlOiBzZy5Nb3VjaEV2ZW50KTogZSBpcyBFdmVudCAmIE1vdXNlRXZlbnQgPT4ge1xuICByZXR1cm4gISFlLmNsaWVudFggfHwgZS5jbGllbnRYID09PSAwO1xufTtcblxuZXhwb3J0IGNvbnN0IGV2ZW50UG9zaXRpb24gPSAoZTogc2cuTW91Y2hFdmVudCk6IHNnLk51bWJlclBhaXIgfCB1bmRlZmluZWQgPT4ge1xuICBpZiAoaXNNb3VzZUV2ZW50KGUpKSByZXR1cm4gW2UuY2xpZW50WCwgZS5jbGllbnRZXTtcbiAgaWYgKGUudGFyZ2V0VG91Y2hlcz8uWzBdKSByZXR1cm4gW2UudGFyZ2V0VG91Y2hlc1swXS5jbGllbnRYLCBlLnRhcmdldFRvdWNoZXNbMF0uY2xpZW50WV07XG4gIHJldHVybjsgLy8gdG91Y2hlbmQgaGFzIG5vIHBvc2l0aW9uIVxufTtcblxuZXhwb3J0IGNvbnN0IGlzUmlnaHRCdXR0b24gPSAoZTogc2cuTW91Y2hFdmVudCk6IGJvb2xlYW4gPT4gZS5idXR0b25zID09PSAyIHx8IGUuYnV0dG9uID09PSAyO1xuXG5leHBvcnQgY29uc3QgaXNNaWRkbGVCdXR0b24gPSAoZTogc2cuTW91Y2hFdmVudCk6IGJvb2xlYW4gPT4gZS5idXR0b25zID09PSA0IHx8IGUuYnV0dG9uID09PSAxO1xuXG5leHBvcnQgY29uc3QgY3JlYXRlRWwgPSAodGFnTmFtZTogc3RyaW5nLCBjbGFzc05hbWU/OiBzdHJpbmcpOiBIVE1MRWxlbWVudCA9PiB7XG4gIGNvbnN0IGVsID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudCh0YWdOYW1lKTtcbiAgaWYgKGNsYXNzTmFtZSkgZWwuY2xhc3NOYW1lID0gY2xhc3NOYW1lO1xuICByZXR1cm4gZWw7XG59O1xuXG5leHBvcnQgZnVuY3Rpb24gcGllY2VOYW1lT2YocGllY2U6IHNnLlBpZWNlKTogc2cuUGllY2VOYW1lIHtcbiAgcmV0dXJuIGAke3BpZWNlLmNvbG9yfSAke3BpZWNlLnJvbGV9YDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlUGllY2VOYW1lKHBpZWNlTmFtZTogc2cuUGllY2VOYW1lKTogc2cuUGllY2Uge1xuICBjb25zdCBzcGxpdHRlZCA9IHBpZWNlTmFtZS5zcGxpdCgnICcsIDIpO1xuICByZXR1cm4geyBjb2xvcjogc3BsaXR0ZWRbMF0gYXMgc2cuQ29sb3IsIHJvbGU6IHNwbGl0dGVkWzFdIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBpc1BpZWNlTm9kZShlbDogSFRNTEVsZW1lbnQpOiBlbCBpcyBzZy5QaWVjZU5vZGUge1xuICByZXR1cm4gZWwudGFnTmFtZSA9PT0gJ1BJRUNFJztcbn1cbmV4cG9ydCBmdW5jdGlvbiBpc1NxdWFyZU5vZGUoZWw6IEhUTUxFbGVtZW50KTogZWwgaXMgc2cuU3F1YXJlTm9kZSB7XG4gIHJldHVybiBlbC50YWdOYW1lID09PSAnU1EnO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY29tcHV0ZVNxdWFyZUNlbnRlcihcbiAga2V5OiBzZy5LZXksXG4gIGFzU2VudGU6IGJvb2xlYW4sXG4gIGRpbXM6IHNnLkRpbWVuc2lvbnMsXG4gIGJvdW5kczogRE9NUmVjdCxcbik6IHNnLk51bWJlclBhaXIge1xuICBjb25zdCBwb3MgPSBrZXkycG9zKGtleSk7XG4gIGlmIChhc1NlbnRlKSB7XG4gICAgcG9zWzBdID0gZGltcy5maWxlcyAtIDEgLSBwb3NbMF07XG4gICAgcG9zWzFdID0gZGltcy5yYW5rcyAtIDEgLSBwb3NbMV07XG4gIH1cbiAgcmV0dXJuIFtcbiAgICBib3VuZHMubGVmdCArIChib3VuZHMud2lkdGggKiBwb3NbMF0pIC8gZGltcy5maWxlcyArIGJvdW5kcy53aWR0aCAvIChkaW1zLmZpbGVzICogMiksXG4gICAgYm91bmRzLnRvcCArXG4gICAgICAoYm91bmRzLmhlaWdodCAqIChkaW1zLnJhbmtzIC0gMSAtIHBvc1sxXSkpIC8gZGltcy5yYW5rcyArXG4gICAgICBib3VuZHMuaGVpZ2h0IC8gKGRpbXMucmFua3MgKiAyKSxcbiAgXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRvbVNxdWFyZUluZGV4T2ZLZXkoa2V5OiBzZy5LZXksIGFzU2VudGU6IGJvb2xlYW4sIGRpbXM6IHNnLkRpbWVuc2lvbnMpOiBudW1iZXIge1xuICBjb25zdCBwb3MgPSBrZXkycG9zKGtleSk7XG4gIGxldCBpbmRleCA9IGRpbXMuZmlsZXMgLSAxIC0gcG9zWzBdICsgcG9zWzFdICogZGltcy5maWxlcztcbiAgaWYgKCFhc1NlbnRlKSBpbmRleCA9IGRpbXMuZmlsZXMgKiBkaW1zLnJhbmtzIC0gMSAtIGluZGV4O1xuXG4gIHJldHVybiBpbmRleDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzSW5zaWRlUmVjdChyZWN0OiBET01SZWN0LCBwb3M6IHNnLk51bWJlclBhaXIpOiBib29sZWFuIHtcbiAgcmV0dXJuIChcbiAgICByZWN0LmxlZnQgPD0gcG9zWzBdICYmXG4gICAgcmVjdC50b3AgPD0gcG9zWzFdICYmXG4gICAgcmVjdC5sZWZ0ICsgcmVjdC53aWR0aCA+IHBvc1swXSAmJlxuICAgIHJlY3QudG9wICsgcmVjdC5oZWlnaHQgPiBwb3NbMV1cbiAgKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzTmVhclJlY3QocmVjdDogRE9NUmVjdCwgcG9zOiBzZy5OdW1iZXJQYWlyLCByOiBudW1iZXIpOiBib29sZWFuIHtcbiAgY29uc3QgW3gsIHldID0gcG9zO1xuXG4gIGNvbnN0IGNsb3Nlc3RYID0gTWF0aC5tYXgocmVjdC5sZWZ0LCBNYXRoLm1pbih4LCByZWN0LnJpZ2h0KSk7XG4gIGNvbnN0IGNsb3Nlc3RZID0gTWF0aC5tYXgocmVjdC50b3AsIE1hdGgubWluKHksIHJlY3QuYm90dG9tKSk7XG5cbiAgY29uc3QgZHggPSB4IC0gY2xvc2VzdFg7XG4gIGNvbnN0IGR5ID0geSAtIGNsb3Nlc3RZO1xuXG4gIHJldHVybiBkeCAqIGR4ICsgZHkgKiBkeSA8PSByICogcjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGdldEtleUF0RG9tUG9zKFxuICBwb3M6IHNnLk51bWJlclBhaXIsXG4gIGFzU2VudGU6IGJvb2xlYW4sXG4gIGRpbXM6IHNnLkRpbWVuc2lvbnMsXG4gIGJvdW5kczogRE9NUmVjdCxcbik6IHNnLktleSB8IHVuZGVmaW5lZCB7XG4gIGxldCBmaWxlID0gTWF0aC5mbG9vcigoZGltcy5maWxlcyAqIChwb3NbMF0gLSBib3VuZHMubGVmdCkpIC8gYm91bmRzLndpZHRoKTtcbiAgaWYgKGFzU2VudGUpIGZpbGUgPSBkaW1zLmZpbGVzIC0gMSAtIGZpbGU7XG4gIGxldCByYW5rID0gTWF0aC5mbG9vcigoZGltcy5yYW5rcyAqIChwb3NbMV0gLSBib3VuZHMudG9wKSkgLyBib3VuZHMuaGVpZ2h0KTtcbiAgaWYgKCFhc1NlbnRlKSByYW5rID0gZGltcy5yYW5rcyAtIDEgLSByYW5rO1xuICByZXR1cm4gZmlsZSA+PSAwICYmIGZpbGUgPCBkaW1zLmZpbGVzICYmIHJhbmsgPj0gMCAmJiByYW5rIDwgZGltcy5yYW5rc1xuICAgID8gcG9zMmtleShbZmlsZSwgcmFua10pXG4gICAgOiB1bmRlZmluZWQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBnZXRIYW5kUGllY2VBdERvbVBvcyhcbiAgcG9zOiBzZy5OdW1iZXJQYWlyLFxuICByb2xlczogc2cuUm9sZVN0cmluZ1tdLFxuICBib3VuZHM6IE1hcDxzZy5QaWVjZU5hbWUsIERPTVJlY3Q+LFxuKTogc2cuUGllY2UgfCB1bmRlZmluZWQge1xuICBmb3IgKGNvbnN0IGNvbG9yIG9mIGNvbG9ycykge1xuICAgIGZvciAoY29uc3Qgcm9sZSBvZiByb2xlcykge1xuICAgICAgY29uc3QgcGllY2UgPSB7IGNvbG9yLCByb2xlIH07XG4gICAgICBjb25zdCBwaWVjZVJlY3QgPSBib3VuZHMuZ2V0KHBpZWNlTmFtZU9mKHBpZWNlKSk7XG4gICAgICBpZiAocGllY2VSZWN0ICYmIGlzSW5zaWRlUmVjdChwaWVjZVJlY3QsIHBvcykpIHJldHVybiBwaWVjZTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcG9zT2ZPdXRzaWRlRWwoXG4gIGxlZnQ6IG51bWJlcixcbiAgdG9wOiBudW1iZXIsXG4gIGFzU2VudGU6IGJvb2xlYW4sXG4gIGRpbXM6IHNnLkRpbWVuc2lvbnMsXG4gIGJvYXJkQm91bmRzOiBET01SZWN0LFxuKTogc2cuUG9zIHwgdW5kZWZpbmVkIHtcbiAgY29uc3Qgc3FXID0gYm9hcmRCb3VuZHMud2lkdGggLyBkaW1zLmZpbGVzO1xuICBjb25zdCBzcUggPSBib2FyZEJvdW5kcy5oZWlnaHQgLyBkaW1zLnJhbmtzO1xuICBpZiAoIXNxVyB8fCAhc3FIKSByZXR1cm47XG4gIGxldCB4T2ZmID0gKGxlZnQgLSBib2FyZEJvdW5kcy5sZWZ0KSAvIHNxVztcbiAgaWYgKGFzU2VudGUpIHhPZmYgPSBkaW1zLmZpbGVzIC0gMSAtIHhPZmY7XG4gIGxldCB5T2ZmID0gKHRvcCAtIGJvYXJkQm91bmRzLnRvcCkgLyBzcUg7XG4gIGlmICghYXNTZW50ZSkgeU9mZiA9IGRpbXMucmFua3MgLSAxIC0geU9mZjtcbiAgcmV0dXJuIFt4T2ZmLCB5T2ZmXTtcbn1cbiIsICJpbXBvcnQgeyBhbGxLZXlzLCBjb2xvcnMgfSBmcm9tICcuL2NvbnN0YW50cy5qcyc7XG5pbXBvcnQgdHlwZSB7IEhlYWRsZXNzU3RhdGUsIFN0YXRlIH0gZnJvbSAnLi9zdGF0ZS5qcyc7XG5pbXBvcnQgdHlwZSAqIGFzIHNnIGZyb20gJy4vdHlwZXMuanMnO1xuaW1wb3J0ICogYXMgdXRpbCBmcm9tICcuL3V0aWwuanMnO1xuXG5leHBvcnQgdHlwZSBNdXRhdGlvbjxBPiA9IChzdGF0ZTogU3RhdGUpID0+IEE7XG5cbi8vIDAsMSBhbmltYXRpb24gZ29hbFxuLy8gMiwzIGFuaW1hdGlvbiBjdXJyZW50IHN0YXR1c1xuZXhwb3J0IHR5cGUgQW5pbVZlY3RvciA9IHNnLk51bWJlclF1YWQ7XG5cbmV4cG9ydCB0eXBlIEFuaW1WZWN0b3JzID0gTWFwPHNnLktleSwgQW5pbVZlY3Rvcj47XG5cbmV4cG9ydCB0eXBlIEFuaW1GYWRpbmdzID0gTWFwPHNnLktleSwgc2cuUGllY2U+O1xuXG5leHBvcnQgdHlwZSBBbmltUHJvbW90aW9ucyA9IE1hcDxzZy5LZXksIHNnLlBpZWNlPjtcblxuZXhwb3J0IGludGVyZmFjZSBBbmltUGxhbiB7XG4gIGFuaW1zOiBBbmltVmVjdG9ycztcbiAgZmFkaW5nczogQW5pbUZhZGluZ3M7XG4gIHByb21vdGlvbnM6IEFuaW1Qcm9tb3Rpb25zO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEFuaW1DdXJyZW50IHtcbiAgc3RhcnQ6IERPTUhpZ2hSZXNUaW1lU3RhbXA7XG4gIGZyZXF1ZW5jeTogc2cuS0h6O1xuICBwbGFuOiBBbmltUGxhbjtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNob3VsZEFuaW1hdGUoeyBlbmFibGVkLCBkdXJhdGlvbiB9OiBIZWFkbGVzc1N0YXRlWydhbmltYXRpb24nXSk6IGJvb2xlYW4ge1xuICByZXR1cm4gZW5hYmxlZCAmJiBkdXJhdGlvbiA+PSA3MDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFuaW08QT4obXV0YXRpb246IE11dGF0aW9uPEE+LCBzdGF0ZTogU3RhdGUpOiBBIHtcbiAgcmV0dXJuIHNob3VsZEFuaW1hdGUoc3RhdGUuYW5pbWF0aW9uKSA/IGFuaW1hdGUobXV0YXRpb24sIHN0YXRlKSA6IHJlbmRlcihtdXRhdGlvbiwgc3RhdGUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVyPEE+KG11dGF0aW9uOiBNdXRhdGlvbjxBPiwgc3RhdGU6IFN0YXRlKTogQSB7XG4gIGNvbnN0IHJlc3VsdCA9IG11dGF0aW9uKHN0YXRlKTtcbiAgc3RhdGUuZG9tLnJlZHJhdygpO1xuICByZXR1cm4gcmVzdWx0O1xufVxuXG5pbnRlcmZhY2UgQW5pbVBpZWNlIHtcbiAga2V5Pzogc2cuS2V5O1xuICBwb3M6IHNnLlBvcztcbiAgcGllY2U6IHNnLlBpZWNlO1xufVxuXG50eXBlIE5ld0FuaW1QaWVjZSA9IFJlcXVpcmVkPEFuaW1QaWVjZT47XG5cbmZ1bmN0aW9uIG1ha2VQaWVjZShrZXk6IHNnLktleSwgcGllY2U6IHNnLlBpZWNlKTogTmV3QW5pbVBpZWNlIHtcbiAgcmV0dXJuIHtcbiAgICBrZXk6IGtleSxcbiAgICBwb3M6IHV0aWwua2V5MnBvcyhrZXkpLFxuICAgIHBpZWNlOiBwaWVjZSxcbiAgfTtcbn1cblxuZnVuY3Rpb24gY2xvc2VyKHBpZWNlOiBBbmltUGllY2UsIHBpZWNlczogQW5pbVBpZWNlW10pOiBBbmltUGllY2UgfCB1bmRlZmluZWQge1xuICByZXR1cm4gcGllY2VzLnNvcnQoKHAxLCBwMikgPT4ge1xuICAgIHJldHVybiB1dGlsLmRpc3RhbmNlU3EocGllY2UucG9zLCBwMS5wb3MpIC0gdXRpbC5kaXN0YW5jZVNxKHBpZWNlLnBvcywgcDIucG9zKTtcbiAgfSlbMF07XG59XG5cbmZ1bmN0aW9uIGNvbXB1dGVQbGFuKHByZXZQaWVjZXM6IHNnLlBpZWNlcywgcHJldkhhbmRzOiBzZy5IYW5kcywgY3VycmVudDogU3RhdGUpOiBBbmltUGxhbiB7XG4gIGNvbnN0IGFuaW1zOiBBbmltVmVjdG9ycyA9IG5ldyBNYXAoKTtcbiAgY29uc3QgZmFkaW5nczogQW5pbUZhZGluZ3MgPSBuZXcgTWFwKCk7XG4gIGNvbnN0IHByb21vdGlvbnM6IEFuaW1Qcm9tb3Rpb25zID0gbmV3IE1hcCgpO1xuICBjb25zdCBtaXNzaW5nczogQW5pbVBpZWNlW10gPSBbXTtcbiAgY29uc3QgbmV3czogTmV3QW5pbVBpZWNlW10gPSBbXTtcbiAgY29uc3QgcHJlUGllY2VzID0gbmV3IE1hcDxzZy5LZXksIEFuaW1QaWVjZT4oKTtcblxuICBmb3IgKGNvbnN0IFtrLCBwXSBvZiBwcmV2UGllY2VzKSB7XG4gICAgcHJlUGllY2VzLnNldChrLCBtYWtlUGllY2UoaywgcCkpO1xuICB9XG4gIGZvciAoY29uc3Qga2V5IG9mIGFsbEtleXMpIHtcbiAgICBjb25zdCBjdXJQID0gY3VycmVudC5waWVjZXMuZ2V0KGtleSk7XG4gICAgY29uc3QgcHJlUCA9IHByZVBpZWNlcy5nZXQoa2V5KTtcbiAgICBpZiAoY3VyUCkge1xuICAgICAgaWYgKHByZVApIHtcbiAgICAgICAgaWYgKCF1dGlsLnNhbWVQaWVjZShjdXJQLCBwcmVQLnBpZWNlKSkge1xuICAgICAgICAgIG1pc3NpbmdzLnB1c2gocHJlUCk7XG4gICAgICAgICAgbmV3cy5wdXNoKG1ha2VQaWVjZShrZXksIGN1clApKTtcbiAgICAgICAgfVxuICAgICAgfSBlbHNlIG5ld3MucHVzaChtYWtlUGllY2Uoa2V5LCBjdXJQKSk7XG4gICAgfSBlbHNlIGlmIChwcmVQKSBtaXNzaW5ncy5wdXNoKHByZVApO1xuICB9XG4gIGlmIChjdXJyZW50LmFuaW1hdGlvbi5oYW5kcykge1xuICAgIGZvciAoY29uc3QgY29sb3Igb2YgY29sb3JzKSB7XG4gICAgICBjb25zdCBjdXJIID0gY3VycmVudC5oYW5kcy5oYW5kTWFwLmdldChjb2xvcik7XG4gICAgICBjb25zdCBwcmVIID0gcHJldkhhbmRzLmdldChjb2xvcik7XG4gICAgICBpZiAocHJlSCAmJiBjdXJIKSB7XG4gICAgICAgIGZvciAoY29uc3QgW3JvbGUsIG5dIG9mIHByZUgpIHtcbiAgICAgICAgICBjb25zdCBwaWVjZTogc2cuUGllY2UgPSB7IHJvbGUsIGNvbG9yIH07XG4gICAgICAgICAgY29uc3QgY3VyTiA9IGN1ckguZ2V0KHJvbGUpIHx8IDA7XG4gICAgICAgICAgaWYgKGN1ck4gPCBuKSB7XG4gICAgICAgICAgICBjb25zdCBoYW5kUGllY2VPZmZzZXQgPSBjdXJyZW50LmRvbS5ib3VuZHMuaGFuZHNcbiAgICAgICAgICAgICAgLnBpZWNlQm91bmRzKClcbiAgICAgICAgICAgICAgLmdldCh1dGlsLnBpZWNlTmFtZU9mKHBpZWNlKSk7XG4gICAgICAgICAgICBjb25zdCBib3VuZHMgPSBjdXJyZW50LmRvbS5ib3VuZHMuYm9hcmQuYm91bmRzKCk7XG4gICAgICAgICAgICBjb25zdCBvdXRQb3MgPVxuICAgICAgICAgICAgICBoYW5kUGllY2VPZmZzZXQgJiYgYm91bmRzXG4gICAgICAgICAgICAgICAgPyB1dGlsLnBvc09mT3V0c2lkZUVsKFxuICAgICAgICAgICAgICAgICAgICBoYW5kUGllY2VPZmZzZXQubGVmdCxcbiAgICAgICAgICAgICAgICAgICAgaGFuZFBpZWNlT2Zmc2V0LnRvcCxcbiAgICAgICAgICAgICAgICAgICAgdXRpbC5zZW50ZVBvdihjdXJyZW50Lm9yaWVudGF0aW9uKSxcbiAgICAgICAgICAgICAgICAgICAgY3VycmVudC5kaW1lbnNpb25zLFxuICAgICAgICAgICAgICAgICAgICBib3VuZHMsXG4gICAgICAgICAgICAgICAgICApXG4gICAgICAgICAgICAgICAgOiB1bmRlZmluZWQ7XG4gICAgICAgICAgICBpZiAob3V0UG9zKSB7XG4gICAgICAgICAgICAgIC8vIFNldmVyYWwgaWRlbnRpY2FsIHBpZWNlcyBjYW4gbGVhdmUgYSBoYW5kIGluIG9uZSBwb3NpdGlvbiB1cGRhdGUuXG4gICAgICAgICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgTWF0aC5taW4obiAtIGN1ck4sIG5ld3MubGVuZ3RoKTsgaSsrKVxuICAgICAgICAgICAgICAgIG1pc3NpbmdzLnB1c2goeyBwb3M6IG91dFBvcywgcGllY2UgfSk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICB9XG4gIGZvciAoY29uc3QgbmV3UCBvZiBuZXdzKSB7XG4gICAgY29uc3QgcHJlUCA9IGNsb3NlcihcbiAgICAgIG5ld1AsXG4gICAgICBtaXNzaW5ncy5maWx0ZXIoKHApID0+IHtcbiAgICAgICAgaWYgKHV0aWwuc2FtZVBpZWNlKG5ld1AucGllY2UsIHAucGllY2UpKSByZXR1cm4gdHJ1ZTtcbiAgICAgICAgLy8gY2hlY2tpbmcgd2hldGhlciBwcm9tb3RlZCBwaWVjZXMgYXJlIHRoZSBzYW1lXG4gICAgICAgIGNvbnN0IHBSb2xlID0gY3VycmVudC5wcm9tb3Rpb24ucHJvbW90ZXNUbyhwLnBpZWNlLnJvbGUpO1xuICAgICAgICBjb25zdCBwUGllY2UgPSBwUm9sZSAmJiB7IGNvbG9yOiBwLnBpZWNlLmNvbG9yLCByb2xlOiBwUm9sZSB9O1xuICAgICAgICBjb25zdCBuUm9sZSA9IGN1cnJlbnQucHJvbW90aW9uLnByb21vdGVzVG8obmV3UC5waWVjZS5yb2xlKTtcbiAgICAgICAgY29uc3QgblBpZWNlID0gblJvbGUgJiYgeyBjb2xvcjogbmV3UC5waWVjZS5jb2xvciwgcm9sZTogblJvbGUgfTtcbiAgICAgICAgcmV0dXJuIChcbiAgICAgICAgICAoISFwUGllY2UgJiYgdXRpbC5zYW1lUGllY2UobmV3UC5waWVjZSwgcFBpZWNlKSkgfHxcbiAgICAgICAgICAoISFuUGllY2UgJiYgdXRpbC5zYW1lUGllY2UoblBpZWNlLCBwLnBpZWNlKSlcbiAgICAgICAgKTtcbiAgICAgIH0pLFxuICAgICk7XG4gICAgaWYgKHByZVApIHtcbiAgICAgIGNvbnN0IHZlY3RvciA9IFtwcmVQLnBvc1swXSAtIG5ld1AucG9zWzBdLCBwcmVQLnBvc1sxXSAtIG5ld1AucG9zWzFdXTtcbiAgICAgIGFuaW1zLnNldChuZXdQLmtleSwgdmVjdG9yLmNvbmNhdCh2ZWN0b3IpIGFzIEFuaW1WZWN0b3IpO1xuICAgICAgbWlzc2luZ3Muc3BsaWNlKG1pc3NpbmdzLmluZGV4T2YocHJlUCksIDEpO1xuICAgICAgaWYgKCF1dGlsLnNhbWVQaWVjZShuZXdQLnBpZWNlLCBwcmVQLnBpZWNlKSAmJiBuZXdQLmtleSkgcHJvbW90aW9ucy5zZXQobmV3UC5rZXksIHByZVAucGllY2UpO1xuICAgIH1cbiAgfVxuICBmb3IgKGNvbnN0IHAgb2YgbWlzc2luZ3MpIHtcbiAgICBpZiAocC5rZXkpIGZhZGluZ3Muc2V0KHAua2V5LCBwLnBpZWNlKTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgYW5pbXM6IGFuaW1zLFxuICAgIGZhZGluZ3M6IGZhZGluZ3MsXG4gICAgcHJvbW90aW9uczogcHJvbW90aW9ucyxcbiAgfTtcbn1cblxuZnVuY3Rpb24gc3RlcChzdGF0ZTogU3RhdGUsIG5vdzogRE9NSGlnaFJlc1RpbWVTdGFtcCk6IHZvaWQge1xuICBjb25zdCBjdXIgPSBzdGF0ZS5hbmltYXRpb24uY3VycmVudDtcbiAgaWYgKGN1ciA9PT0gdW5kZWZpbmVkKSB7XG4gICAgLy8gYW5pbWF0aW9uIHdhcyBjYW5jZWxlZCA6KFxuICAgIGlmICghc3RhdGUuZG9tLmRlc3Ryb3llZCkgc3RhdGUuZG9tLnJlZHJhd05vdygpO1xuICAgIHJldHVybjtcbiAgfVxuICBjb25zdCByZXN0ID0gMSAtIChub3cgLSBjdXIuc3RhcnQpICogY3VyLmZyZXF1ZW5jeTtcbiAgaWYgKHJlc3QgPD0gMCkge1xuICAgIHN0YXRlLmFuaW1hdGlvbi5jdXJyZW50ID0gdW5kZWZpbmVkO1xuICAgIHN0YXRlLmRvbS5yZWRyYXdOb3coKTtcbiAgfSBlbHNlIHtcbiAgICBjb25zdCBlYXNlID0gZWFzaW5nKHJlc3QpO1xuICAgIGZvciAoY29uc3QgY2ZnIG9mIGN1ci5wbGFuLmFuaW1zLnZhbHVlcygpKSB7XG4gICAgICBjZmdbMl0gPSBjZmdbMF0gKiBlYXNlO1xuICAgICAgY2ZnWzNdID0gY2ZnWzFdICogZWFzZTtcbiAgICB9XG4gICAgc3RhdGUuZG9tLnJlZHJhd05vdyh0cnVlKTsgLy8gb3B0aW1pc2F0aW9uOiBkb24ndCByZW5kZXIgU1ZHIGNoYW5nZXMgZHVyaW5nIGFuaW1hdGlvbnNcbiAgICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKG5vdyA9IHBlcmZvcm1hbmNlLm5vdygpKSA9PiBzdGVwKHN0YXRlLCBub3cpKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBhbmltYXRlPEE+KG11dGF0aW9uOiBNdXRhdGlvbjxBPiwgc3RhdGU6IFN0YXRlKTogQSB7XG4gIC8vIGNsb25lIHN0YXRlIGJlZm9yZSBtdXRhdGluZyBpdFxuICBjb25zdCBwcmV2UGllY2VzOiBzZy5QaWVjZXMgPSBuZXcgTWFwKHN0YXRlLnBpZWNlcyk7XG4gIGNvbnN0IHByZXZIYW5kczogc2cuSGFuZHMgPSBuZXcgTWFwKFtcbiAgICBbJ3NlbnRlJywgbmV3IE1hcChzdGF0ZS5oYW5kcy5oYW5kTWFwLmdldCgnc2VudGUnKSldLFxuICAgIFsnZ290ZScsIG5ldyBNYXAoc3RhdGUuaGFuZHMuaGFuZE1hcC5nZXQoJ2dvdGUnKSldLFxuICBdKTtcblxuICBjb25zdCByZXN1bHQgPSBtdXRhdGlvbihzdGF0ZSk7XG4gIGNvbnN0IHBsYW4gPSBjb21wdXRlUGxhbihwcmV2UGllY2VzLCBwcmV2SGFuZHMsIHN0YXRlKTtcbiAgaWYgKHBsYW4uYW5pbXMuc2l6ZSB8fCBwbGFuLmZhZGluZ3Muc2l6ZSkge1xuICAgIGNvbnN0IGFscmVhZHlSdW5uaW5nID0gc3RhdGUuYW5pbWF0aW9uLmN1cnJlbnQ/LnN0YXJ0ICE9PSB1bmRlZmluZWQ7XG4gICAgc3RhdGUuYW5pbWF0aW9uLmN1cnJlbnQgPSB7XG4gICAgICBzdGFydDogcGVyZm9ybWFuY2Uubm93KCksXG4gICAgICBmcmVxdWVuY3k6IDEgLyBNYXRoLm1heChzdGF0ZS5hbmltYXRpb24uZHVyYXRpb24sIDEpLFxuICAgICAgcGxhbjogcGxhbixcbiAgICB9O1xuICAgIGlmICghYWxyZWFkeVJ1bm5pbmcpIHN0ZXAoc3RhdGUsIHBlcmZvcm1hbmNlLm5vdygpKTtcbiAgfSBlbHNlIHtcbiAgICAvLyBkb24ndCBhbmltYXRlLCBqdXN0IHJlbmRlciByaWdodCBhd2F5XG4gICAgc3RhdGUuZG9tLnJlZHJhdygpO1xuICB9XG4gIHJldHVybiByZXN1bHQ7XG59XG5cbi8vIGh0dHBzOi8vZ2lzdC5naXRodWIuY29tL2dyZS8xNjUwMjk0XG5mdW5jdGlvbiBlYXNpbmcodDogbnVtYmVyKTogbnVtYmVyIHtcbiAgcmV0dXJuIHQgPCAwLjUgPyA0ICogdCAqIHQgKiB0IDogKHQgLSAxKSAqICgyICogdCAtIDIpICogKDIgKiB0IC0gMikgKyAxO1xufVxuIiwgImltcG9ydCB0eXBlIHsgSGVhZGxlc3NTdGF0ZSB9IGZyb20gJy4vc3RhdGUuanMnO1xuaW1wb3J0IHR5cGUgKiBhcyBzZyBmcm9tICcuL3R5cGVzLmpzJztcbmltcG9ydCB7IGlzS2V5LCBzYW1lUGllY2UgfSBmcm9tICcuL3V0aWwuanMnO1xuXG5leHBvcnQgZnVuY3Rpb24gbnVtYmVySW5IYW5kKHM6IEhlYWRsZXNzU3RhdGUsIHBpZWNlOiBzZy5QaWVjZSk6IG51bWJlciB7XG4gIHJldHVybiBzLmhhbmRzLmhhbmRNYXAuZ2V0KHBpZWNlLmNvbG9yKT8uZ2V0KHBpZWNlLnJvbGUpIHx8IDA7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBhZGRUb0hhbmQoczogSGVhZGxlc3NTdGF0ZSwgcGllY2U6IHNnLlBpZWNlLCBjbnQgPSAxKTogdm9pZCB7XG4gIGNvbnN0IGhhbmQgPSBzLmhhbmRzLmhhbmRNYXAuZ2V0KHBpZWNlLmNvbG9yKTtcbiAgY29uc3Qgcm9sZSA9XG4gICAgKHMuaGFuZHMucm9sZXMuaW5jbHVkZXMocGllY2Uucm9sZSkgPyBwaWVjZS5yb2xlIDogcy5wcm9tb3Rpb24udW5wcm9tb3Rlc1RvKHBpZWNlLnJvbGUpKSB8fFxuICAgIHBpZWNlLnJvbGU7XG4gIGlmIChoYW5kICYmIHMuaGFuZHMucm9sZXMuaW5jbHVkZXMocm9sZSkpIGhhbmQuc2V0KHJvbGUsIChoYW5kLmdldChyb2xlKSB8fCAwKSArIGNudCk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZW1vdmVGcm9tSGFuZChzOiBIZWFkbGVzc1N0YXRlLCBwaWVjZTogc2cuUGllY2UsIGNudCA9IDEpOiB2b2lkIHtcbiAgY29uc3QgaGFuZCA9IHMuaGFuZHMuaGFuZE1hcC5nZXQocGllY2UuY29sb3IpO1xuICBjb25zdCByb2xlID1cbiAgICAocy5oYW5kcy5yb2xlcy5pbmNsdWRlcyhwaWVjZS5yb2xlKSA/IHBpZWNlLnJvbGUgOiBzLnByb21vdGlvbi51bnByb21vdGVzVG8ocGllY2Uucm9sZSkpIHx8XG4gICAgcGllY2Uucm9sZTtcbiAgY29uc3QgbnVtID0gaGFuZD8uZ2V0KHJvbGUpO1xuICBpZiAoaGFuZCAmJiBudW0pIGhhbmQuc2V0KHJvbGUsIE1hdGgubWF4KG51bSAtIGNudCwgMCkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVySGFuZChzOiBIZWFkbGVzc1N0YXRlLCBoYW5kRWw6IEhUTUxFbGVtZW50KTogdm9pZCB7XG4gIGhhbmRFbC5jbGFzc0xpc3QudG9nZ2xlKCdwcm9tb3Rpb24nLCAhIXMucHJvbW90aW9uLmN1cnJlbnQpO1xuICBsZXQgd3JhcEVsID0gaGFuZEVsLmZpcnN0RWxlbWVudENoaWxkIGFzIEhUTUxFbGVtZW50IHwgdW5kZWZpbmVkO1xuICB3aGlsZSAod3JhcEVsKSB7XG4gICAgY29uc3QgcGllY2VFbCA9IHdyYXBFbC5maXJzdEVsZW1lbnRDaGlsZCBhcyBzZy5QaWVjZU5vZGU7XG4gICAgY29uc3QgcGllY2UgPSB7IHJvbGU6IHBpZWNlRWwuc2dSb2xlLCBjb2xvcjogcGllY2VFbC5zZ0NvbG9yIH07XG5cbiAgICBjb25zdCBjdXJzb3IgPSBzLmtleWJvYXJkLmN1cnJlbnQ7XG4gICAgd3JhcEVsLmNsYXNzTGlzdC50b2dnbGUoXG4gICAgICAna2V5Ym9hcmQtY3Vyc29yJyxcbiAgICAgIHMua2V5Ym9hcmQuZW5hYmxlZCAmJlxuICAgICAgICAhcy52aWV3T25seSAmJlxuICAgICAgICAhcy5wcm9tb3Rpb24uY3VycmVudCAmJlxuICAgICAgICAhIWN1cnNvciAmJlxuICAgICAgICAhaXNLZXkoY3Vyc29yKSAmJlxuICAgICAgICBzYW1lUGllY2UoY3Vyc29yLCBwaWVjZSksXG4gICAgKTtcbiAgICB3cmFwRWwuY2xhc3NMaXN0LnRvZ2dsZSgna2V5Ym9hcmQtZm9jdXNlZCcsIHMua2V5Ym9hcmQuZm9jdXNlZCk7XG5cbiAgICBjb25zdCBudW0gPSBudW1iZXJJbkhhbmQocywgcGllY2UpO1xuICAgIGNvbnN0IGlzU2VsZWN0ZWQgPSAhIXMuc2VsZWN0ZWRQaWVjZSAmJiBzYW1lUGllY2UocGllY2UsIHMuc2VsZWN0ZWRQaWVjZSkgJiYgIXMuZHJvcHBhYmxlLnNwYXJlO1xuXG4gICAgd3JhcEVsLmNsYXNzTGlzdC50b2dnbGUoXG4gICAgICAnc2VsZWN0ZWQnLFxuICAgICAgKHMuYWN0aXZlQ29sb3IgPT09ICdib3RoJyB8fCBzLmFjdGl2ZUNvbG9yID09PSBzLnR1cm5Db2xvcikgJiYgaXNTZWxlY3RlZCxcbiAgICApO1xuICAgIHdyYXBFbC5jbGFzc0xpc3QudG9nZ2xlKFxuICAgICAgJ3ByZXNlbGVjdGVkJyxcbiAgICAgIHMuYWN0aXZlQ29sb3IgIT09ICdib3RoJyAmJiBzLmFjdGl2ZUNvbG9yICE9PSBzLnR1cm5Db2xvciAmJiBpc1NlbGVjdGVkLFxuICAgICk7XG4gICAgd3JhcEVsLmNsYXNzTGlzdC50b2dnbGUoXG4gICAgICAnbGFzdC1kZXN0JyxcbiAgICAgIHMuaGlnaGxpZ2h0Lmxhc3REZXN0cyAmJiAhIXMubGFzdFBpZWNlICYmIHNhbWVQaWVjZShwaWVjZSwgcy5sYXN0UGllY2UpLFxuICAgICk7XG4gICAgd3JhcEVsLmNsYXNzTGlzdC50b2dnbGUoJ2RyYXdpbmcnLCAhIXMuZHJhd2FibGUucGllY2UgJiYgc2FtZVBpZWNlKHMuZHJhd2FibGUucGllY2UsIHBpZWNlKSk7XG4gICAgd3JhcEVsLmNsYXNzTGlzdC50b2dnbGUoXG4gICAgICAnY3VycmVudC1wcmUnLFxuICAgICAgISFzLnByZWRyb3BwYWJsZS5jdXJyZW50ICYmIHNhbWVQaWVjZShzLnByZWRyb3BwYWJsZS5jdXJyZW50LnBpZWNlLCBwaWVjZSksXG4gICAgKTtcbiAgICB3cmFwRWwuZGF0YXNldC5uYiA9IG51bS50b1N0cmluZygpO1xuICAgIHdyYXBFbCA9IHdyYXBFbC5uZXh0RWxlbWVudFNpYmxpbmcgYXMgSFRNTEVsZW1lbnQgfCB1bmRlZmluZWQ7XG4gIH1cbn1cbiIsICJpbXBvcnQgeyBhZGRUb0hhbmQsIG51bWJlckluSGFuZCwgcmVtb3ZlRnJvbUhhbmQgfSBmcm9tICcuL2hhbmRzLmpzJztcbmltcG9ydCB0eXBlIHsgSGVhZGxlc3NTdGF0ZSB9IGZyb20gJy4vc3RhdGUuanMnO1xuaW1wb3J0IHR5cGUgKiBhcyBzZyBmcm9tICcuL3R5cGVzLmpzJztcbmltcG9ydCB7IGNhbGxVc2VyRnVuY3Rpb24sIG9wcG9zaXRlLCBwaWVjZU5hbWVPZiwgc2FtZVBpZWNlIH0gZnJvbSAnLi91dGlsLmpzJztcblxuZXhwb3J0IGZ1bmN0aW9uIHRvZ2dsZU9yaWVudGF0aW9uKHN0YXRlOiBIZWFkbGVzc1N0YXRlKTogdm9pZCB7XG4gIHN0YXRlLm9yaWVudGF0aW9uID0gb3Bwb3NpdGUoc3RhdGUub3JpZW50YXRpb24pO1xuICB1bnNlbGVjdChzdGF0ZSk7XG4gIHN0YXRlLmFuaW1hdGlvbi5jdXJyZW50ID0gc3RhdGUuZHJhZ2dhYmxlLmN1cnJlbnQgPSBzdGF0ZS5ob3ZlcmVkID0gdW5kZWZpbmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVzZXQoc3RhdGU6IEhlYWRsZXNzU3RhdGUpOiB2b2lkIHtcbiAgdW5zZWxlY3Qoc3RhdGUpO1xuICB1bnNldFByZW1vdmUoc3RhdGUpO1xuICB1bnNldFByZWRyb3Aoc3RhdGUpO1xuICBzdGF0ZS5hbmltYXRpb24uY3VycmVudCA9IHN0YXRlLmRyYWdnYWJsZS5jdXJyZW50ID0gc3RhdGUuaG92ZXJlZCA9IHVuZGVmaW5lZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldFBpZWNlcyhzdGF0ZTogSGVhZGxlc3NTdGF0ZSwgcGllY2VzOiBzZy5QaWVjZXNEaWZmKTogdm9pZCB7XG4gIGZvciAoY29uc3QgW2tleSwgcGllY2VdIG9mIHBpZWNlcykge1xuICAgIGlmIChwaWVjZSkgc3RhdGUucGllY2VzLnNldChrZXksIHBpZWNlKTtcbiAgICBlbHNlIHN0YXRlLnBpZWNlcy5kZWxldGUoa2V5KTtcbiAgfVxuICB1bnNlbGVjdE1pc3NpbmdQaWVjZShzdGF0ZSk7XG4gIGNsZWFyUHJlRGVzdHMoc3RhdGUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0Q2hlY2tzKHN0YXRlOiBIZWFkbGVzc1N0YXRlLCBjaGVja3NWYWx1ZTogc2cuS2V5W10gfCBzZy5Db2xvciB8IGJvb2xlYW4pOiB2b2lkIHtcbiAgaWYgKEFycmF5LmlzQXJyYXkoY2hlY2tzVmFsdWUpKSB7XG4gICAgc3RhdGUuY2hlY2tzID0gY2hlY2tzVmFsdWU7XG4gIH0gZWxzZSB7XG4gICAgaWYgKGNoZWNrc1ZhbHVlID09PSB0cnVlKSBjaGVja3NWYWx1ZSA9IHN0YXRlLnR1cm5Db2xvcjtcbiAgICBpZiAoY2hlY2tzVmFsdWUpIHtcbiAgICAgIGNvbnN0IGNoZWNrczogc2cuS2V5W10gPSBbXTtcbiAgICAgIGZvciAoY29uc3QgW2ssIHBdIG9mIHN0YXRlLnBpZWNlcykge1xuICAgICAgICBpZiAoc3RhdGUuaGlnaGxpZ2h0LmNoZWNrUm9sZXMuaW5jbHVkZXMocC5yb2xlKSAmJiBwLmNvbG9yID09PSBjaGVja3NWYWx1ZSkgY2hlY2tzLnB1c2goayk7XG4gICAgICB9XG4gICAgICBzdGF0ZS5jaGVja3MgPSBjaGVja3M7XG4gICAgfSBlbHNlIHN0YXRlLmNoZWNrcyA9IHVuZGVmaW5lZDtcbiAgfVxufVxuXG5mdW5jdGlvbiBzZXRQcmVtb3ZlKHN0YXRlOiBIZWFkbGVzc1N0YXRlLCBvcmlnOiBzZy5LZXksIGRlc3Q6IHNnLktleSwgcHJvbTogYm9vbGVhbik6IHZvaWQge1xuICBjb25zdCBwaWVjZSA9IHN0YXRlLnBpZWNlcy5nZXQob3JpZyk7XG4gIGlmICghcGllY2UpIHJldHVybjtcbiAgdW5zZXRQcmVkcm9wKHN0YXRlKTtcbiAgc3RhdGUucHJlbW92YWJsZS5jdXJyZW50ID0geyBwaWVjZTogeyAuLi5waWVjZSB9LCBvcmlnLCBkZXN0LCBwcm9tIH07XG4gIGNhbGxVc2VyRnVuY3Rpb24oc3RhdGUucHJlbW92YWJsZS5ldmVudHMuc2V0LCBvcmlnLCBkZXN0LCBwcm9tKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHVuc2V0UHJlbW92ZShzdGF0ZTogSGVhZGxlc3NTdGF0ZSk6IHZvaWQge1xuICBpZiAoc3RhdGUucHJlbW92YWJsZS5jdXJyZW50KSB7XG4gICAgc3RhdGUucHJlbW92YWJsZS5jdXJyZW50ID0gdW5kZWZpbmVkO1xuICAgIGNhbGxVc2VyRnVuY3Rpb24oc3RhdGUucHJlbW92YWJsZS5ldmVudHMudW5zZXQpO1xuICB9XG59XG5cbmZ1bmN0aW9uIHNldFByZWRyb3Aoc3RhdGU6IEhlYWRsZXNzU3RhdGUsIHBpZWNlOiBzZy5QaWVjZSwga2V5OiBzZy5LZXksIHByb206IGJvb2xlYW4pOiB2b2lkIHtcbiAgdW5zZXRQcmVtb3ZlKHN0YXRlKTtcbiAgc3RhdGUucHJlZHJvcHBhYmxlLmN1cnJlbnQgPSB7IHBpZWNlLCBrZXksIHByb20gfTtcbiAgY2FsbFVzZXJGdW5jdGlvbihzdGF0ZS5wcmVkcm9wcGFibGUuZXZlbnRzLnNldCwgcGllY2UsIGtleSwgcHJvbSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1bnNldFByZWRyb3Aoc3RhdGU6IEhlYWRsZXNzU3RhdGUpOiB2b2lkIHtcbiAgaWYgKHN0YXRlLnByZWRyb3BwYWJsZS5jdXJyZW50KSB7XG4gICAgc3RhdGUucHJlZHJvcHBhYmxlLmN1cnJlbnQgPSB1bmRlZmluZWQ7XG4gICAgY2FsbFVzZXJGdW5jdGlvbihzdGF0ZS5wcmVkcm9wcGFibGUuZXZlbnRzLnVuc2V0KTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gYmFzZU1vdmUoXG4gIHN0YXRlOiBIZWFkbGVzc1N0YXRlLFxuICBvcmlnOiBzZy5LZXksXG4gIGRlc3Q6IHNnLktleSxcbiAgcHJvbTogYm9vbGVhbixcbik6IHNnLlBpZWNlIHwgYm9vbGVhbiB7XG4gIGNvbnN0IG9yaWdQaWVjZSA9IHN0YXRlLnBpZWNlcy5nZXQob3JpZyk7XG4gIGNvbnN0IGRlc3RQaWVjZSA9IHN0YXRlLnBpZWNlcy5nZXQoZGVzdCk7XG4gIGlmIChvcmlnID09PSBkZXN0IHx8ICFvcmlnUGllY2UpIHJldHVybiBmYWxzZTtcbiAgY29uc3QgY2FwdHVyZWQgPSBkZXN0UGllY2UgJiYgZGVzdFBpZWNlLmNvbG9yICE9PSBvcmlnUGllY2UuY29sb3IgPyBkZXN0UGllY2UgOiB1bmRlZmluZWQ7XG4gIGNvbnN0IHByb21QaWVjZSA9IHByb20gJiYgcHJvbW90ZVBpZWNlKHN0YXRlLCBvcmlnUGllY2UpO1xuICBpZiAoZGVzdCA9PT0gc3RhdGUuc2VsZWN0ZWQgfHwgb3JpZyA9PT0gc3RhdGUuc2VsZWN0ZWQpIHVuc2VsZWN0KHN0YXRlKTtcbiAgc3RhdGUucGllY2VzLnNldChkZXN0LCBwcm9tUGllY2UgfHwgb3JpZ1BpZWNlKTtcbiAgc3RhdGUucGllY2VzLmRlbGV0ZShvcmlnKTtcbiAgY2xlYXJQcmVEZXN0cyhzdGF0ZSk7XG4gIHN0YXRlLmxhc3REZXN0cyA9IFtvcmlnLCBkZXN0XTtcbiAgc3RhdGUubGFzdFBpZWNlID0gdW5kZWZpbmVkO1xuICBzdGF0ZS5jaGVja3MgPSB1bmRlZmluZWQ7XG4gIGNhbGxVc2VyRnVuY3Rpb24oc3RhdGUuZXZlbnRzLm1vdmUsIG9yaWcsIGRlc3QsIHByb20sIGNhcHR1cmVkKTtcbiAgY2FsbFVzZXJGdW5jdGlvbihzdGF0ZS5ldmVudHMuY2hhbmdlKTtcbiAgcmV0dXJuIGNhcHR1cmVkIHx8IHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBiYXNlRHJvcChcbiAgc3RhdGU6IEhlYWRsZXNzU3RhdGUsXG4gIHBpZWNlOiBzZy5QaWVjZSxcbiAga2V5OiBzZy5LZXksXG4gIHByb206IGJvb2xlYW4sXG4gIHNwYXJlOiBib29sZWFuID0gc3RhdGUuZHJvcHBhYmxlLnNwYXJlLFxuKTogYm9vbGVhbiB7XG4gIGNvbnN0IHBpZWNlQ291bnQgPSBudW1iZXJJbkhhbmQoc3RhdGUsIHBpZWNlKTtcbiAgaWYgKCFwaWVjZUNvdW50ICYmICFzcGFyZSkgcmV0dXJuIGZhbHNlO1xuICBjb25zdCBwcm9tUGllY2UgPSBwcm9tICYmIHByb21vdGVQaWVjZShzdGF0ZSwgcGllY2UpO1xuICBpZiAoXG4gICAga2V5ID09PSBzdGF0ZS5zZWxlY3RlZCB8fFxuICAgICghc3BhcmUgJiYgcGllY2VDb3VudCA9PT0gMSAmJiBzdGF0ZS5zZWxlY3RlZFBpZWNlICYmIHNhbWVQaWVjZShzdGF0ZS5zZWxlY3RlZFBpZWNlLCBwaWVjZSkpXG4gIClcbiAgICB1bnNlbGVjdChzdGF0ZSk7XG4gIHN0YXRlLnBpZWNlcy5zZXQoa2V5LCBwcm9tUGllY2UgfHwgcGllY2UpO1xuICBjbGVhclByZURlc3RzKHN0YXRlKTtcbiAgc3RhdGUubGFzdERlc3RzID0gW2tleV07XG4gIHN0YXRlLmxhc3RQaWVjZSA9IHBpZWNlO1xuICBzdGF0ZS5jaGVja3MgPSB1bmRlZmluZWQ7XG4gIGlmICghc3BhcmUpIHJlbW92ZUZyb21IYW5kKHN0YXRlLCBwaWVjZSk7XG4gIGNhbGxVc2VyRnVuY3Rpb24oc3RhdGUuZXZlbnRzLmRyb3AsIHBpZWNlLCBrZXksIHByb20pO1xuICBjYWxsVXNlckZ1bmN0aW9uKHN0YXRlLmV2ZW50cy5jaGFuZ2UpO1xuICByZXR1cm4gdHJ1ZTtcbn1cblxuZnVuY3Rpb24gYmFzZVVzZXJNb3ZlKFxuICBzdGF0ZTogSGVhZGxlc3NTdGF0ZSxcbiAgb3JpZzogc2cuS2V5LFxuICBkZXN0OiBzZy5LZXksXG4gIHByb206IGJvb2xlYW4sXG4pOiBzZy5QaWVjZSB8IGJvb2xlYW4ge1xuICBjb25zdCByZXN1bHQgPSBiYXNlTW92ZShzdGF0ZSwgb3JpZywgZGVzdCwgcHJvbSk7XG4gIGlmIChyZXN1bHQpIHtcbiAgICBzdGF0ZS5tb3ZhYmxlLmRlc3RzID0gdW5kZWZpbmVkO1xuICAgIHN0YXRlLmRyb3BwYWJsZS5kZXN0cyA9IHVuZGVmaW5lZDtcbiAgICBzdGF0ZS50dXJuQ29sb3IgPSBvcHBvc2l0ZShzdGF0ZS50dXJuQ29sb3IpO1xuICAgIHN0YXRlLmFuaW1hdGlvbi5jdXJyZW50ID0gdW5kZWZpbmVkO1xuICB9XG4gIHJldHVybiByZXN1bHQ7XG59XG5cbmZ1bmN0aW9uIGJhc2VVc2VyRHJvcChcbiAgc3RhdGU6IEhlYWRsZXNzU3RhdGUsXG4gIHBpZWNlOiBzZy5QaWVjZSxcbiAga2V5OiBzZy5LZXksXG4gIHByb206IGJvb2xlYW4sXG4gIHNwYXJlOiBib29sZWFuLFxuKTogYm9vbGVhbiB7XG4gIGNvbnN0IHJlc3VsdCA9IGJhc2VEcm9wKHN0YXRlLCBwaWVjZSwga2V5LCBwcm9tLCBzcGFyZSk7XG4gIGlmIChyZXN1bHQpIHtcbiAgICBzdGF0ZS5tb3ZhYmxlLmRlc3RzID0gdW5kZWZpbmVkO1xuICAgIHN0YXRlLmRyb3BwYWJsZS5kZXN0cyA9IHVuZGVmaW5lZDtcbiAgICBzdGF0ZS50dXJuQ29sb3IgPSBvcHBvc2l0ZShzdGF0ZS50dXJuQ29sb3IpO1xuICAgIHN0YXRlLmFuaW1hdGlvbi5jdXJyZW50ID0gdW5kZWZpbmVkO1xuICB9XG4gIHJldHVybiByZXN1bHQ7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiB1c2VyRHJvcChcbiAgc3RhdGU6IEhlYWRsZXNzU3RhdGUsXG4gIHBpZWNlOiBzZy5QaWVjZSxcbiAga2V5OiBzZy5LZXksXG4gIHByb20/OiBib29sZWFuLFxuKTogYm9vbGVhbiB7XG4gIGNvbnN0IHJlYWxQcm9tID0gcHJvbSB8fCBzdGF0ZS5wcm9tb3Rpb24uZm9yY2VEcm9wUHJvbW90aW9uKHBpZWNlLCBrZXkpO1xuICBpZiAoY2FuRHJvcChzdGF0ZSwgcGllY2UsIGtleSkpIHtcbiAgICBjb25zdCByZXN1bHQgPSBiYXNlVXNlckRyb3Aoc3RhdGUsIHBpZWNlLCBrZXksIHJlYWxQcm9tLCBzdGF0ZS5kcm9wcGFibGUuc3BhcmUpO1xuICAgIGlmIChyZXN1bHQpIHtcbiAgICAgIHVuc2VsZWN0KHN0YXRlKTtcbiAgICAgIGNhbGxVc2VyRnVuY3Rpb24oc3RhdGUuZHJvcHBhYmxlLmV2ZW50cy5hZnRlciwgcGllY2UsIGtleSwgcmVhbFByb20sIHsgcHJlbWFkZTogZmFsc2UgfSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH0gZWxzZSBpZiAoY2FuUHJlZHJvcChzdGF0ZSwgcGllY2UsIGtleSkpIHtcbiAgICBzZXRQcmVkcm9wKHN0YXRlLCBwaWVjZSwga2V5LCByZWFsUHJvbSk7XG4gICAgdW5zZWxlY3Qoc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIHVuc2VsZWN0KHN0YXRlKTtcbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdXNlck1vdmUoXG4gIHN0YXRlOiBIZWFkbGVzc1N0YXRlLFxuICBvcmlnOiBzZy5LZXksXG4gIGRlc3Q6IHNnLktleSxcbiAgcHJvbT86IGJvb2xlYW4sXG4pOiBib29sZWFuIHtcbiAgY29uc3QgcmVhbFByb20gPSBwcm9tIHx8IHN0YXRlLnByb21vdGlvbi5mb3JjZU1vdmVQcm9tb3Rpb24ob3JpZywgZGVzdCk7XG4gIGlmIChjYW5Nb3ZlKHN0YXRlLCBvcmlnLCBkZXN0KSkge1xuICAgIGNvbnN0IHJlc3VsdCA9IGJhc2VVc2VyTW92ZShzdGF0ZSwgb3JpZywgZGVzdCwgcmVhbFByb20pO1xuICAgIGlmIChyZXN1bHQpIHtcbiAgICAgIHVuc2VsZWN0KHN0YXRlKTtcbiAgICAgIGNvbnN0IG1ldGFkYXRhOiBzZy5Nb3ZlTWV0YWRhdGEgPSB7IHByZW1hZGU6IGZhbHNlIH07XG4gICAgICBpZiAocmVzdWx0ICE9PSB0cnVlKSBtZXRhZGF0YS5jYXB0dXJlZCA9IHJlc3VsdDtcbiAgICAgIGNhbGxVc2VyRnVuY3Rpb24oc3RhdGUubW92YWJsZS5ldmVudHMuYWZ0ZXIsIG9yaWcsIGRlc3QsIHJlYWxQcm9tLCBtZXRhZGF0YSk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH0gZWxzZSBpZiAoY2FuUHJlbW92ZShzdGF0ZSwgb3JpZywgZGVzdCkpIHtcbiAgICBzZXRQcmVtb3ZlKHN0YXRlLCBvcmlnLCBkZXN0LCByZWFsUHJvbSk7XG4gICAgdW5zZWxlY3Qoc3RhdGUpO1xuICAgIHJldHVybiB0cnVlO1xuICB9XG4gIHVuc2VsZWN0KHN0YXRlKTtcbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmFzZVByb21vdGlvbkRpYWxvZyhzdGF0ZTogSGVhZGxlc3NTdGF0ZSwgcGllY2U6IHNnLlBpZWNlLCBrZXk6IHNnLktleSk6IGJvb2xlYW4ge1xuICBjb25zdCBwcm9tb3RlZFBpZWNlID0gcHJvbW90ZVBpZWNlKHN0YXRlLCBwaWVjZSk7XG4gIGlmIChzdGF0ZS52aWV3T25seSB8fCBzdGF0ZS5wcm9tb3Rpb24uY3VycmVudCB8fCAhcHJvbW90ZWRQaWVjZSkgcmV0dXJuIGZhbHNlO1xuXG4gIHN0YXRlLnByb21vdGlvbi5jdXJyZW50ID0geyBwaWVjZSwgcHJvbW90ZWRQaWVjZSwga2V5LCBkcmFnZ2VkOiAhIXN0YXRlLmRyYWdnYWJsZS5jdXJyZW50IH07XG4gIHN0YXRlLmhvdmVyZWQgPSBrZXk7XG5cbiAgcmV0dXJuIHRydWU7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwcm9tb3Rpb25EaWFsb2dEcm9wKHN0YXRlOiBIZWFkbGVzc1N0YXRlLCBwaWVjZTogc2cuUGllY2UsIGtleTogc2cuS2V5KTogYm9vbGVhbiB7XG4gIGlmIChcbiAgICBjYW5Ecm9wUHJvbW90ZShzdGF0ZSwgcGllY2UsIGtleSkgJiZcbiAgICAoY2FuRHJvcChzdGF0ZSwgcGllY2UsIGtleSkgfHwgY2FuUHJlZHJvcChzdGF0ZSwgcGllY2UsIGtleSkpXG4gICkge1xuICAgIGlmIChiYXNlUHJvbW90aW9uRGlhbG9nKHN0YXRlLCBwaWVjZSwga2V5KSkge1xuICAgICAgY2FsbFVzZXJGdW5jdGlvbihzdGF0ZS5wcm9tb3Rpb24uZXZlbnRzLmluaXRpYXRlZCk7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH1cbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcHJvbW90aW9uRGlhbG9nTW92ZShzdGF0ZTogSGVhZGxlc3NTdGF0ZSwgb3JpZzogc2cuS2V5LCBkZXN0OiBzZy5LZXkpOiBib29sZWFuIHtcbiAgaWYgKFxuICAgIGNhbk1vdmVQcm9tb3RlKHN0YXRlLCBvcmlnLCBkZXN0KSAmJlxuICAgIChjYW5Nb3ZlKHN0YXRlLCBvcmlnLCBkZXN0KSB8fCBjYW5QcmVtb3ZlKHN0YXRlLCBvcmlnLCBkZXN0KSlcbiAgKSB7XG4gICAgY29uc3QgcGllY2UgPSBzdGF0ZS5waWVjZXMuZ2V0KG9yaWcpO1xuICAgIGlmIChwaWVjZSAmJiBiYXNlUHJvbW90aW9uRGlhbG9nKHN0YXRlLCBwaWVjZSwgZGVzdCkpIHtcbiAgICAgIGNhbGxVc2VyRnVuY3Rpb24oc3RhdGUucHJvbW90aW9uLmV2ZW50cy5pbml0aWF0ZWQpO1xuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICB9XG4gIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gcHJvbW90ZVBpZWNlKHM6IEhlYWRsZXNzU3RhdGUsIHBpZWNlOiBzZy5QaWVjZSk6IHNnLlBpZWNlIHwgdW5kZWZpbmVkIHtcbiAgY29uc3QgcHJvbVJvbGUgPSBzLnByb21vdGlvbi5wcm9tb3Rlc1RvKHBpZWNlLnJvbGUpO1xuICByZXR1cm4gcHJvbVJvbGUgIT09IHVuZGVmaW5lZCA/IHsgY29sb3I6IHBpZWNlLmNvbG9yLCByb2xlOiBwcm9tUm9sZSB9IDogdW5kZWZpbmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZGVsZXRlUGllY2Uoc3RhdGU6IEhlYWRsZXNzU3RhdGUsIGtleTogc2cuS2V5KTogdm9pZCB7XG4gIGlmIChzdGF0ZS5waWVjZXMuZGVsZXRlKGtleSkpIHtcbiAgICBjbGVhclByZURlc3RzKHN0YXRlKTtcbiAgICBjYWxsVXNlckZ1bmN0aW9uKHN0YXRlLmV2ZW50cy5jaGFuZ2UpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZWxlY3RTcXVhcmUoXG4gIHN0YXRlOiBIZWFkbGVzc1N0YXRlLFxuICBrZXk6IHNnLktleSxcbiAgcHJvbT86IGJvb2xlYW4sXG4gIGZvcmNlPzogYm9vbGVhbixcbik6IHZvaWQge1xuICBjYWxsVXNlckZ1bmN0aW9uKHN0YXRlLmV2ZW50cy5zZWxlY3QsIGtleSk7XG5cbiAgLy8gdW5zZWxlY3QgaWYgc2VsZWN0aW5nIHNlbGVjdGVkIGtleSwga2VlcCBzZWxlY3RlZCBmb3IgZHJhZ1xuICBpZiAoIXN0YXRlLmRyYWdnYWJsZS5lbmFibGVkICYmIHN0YXRlLnNlbGVjdGVkID09PSBrZXkpIHtcbiAgICBjYWxsVXNlckZ1bmN0aW9uKHN0YXRlLmV2ZW50cy51bnNlbGVjdCwga2V5KTtcbiAgICB1bnNlbGVjdChzdGF0ZSk7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgLy8gdHJ5IG1vdmluZy9kcm9wcGluZ1xuICBpZiAoXG4gICAgc3RhdGUuc2VsZWN0YWJsZS5lbmFibGVkIHx8XG4gICAgZm9yY2UgfHxcbiAgICAoc3RhdGUuc2VsZWN0YWJsZS5mb3JjZVNwYXJlcyAmJiBzdGF0ZS5zZWxlY3RlZFBpZWNlICYmIHN0YXRlLmRyb3BwYWJsZS5zcGFyZSlcbiAgKSB7XG4gICAgaWYgKHN0YXRlLnNlbGVjdGVkUGllY2UgJiYgdXNlckRyb3Aoc3RhdGUsIHN0YXRlLnNlbGVjdGVkUGllY2UsIGtleSwgcHJvbSkpIHJldHVybjtcbiAgICBlbHNlIGlmIChzdGF0ZS5zZWxlY3RlZCAmJiB1c2VyTW92ZShzdGF0ZSwgc3RhdGUuc2VsZWN0ZWQsIGtleSwgcHJvbSkpIHJldHVybjtcbiAgfVxuXG4gIGlmIChcbiAgICAoc3RhdGUuc2VsZWN0YWJsZS5lbmFibGVkIHx8IHN0YXRlLmRyYWdnYWJsZS5lbmFibGVkIHx8IGZvcmNlKSAmJlxuICAgIChpc01vdmFibGUoc3RhdGUsIGtleSkgfHwgaXNQcmVtb3ZhYmxlKHN0YXRlLCBrZXkpKVxuICApIHtcbiAgICBzZXRTZWxlY3RlZChzdGF0ZSwga2V5KTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gc2VsZWN0UGllY2UoXG4gIHN0YXRlOiBIZWFkbGVzc1N0YXRlLFxuICBwaWVjZTogc2cuUGllY2UsXG4gIHNwYXJlPzogYm9vbGVhbixcbiAgZm9yY2U/OiBib29sZWFuLFxuICBhcGk/OiBib29sZWFuLFxuKTogdm9pZCB7XG4gIGNhbGxVc2VyRnVuY3Rpb24oc3RhdGUuZXZlbnRzLnBpZWNlU2VsZWN0LCBwaWVjZSk7XG5cbiAgaWYgKHN0YXRlLnNlbGVjdGFibGUuYWRkU3BhcmVzVG9IYW5kICYmIHN0YXRlLmRyb3BwYWJsZS5zcGFyZSAmJiBzdGF0ZS5zZWxlY3RlZFBpZWNlKSB7XG4gICAgYWRkVG9IYW5kKHN0YXRlLCB7IHJvbGU6IHN0YXRlLnNlbGVjdGVkUGllY2Uucm9sZSwgY29sb3I6IHBpZWNlLmNvbG9yIH0pO1xuICAgIGNhbGxVc2VyRnVuY3Rpb24oc3RhdGUuZXZlbnRzLmNoYW5nZSk7XG4gICAgdW5zZWxlY3Qoc3RhdGUpO1xuICB9IGVsc2UgaWYgKFxuICAgICFhcGkgJiZcbiAgICAhc3RhdGUuZHJhZ2dhYmxlLmVuYWJsZWQgJiZcbiAgICBzdGF0ZS5zZWxlY3RlZFBpZWNlICYmXG4gICAgc2FtZVBpZWNlKHN0YXRlLnNlbGVjdGVkUGllY2UsIHBpZWNlKVxuICApIHtcbiAgICBjYWxsVXNlckZ1bmN0aW9uKHN0YXRlLmV2ZW50cy5waWVjZVVuc2VsZWN0LCBwaWVjZSk7XG4gICAgdW5zZWxlY3Qoc3RhdGUpO1xuICB9IGVsc2UgaWYgKFxuICAgIChzdGF0ZS5zZWxlY3RhYmxlLmVuYWJsZWQgfHwgc3RhdGUuZHJhZ2dhYmxlLmVuYWJsZWQgfHwgZm9yY2UpICYmXG4gICAgKGlzRHJvcHBhYmxlKHN0YXRlLCBwaWVjZSwgISFzcGFyZSkgfHwgaXNQcmVkcm9wcGFibGUoc3RhdGUsIHBpZWNlKSlcbiAgKSB7XG4gICAgc2V0U2VsZWN0ZWRQaWVjZShzdGF0ZSwgcGllY2UpO1xuICAgIHN0YXRlLmRyb3BwYWJsZS5zcGFyZSA9ICEhc3BhcmU7XG4gIH0gZWxzZSB7XG4gICAgdW5zZWxlY3Qoc3RhdGUpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXRTZWxlY3RlZChzdGF0ZTogSGVhZGxlc3NTdGF0ZSwga2V5OiBzZy5LZXkpOiB2b2lkIHtcbiAgdW5zZWxlY3Qoc3RhdGUpO1xuICBzdGF0ZS5zZWxlY3RlZCA9IGtleTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNldFNlbGVjdGVkUGllY2Uoc3RhdGU6IEhlYWRsZXNzU3RhdGUsIHBpZWNlOiBzZy5QaWVjZSk6IHZvaWQge1xuICB1bnNlbGVjdChzdGF0ZSk7XG4gIHN0YXRlLnNlbGVjdGVkUGllY2UgPSBwaWVjZTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNsZWFyUHJlRGVzdHMoc3RhdGU6IEhlYWRsZXNzU3RhdGUpOiB2b2lkIHtcbiAgc3RhdGUucHJlbW92YWJsZS5kZXN0cyA9IHN0YXRlLnByZWRyb3BwYWJsZS5kZXN0cyA9IHVuZGVmaW5lZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHVuc2VsZWN0KHN0YXRlOiBIZWFkbGVzc1N0YXRlKTogdm9pZCB7XG4gIHN0YXRlLnNlbGVjdGVkID0gc3RhdGUuc2VsZWN0ZWRQaWVjZSA9IHVuZGVmaW5lZDtcbiAgc3RhdGUuZHJvcHBhYmxlLnNwYXJlID0gZmFsc2U7XG4gIGlmIChzdGF0ZS5wcm9tb3Rpb24uY3VycmVudCkge1xuICAgIHN0YXRlLnByb21vdGlvbi5jdXJyZW50ID0gc3RhdGUuaG92ZXJlZCA9IHVuZGVmaW5lZDtcbiAgICBjYWxsVXNlckZ1bmN0aW9uKHN0YXRlLnByb21vdGlvbi5ldmVudHMuY2FuY2VsKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gdW5zZWxlY3RNaXNzaW5nUGllY2Uoc3RhdGU6IEhlYWRsZXNzU3RhdGUpOiB2b2lkIHtcbiAgY29uc3QgcGllY2UgPSBzdGF0ZS5zZWxlY3RlZCA/IHN0YXRlLnBpZWNlcy5nZXQoc3RhdGUuc2VsZWN0ZWQpIDogc3RhdGUuc2VsZWN0ZWRQaWVjZTtcbiAgaWYgKFxuICAgIChzdGF0ZS5wcm9tb3Rpb24uY3VycmVudCAmJiAoIXBpZWNlIHx8ICFzYW1lUGllY2UocGllY2UsIHN0YXRlLnByb21vdGlvbi5jdXJyZW50LnBpZWNlKSkpIHx8XG4gICAgKHN0YXRlLnNlbGVjdGVkICYmICFwaWVjZSkgfHxcbiAgICAoc3RhdGUuc2VsZWN0ZWRQaWVjZSAmJiAhc3RhdGUuZHJvcHBhYmxlLnNwYXJlICYmIG51bWJlckluSGFuZChzdGF0ZSwgc3RhdGUuc2VsZWN0ZWRQaWVjZSkgPD0gMClcbiAgKVxuICAgIHVuc2VsZWN0KHN0YXRlKTtcbn1cblxuZnVuY3Rpb24gaXNNb3ZhYmxlKHN0YXRlOiBIZWFkbGVzc1N0YXRlLCBvcmlnOiBzZy5LZXkpOiBib29sZWFuIHtcbiAgY29uc3QgcGllY2UgPSBzdGF0ZS5waWVjZXMuZ2V0KG9yaWcpO1xuICByZXR1cm4gKFxuICAgICEhcGllY2UgJiZcbiAgICAoc3RhdGUuYWN0aXZlQ29sb3IgPT09ICdib3RoJyB8fFxuICAgICAgKHN0YXRlLmFjdGl2ZUNvbG9yID09PSBwaWVjZS5jb2xvciAmJiBzdGF0ZS50dXJuQ29sb3IgPT09IHBpZWNlLmNvbG9yKSlcbiAgKTtcbn1cblxuZnVuY3Rpb24gaXNEcm9wcGFibGUoc3RhdGU6IEhlYWRsZXNzU3RhdGUsIHBpZWNlOiBzZy5QaWVjZSwgc3BhcmU6IGJvb2xlYW4pOiBib29sZWFuIHtcbiAgcmV0dXJuIChcbiAgICAoc3BhcmUgfHwgbnVtYmVySW5IYW5kKHN0YXRlLCBwaWVjZSkgPiAwKSAmJlxuICAgIChzdGF0ZS5hY3RpdmVDb2xvciA9PT0gJ2JvdGgnIHx8XG4gICAgICAoc3RhdGUuYWN0aXZlQ29sb3IgPT09IHBpZWNlLmNvbG9yICYmIHN0YXRlLnR1cm5Db2xvciA9PT0gcGllY2UuY29sb3IpKVxuICApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FuTW92ZShzdGF0ZTogSGVhZGxlc3NTdGF0ZSwgb3JpZzogc2cuS2V5LCBkZXN0OiBzZy5LZXkpOiBib29sZWFuIHtcbiAgcmV0dXJuIChcbiAgICBvcmlnICE9PSBkZXN0ICYmXG4gICAgaXNNb3ZhYmxlKHN0YXRlLCBvcmlnKSAmJlxuICAgIChzdGF0ZS5tb3ZhYmxlLmZyZWUgfHwgISFzdGF0ZS5tb3ZhYmxlLmRlc3RzPy5nZXQob3JpZyk/LmluY2x1ZGVzKGRlc3QpKVxuICApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FuRHJvcChcbiAgc3RhdGU6IEhlYWRsZXNzU3RhdGUsXG4gIHBpZWNlOiBzZy5QaWVjZSxcbiAgZGVzdDogc2cuS2V5LFxuICBzcGFyZTogYm9vbGVhbiA9IHN0YXRlLmRyb3BwYWJsZS5zcGFyZSxcbik6IGJvb2xlYW4ge1xuICByZXR1cm4gKFxuICAgIGlzRHJvcHBhYmxlKHN0YXRlLCBwaWVjZSwgc3BhcmUpICYmXG4gICAgKHN0YXRlLmRyb3BwYWJsZS5mcmVlIHx8XG4gICAgICBzcGFyZSB8fFxuICAgICAgISFzdGF0ZS5kcm9wcGFibGUuZGVzdHM/LmdldChwaWVjZU5hbWVPZihwaWVjZSkpPy5pbmNsdWRlcyhkZXN0KSlcbiAgKTtcbn1cblxuZnVuY3Rpb24gY2FuTW92ZVByb21vdGUoc3RhdGU6IEhlYWRsZXNzU3RhdGUsIG9yaWc6IHNnLktleSwgZGVzdDogc2cuS2V5KTogYm9vbGVhbiB7XG4gIGNvbnN0IHBpZWNlID0gc3RhdGUucGllY2VzLmdldChvcmlnKTtcbiAgcmV0dXJuICEhcGllY2UgJiYgc3RhdGUucHJvbW90aW9uLm1vdmVQcm9tb3Rpb25EaWFsb2cob3JpZywgZGVzdCk7XG59XG5cbmZ1bmN0aW9uIGNhbkRyb3BQcm9tb3RlKHN0YXRlOiBIZWFkbGVzc1N0YXRlLCBwaWVjZTogc2cuUGllY2UsIGtleTogc2cuS2V5KTogYm9vbGVhbiB7XG4gIHJldHVybiAhc3RhdGUuZHJvcHBhYmxlLnNwYXJlICYmIHN0YXRlLnByb21vdGlvbi5kcm9wUHJvbW90aW9uRGlhbG9nKHBpZWNlLCBrZXkpO1xufVxuXG5mdW5jdGlvbiBpc1ByZW1vdmFibGUoc3RhdGU6IEhlYWRsZXNzU3RhdGUsIG9yaWc6IHNnLktleSk6IGJvb2xlYW4ge1xuICBjb25zdCBwaWVjZSA9IHN0YXRlLnBpZWNlcy5nZXQob3JpZyk7XG4gIHJldHVybiAoXG4gICAgISFwaWVjZSAmJlxuICAgIHN0YXRlLnByZW1vdmFibGUuZW5hYmxlZCAmJlxuICAgIHN0YXRlLmFjdGl2ZUNvbG9yID09PSBwaWVjZS5jb2xvciAmJlxuICAgIHN0YXRlLnR1cm5Db2xvciAhPT0gcGllY2UuY29sb3JcbiAgKTtcbn1cblxuZnVuY3Rpb24gaXNQcmVkcm9wcGFibGUoc3RhdGU6IEhlYWRsZXNzU3RhdGUsIHBpZWNlOiBzZy5QaWVjZSk6IGJvb2xlYW4ge1xuICByZXR1cm4gKFxuICAgIG51bWJlckluSGFuZChzdGF0ZSwgcGllY2UpID4gMCAmJlxuICAgIHN0YXRlLnByZWRyb3BwYWJsZS5lbmFibGVkICYmXG4gICAgc3RhdGUuYWN0aXZlQ29sb3IgPT09IHBpZWNlLmNvbG9yICYmXG4gICAgc3RhdGUudHVybkNvbG9yICE9PSBwaWVjZS5jb2xvclxuICApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcHJlbW92ZURlc3RzKHN0YXRlOiBIZWFkbGVzc1N0YXRlLCBvcmlnOiBzZy5LZXkpOiBzZy5LZXlbXSB7XG4gIGlmICghaXNQcmVtb3ZhYmxlKHN0YXRlLCBvcmlnKSB8fCAhc3RhdGUucHJlbW92YWJsZS5nZW5lcmF0ZSkgcmV0dXJuIFtdO1xuICBpZiAoIXN0YXRlLnByZW1vdmFibGUuZGVzdHMpIHN0YXRlLnByZW1vdmFibGUuZGVzdHMgPSBuZXcgTWFwKCk7XG4gIGxldCBkZXN0cyA9IHN0YXRlLnByZW1vdmFibGUuZGVzdHMuZ2V0KG9yaWcpO1xuICBpZiAoIWRlc3RzKSB7XG4gICAgZGVzdHMgPSBzdGF0ZS5wcmVtb3ZhYmxlLmdlbmVyYXRlKG9yaWcsIHN0YXRlLnBpZWNlcyk7XG4gICAgc3RhdGUucHJlbW92YWJsZS5kZXN0cy5zZXQob3JpZywgZGVzdHMpO1xuICB9XG4gIHJldHVybiBkZXN0cztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHByZWRyb3BEZXN0cyhzdGF0ZTogSGVhZGxlc3NTdGF0ZSwgcGllY2U6IHNnLlBpZWNlKTogc2cuS2V5W10ge1xuICBpZiAoIWlzUHJlZHJvcHBhYmxlKHN0YXRlLCBwaWVjZSkgfHwgIXN0YXRlLnByZWRyb3BwYWJsZS5nZW5lcmF0ZSkgcmV0dXJuIFtdO1xuICBpZiAoIXN0YXRlLnByZWRyb3BwYWJsZS5kZXN0cykgc3RhdGUucHJlZHJvcHBhYmxlLmRlc3RzID0gbmV3IE1hcCgpO1xuICBjb25zdCBuYW1lID0gcGllY2VOYW1lT2YocGllY2UpO1xuICBsZXQgZGVzdHMgPSBzdGF0ZS5wcmVkcm9wcGFibGUuZGVzdHMuZ2V0KG5hbWUpO1xuICBpZiAoIWRlc3RzKSB7XG4gICAgZGVzdHMgPSBzdGF0ZS5wcmVkcm9wcGFibGUuZ2VuZXJhdGUocGllY2UsIHN0YXRlLnBpZWNlcyk7XG4gICAgc3RhdGUucHJlZHJvcHBhYmxlLmRlc3RzLnNldChuYW1lLCBkZXN0cyk7XG4gIH1cbiAgcmV0dXJuIGRlc3RzO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gY2FuUHJlbW92ZShzdGF0ZTogSGVhZGxlc3NTdGF0ZSwgb3JpZzogc2cuS2V5LCBkZXN0OiBzZy5LZXkpOiBib29sZWFuIHtcbiAgcmV0dXJuIG9yaWcgIT09IGRlc3QgJiYgcHJlbW92ZURlc3RzKHN0YXRlLCBvcmlnKS5pbmNsdWRlcyhkZXN0KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhblByZWRyb3Aoc3RhdGU6IEhlYWRsZXNzU3RhdGUsIHBpZWNlOiBzZy5QaWVjZSwgZGVzdDogc2cuS2V5KTogYm9vbGVhbiB7XG4gIGNvbnN0IGRlc3RQaWVjZSA9IHN0YXRlLnBpZWNlcy5nZXQoZGVzdCk7XG4gIHJldHVybiAoXG4gICAgKCFkZXN0UGllY2UgfHwgZGVzdFBpZWNlLmNvbG9yICE9PSBzdGF0ZS5hY3RpdmVDb2xvcikgJiZcbiAgICBwcmVkcm9wRGVzdHMoc3RhdGUsIHBpZWNlKS5pbmNsdWRlcyhkZXN0KVxuICApO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNEcmFnZ2FibGUoc3RhdGU6IEhlYWRsZXNzU3RhdGUsIHBpZWNlOiBzZy5QaWVjZSwgZnJvbUhhbmQgPSBmYWxzZSk6IGJvb2xlYW4ge1xuICByZXR1cm4gKFxuICAgIHN0YXRlLmRyYWdnYWJsZS5lbmFibGVkICYmXG4gICAgKHN0YXRlLmFjdGl2ZUNvbG9yID09PSAnYm90aCcgfHxcbiAgICAgIChzdGF0ZS5hY3RpdmVDb2xvciA9PT0gcGllY2UuY29sb3IgJiZcbiAgICAgICAgKHN0YXRlLnR1cm5Db2xvciA9PT0gcGllY2UuY29sb3IgfHxcbiAgICAgICAgICAoZnJvbUhhbmQgPyBzdGF0ZS5wcmVkcm9wcGFibGUuZW5hYmxlZCA6IHN0YXRlLnByZW1vdmFibGUuZW5hYmxlZCkpKSlcbiAgKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBsYXlQcmVtb3ZlKHN0YXRlOiBIZWFkbGVzc1N0YXRlKTogYm9vbGVhbiB7XG4gIGNvbnN0IG1vdmUgPSBzdGF0ZS5wcmVtb3ZhYmxlLmN1cnJlbnQ7XG4gIGlmICghbW92ZSkgcmV0dXJuIGZhbHNlO1xuICBjb25zdCBvcmlnID0gbW92ZS5vcmlnO1xuICBjb25zdCBkZXN0ID0gbW92ZS5kZXN0O1xuICBjb25zdCBwcm9tID0gbW92ZS5wcm9tO1xuICBsZXQgc3VjY2VzcyA9IGZhbHNlO1xuICBjb25zdCBwaWVjZSA9IHN0YXRlLnBpZWNlcy5nZXQob3JpZyk7XG4gIGlmIChwaWVjZSAmJiBzYW1lUGllY2UocGllY2UsIG1vdmUucGllY2UpICYmIGNhbk1vdmUoc3RhdGUsIG9yaWcsIGRlc3QpKSB7XG4gICAgY29uc3QgcmVzdWx0ID0gYmFzZVVzZXJNb3ZlKHN0YXRlLCBvcmlnLCBkZXN0LCBwcm9tKTtcbiAgICBpZiAocmVzdWx0KSB7XG4gICAgICBjb25zdCBtZXRhZGF0YTogc2cuTW92ZU1ldGFkYXRhID0geyBwcmVtYWRlOiB0cnVlIH07XG4gICAgICBpZiAocmVzdWx0ICE9PSB0cnVlKSBtZXRhZGF0YS5jYXB0dXJlZCA9IHJlc3VsdDtcbiAgICAgIGNhbGxVc2VyRnVuY3Rpb24oc3RhdGUubW92YWJsZS5ldmVudHMuYWZ0ZXIsIG9yaWcsIGRlc3QsIHByb20sIG1ldGFkYXRhKTtcbiAgICAgIHN1Y2Nlc3MgPSB0cnVlO1xuICAgIH1cbiAgfVxuICB1bnNldFByZW1vdmUoc3RhdGUpO1xuICByZXR1cm4gc3VjY2Vzcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHBsYXlQcmVkcm9wKHN0YXRlOiBIZWFkbGVzc1N0YXRlKTogYm9vbGVhbiB7XG4gIGNvbnN0IGRyb3AgPSBzdGF0ZS5wcmVkcm9wcGFibGUuY3VycmVudDtcbiAgaWYgKCFkcm9wKSByZXR1cm4gZmFsc2U7XG4gIGNvbnN0IHBpZWNlID0gZHJvcC5waWVjZTtcbiAgY29uc3Qga2V5ID0gZHJvcC5rZXk7XG4gIGNvbnN0IHByb20gPSBkcm9wLnByb207XG4gIGxldCBzdWNjZXNzID0gZmFsc2U7XG4gIC8vIEEgcXVldWVkIGRyb3AgYWx3YXlzIGNvbWVzIGZyb20gaGFuZCwgcmVnYXJkbGVzcyBvZiB0aGUgY3VycmVudCBlZGl0b3Igc2VsZWN0aW9uLlxuICBpZiAoY2FuRHJvcChzdGF0ZSwgcGllY2UsIGtleSwgZmFsc2UpKSB7XG4gICAgaWYgKGJhc2VVc2VyRHJvcChzdGF0ZSwgcGllY2UsIGtleSwgcHJvbSwgZmFsc2UpKSB7XG4gICAgICBjYWxsVXNlckZ1bmN0aW9uKHN0YXRlLmRyb3BwYWJsZS5ldmVudHMuYWZ0ZXIsIHBpZWNlLCBrZXksIHByb20sIHsgcHJlbWFkZTogdHJ1ZSB9KTtcbiAgICAgIHN1Y2Nlc3MgPSB0cnVlO1xuICAgIH1cbiAgfVxuICB1bnNldFByZWRyb3Aoc3RhdGUpO1xuICByZXR1cm4gc3VjY2Vzcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbmNlbE1vdmVPckRyb3Aoc3RhdGU6IEhlYWRsZXNzU3RhdGUpOiB2b2lkIHtcbiAgdW5zZXRQcmVtb3ZlKHN0YXRlKTtcbiAgdW5zZXRQcmVkcm9wKHN0YXRlKTtcbiAgdW5zZWxlY3Qoc3RhdGUpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc3RvcChzdGF0ZTogSGVhZGxlc3NTdGF0ZSk6IHZvaWQge1xuICBzdGF0ZS5hY3RpdmVDb2xvciA9XG4gICAgc3RhdGUubW92YWJsZS5kZXN0cyA9XG4gICAgc3RhdGUuZHJvcHBhYmxlLmRlc3RzID1cbiAgICBzdGF0ZS5kcmFnZ2FibGUuY3VycmVudCA9XG4gICAgc3RhdGUuYW5pbWF0aW9uLmN1cnJlbnQgPVxuICAgIHN0YXRlLmhvdmVyZWQgPVxuICAgICAgdW5kZWZpbmVkO1xuICBjYW5jZWxNb3ZlT3JEcm9wKHN0YXRlKTtcbn1cbiIsICJpbXBvcnQgeyBmaWxlcywgcmFua3MgfSBmcm9tICcuL2NvbnN0YW50cy5qcyc7XG5pbXBvcnQgdHlwZSAqIGFzIHNnIGZyb20gJy4vdHlwZXMuanMnO1xuaW1wb3J0IHsgcG9zMmtleSB9IGZyb20gJy4vdXRpbC5qcyc7XG5cbmV4cG9ydCBmdW5jdGlvbiBpbmZlckRpbWVuc2lvbnMoYm9hcmRTZmVuOiBzZy5Cb2FyZFNmZW4pOiBzZy5EaW1lbnNpb25zIHtcbiAgY29uc3QgcmFua3MgPSBib2FyZFNmZW4uc3BsaXQoL1sgX10vLCAxKVswXS5zcGxpdCgnLycpO1xuICBjb25zdCBmaXJzdEZpbGUgPSByYW5rc1swXS5zcGxpdCgnJyk7XG4gIGxldCBmaWxlc0NudCA9IDA7XG4gIGxldCBjbnQgPSAwO1xuICBmb3IgKGNvbnN0IGMgb2YgZmlyc3RGaWxlKSB7XG4gICAgY29uc3QgbmIgPSBjLmNoYXJDb2RlQXQoMCk7XG4gICAgaWYgKG5iIDwgNTggJiYgbmIgPiA0NykgY250ID0gY250ICogMTAgKyBuYiAtIDQ4O1xuICAgIGVsc2UgaWYgKGMgIT09ICcrJykge1xuICAgICAgZmlsZXNDbnQgKz0gY250ICsgMTtcbiAgICAgIGNudCA9IDA7XG4gICAgfVxuICB9XG4gIGZpbGVzQ250ICs9IGNudDtcbiAgcmV0dXJuIHsgZmlsZXM6IGZpbGVzQ250LCByYW5rczogcmFua3MubGVuZ3RoIH07XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZmVuVG9Cb2FyZChcbiAgc2Zlbjogc2cuQm9hcmRTZmVuLFxuICBkaW1zOiBzZy5EaW1lbnNpb25zLFxuICBmcm9tRm9yc3l0aD86IChmb3JzeXRoOiBzdHJpbmcpID0+IHNnLlJvbGVTdHJpbmcgfCB1bmRlZmluZWQsXG4pOiBzZy5QaWVjZXMge1xuICBjb25zdCBzZmVuUGFyc2VyID0gZnJvbUZvcnN5dGggfHwgc3RhbmRhcmRGcm9tRm9yc3l0aDtcbiAgY29uc3QgcGllY2VzOiBzZy5QaWVjZXMgPSBuZXcgTWFwKCk7XG4gIGxldCB4ID0gZGltcy5maWxlcyAtIDE7XG4gIGxldCB5ID0gMDtcbiAgZm9yIChsZXQgaSA9IDA7IGkgPCBzZmVuLmxlbmd0aDsgaSsrKSB7XG4gICAgc3dpdGNoIChzZmVuW2ldKSB7XG4gICAgICBjYXNlICcgJzpcbiAgICAgIGNhc2UgJ18nOlxuICAgICAgICByZXR1cm4gcGllY2VzO1xuICAgICAgY2FzZSAnLyc6XG4gICAgICAgICsreTtcbiAgICAgICAgaWYgKHkgPiBkaW1zLnJhbmtzIC0gMSkgcmV0dXJuIHBpZWNlcztcbiAgICAgICAgeCA9IGRpbXMuZmlsZXMgLSAxO1xuICAgICAgICBicmVhaztcbiAgICAgIGRlZmF1bHQ6IHtcbiAgICAgICAgY29uc3QgbmIxID0gc2ZlbltpXS5jaGFyQ29kZUF0KDApO1xuICAgICAgICBjb25zdCBuYjIgPSBzZmVuW2kgKyAxXSAmJiBzZmVuW2kgKyAxXS5jaGFyQ29kZUF0KDApO1xuICAgICAgICBpZiAobmIxIDwgNTggJiYgbmIxID4gNDcpIHtcbiAgICAgICAgICBpZiAobmIyICYmIG5iMiA8IDU4ICYmIG5iMiA+IDQ3KSB7XG4gICAgICAgICAgICB4IC09IChuYjEgLSA0OCkgKiAxMCArIChuYjIgLSA0OCk7XG4gICAgICAgICAgICBpKys7XG4gICAgICAgICAgfSBlbHNlIHggLT0gbmIxIC0gNDg7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgY29uc3Qgcm9sZVN0ciA9IHNmZW5baV0gPT09ICcrJyAmJiBzZmVuLmxlbmd0aCA+IGkgKyAxID8gYCske3NmZW5bKytpXX1gIDogc2ZlbltpXTtcbiAgICAgICAgICBjb25zdCByb2xlID0gc2ZlblBhcnNlcihyb2xlU3RyKTtcbiAgICAgICAgICBpZiAoeCA+PSAwICYmIHJvbGUpIHtcbiAgICAgICAgICAgIGNvbnN0IGNvbG9yID0gcm9sZVN0ciA9PT0gcm9sZVN0ci50b0xvd2VyQ2FzZSgpID8gJ2dvdGUnIDogJ3NlbnRlJztcbiAgICAgICAgICAgIHBpZWNlcy5zZXQocG9zMmtleShbeCwgeV0pLCB7XG4gICAgICAgICAgICAgIHJvbGU6IHJvbGUsXG4gICAgICAgICAgICAgIGNvbG9yOiBjb2xvcixcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH1cbiAgICAgICAgICAtLXg7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuIHBpZWNlcztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJvYXJkVG9TZmVuKFxuICBwaWVjZXM6IHNnLlBpZWNlcyxcbiAgZGltczogc2cuRGltZW5zaW9ucyxcbiAgdG9Gb3JzeXRoPzogKHJvbGU6IHNnLlJvbGVTdHJpbmcpID0+IHN0cmluZyB8IHVuZGVmaW5lZCxcbik6IHNnLkJvYXJkU2ZlbiB7XG4gIGNvbnN0IHNmZW5SZW5kZXJlciA9IHRvRm9yc3l0aCB8fCBzdGFuZGFyZFRvRm9yc3l0aDtcbiAgY29uc3QgcmV2ZXJzZWRGaWxlcyA9IGZpbGVzLnNsaWNlKDAsIGRpbXMuZmlsZXMpLnJldmVyc2UoKTtcbiAgcmV0dXJuIHJhbmtzXG4gICAgLnNsaWNlKDAsIGRpbXMucmFua3MpXG4gICAgLm1hcCgoeSkgPT5cbiAgICAgIHJldmVyc2VkRmlsZXNcbiAgICAgICAgLm1hcCgoeCkgPT4ge1xuICAgICAgICAgIGNvbnN0IHBpZWNlID0gcGllY2VzLmdldCgoeCArIHkpIGFzIHNnLktleSk7XG4gICAgICAgICAgY29uc3QgZm9yc3l0aCA9IHBpZWNlICYmIHNmZW5SZW5kZXJlcihwaWVjZS5yb2xlKTtcbiAgICAgICAgICBpZiAoZm9yc3l0aCkge1xuICAgICAgICAgICAgcmV0dXJuIHBpZWNlLmNvbG9yID09PSAnc2VudGUnID8gZm9yc3l0aC50b1VwcGVyQ2FzZSgpIDogZm9yc3l0aC50b0xvd2VyQ2FzZSgpO1xuICAgICAgICAgIH0gZWxzZSByZXR1cm4gJzEnO1xuICAgICAgICB9KVxuICAgICAgICAuam9pbignJyksXG4gICAgKVxuICAgIC5qb2luKCcvJylcbiAgICAucmVwbGFjZSgvMXsyLH0vZywgKHMpID0+IHMubGVuZ3RoLnRvU3RyaW5nKCkpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2ZlblRvSGFuZHMoXG4gIHNmZW46IHNnLkhhbmRzU2ZlbixcbiAgZnJvbUZvcnN5dGg/OiAoZm9yc3l0aDogc3RyaW5nKSA9PiBzZy5Sb2xlU3RyaW5nIHwgdW5kZWZpbmVkLFxuKTogc2cuSGFuZHMge1xuICBjb25zdCBzZmVuUGFyc2VyID0gZnJvbUZvcnN5dGggfHwgc3RhbmRhcmRGcm9tRm9yc3l0aDtcbiAgY29uc3Qgc2VudGU6IHNnLkhhbmQgPSBuZXcgTWFwKCk7XG4gIGNvbnN0IGdvdGU6IHNnLkhhbmQgPSBuZXcgTWFwKCk7XG5cbiAgbGV0IHRtcE51bSA9IDA7XG4gIGxldCBudW0gPSAxO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IHNmZW4ubGVuZ3RoOyBpKyspIHtcbiAgICBjb25zdCBuYiA9IHNmZW5baV0uY2hhckNvZGVBdCgwKTtcbiAgICBpZiAobmIgPCA1OCAmJiBuYiA+IDQ3KSB7XG4gICAgICB0bXBOdW0gPSB0bXBOdW0gKiAxMCArIG5iIC0gNDg7XG4gICAgICBudW0gPSB0bXBOdW07XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHJvbGVTdHIgPSBzZmVuW2ldID09PSAnKycgJiYgc2Zlbi5sZW5ndGggPiBpICsgMSA/IGArJHtzZmVuWysraV19YCA6IHNmZW5baV07XG4gICAgICBjb25zdCByb2xlID0gc2ZlblBhcnNlcihyb2xlU3RyKTtcbiAgICAgIGlmIChyb2xlKSB7XG4gICAgICAgIGNvbnN0IGNvbG9yID0gcm9sZVN0ciA9PT0gcm9sZVN0ci50b0xvd2VyQ2FzZSgpID8gJ2dvdGUnIDogJ3NlbnRlJztcbiAgICAgICAgaWYgKGNvbG9yID09PSAnc2VudGUnKSBzZW50ZS5zZXQocm9sZSwgKHNlbnRlLmdldChyb2xlKSB8fCAwKSArIG51bSk7XG4gICAgICAgIGVsc2UgZ290ZS5zZXQocm9sZSwgKGdvdGUuZ2V0KHJvbGUpIHx8IDApICsgbnVtKTtcbiAgICAgIH1cbiAgICAgIHRtcE51bSA9IDA7XG4gICAgICBudW0gPSAxO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBuZXcgTWFwKFtcbiAgICBbJ3NlbnRlJywgc2VudGVdLFxuICAgIFsnZ290ZScsIGdvdGVdLFxuICBdKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGhhbmRzVG9TZmVuKFxuICBoYW5kczogc2cuSGFuZHMsXG4gIHJvbGVzOiBzZy5Sb2xlU3RyaW5nW10sXG4gIHRvRm9yc3l0aD86IChyb2xlOiBzZy5Sb2xlU3RyaW5nKSA9PiBzdHJpbmcgfCB1bmRlZmluZWQsXG4pOiBzZy5IYW5kc1NmZW4ge1xuICBjb25zdCBzZmVuUmVuZGVyZXIgPSB0b0ZvcnN5dGggfHwgc3RhbmRhcmRUb0ZvcnN5dGg7XG5cbiAgbGV0IHNlbnRlSGFuZFN0ciA9ICcnO1xuICBsZXQgZ290ZUhhbmRTdHIgPSAnJztcbiAgLy8gRGlzcGxheSBvcmRlciBjb21lcyBmaXJzdCwgYnV0IGhpZGluZyBhIHJvbGUgbXVzdCBub3QgZGlzY2FyZCBpdCBvbiBleHBvcnQuXG4gIGNvbnN0IG9yZGVyZWRSb2xlcyA9IG5ldyBTZXQocm9sZXMpO1xuICBmb3IgKGNvbnN0IGhhbmQgb2YgaGFuZHMudmFsdWVzKCkpIHtcbiAgICBmb3IgKGNvbnN0IFtyb2xlLCBjb3VudF0gb2YgaGFuZCkgaWYgKGNvdW50ID4gMCkgb3JkZXJlZFJvbGVzLmFkZChyb2xlKTtcbiAgfVxuICBmb3IgKGNvbnN0IHJvbGUgb2Ygb3JkZXJlZFJvbGVzKSB7XG4gICAgY29uc3QgZm9yc3l0aCA9IHNmZW5SZW5kZXJlcihyb2xlKTtcbiAgICBpZiAoZm9yc3l0aCkge1xuICAgICAgY29uc3Qgc2VudGVDbnQgPSBoYW5kcy5nZXQoJ3NlbnRlJyk/LmdldChyb2xlKTtcbiAgICAgIGNvbnN0IGdvdGVDbnQgPSBoYW5kcy5nZXQoJ2dvdGUnKT8uZ2V0KHJvbGUpO1xuICAgICAgaWYgKHNlbnRlQ250KSBzZW50ZUhhbmRTdHIgKz0gc2VudGVDbnQgPiAxID8gc2VudGVDbnQudG9TdHJpbmcoKSArIGZvcnN5dGggOiBmb3JzeXRoO1xuICAgICAgaWYgKGdvdGVDbnQpIGdvdGVIYW5kU3RyICs9IGdvdGVDbnQgPiAxID8gZ290ZUNudC50b1N0cmluZygpICsgZm9yc3l0aCA6IGZvcnN5dGg7XG4gICAgfVxuICB9XG4gIGlmIChzZW50ZUhhbmRTdHIgfHwgZ290ZUhhbmRTdHIpIHJldHVybiBzZW50ZUhhbmRTdHIudG9VcHBlckNhc2UoKSArIGdvdGVIYW5kU3RyLnRvTG93ZXJDYXNlKCk7XG4gIGVsc2UgcmV0dXJuICctJztcbn1cblxuZnVuY3Rpb24gc3RhbmRhcmRGcm9tRm9yc3l0aChmb3JzeXRoOiBzdHJpbmcpOiBzZy5Sb2xlU3RyaW5nIHwgdW5kZWZpbmVkIHtcbiAgc3dpdGNoIChmb3JzeXRoLnRvTG93ZXJDYXNlKCkpIHtcbiAgICBjYXNlICdwJzpcbiAgICAgIHJldHVybiAncGF3bic7XG4gICAgY2FzZSAnbCc6XG4gICAgICByZXR1cm4gJ2xhbmNlJztcbiAgICBjYXNlICduJzpcbiAgICAgIHJldHVybiAna25pZ2h0JztcbiAgICBjYXNlICdzJzpcbiAgICAgIHJldHVybiAnc2lsdmVyJztcbiAgICBjYXNlICdnJzpcbiAgICAgIHJldHVybiAnZ29sZCc7XG4gICAgY2FzZSAnYic6XG4gICAgICByZXR1cm4gJ2Jpc2hvcCc7XG4gICAgY2FzZSAncic6XG4gICAgICByZXR1cm4gJ3Jvb2snO1xuICAgIGNhc2UgJytwJzpcbiAgICAgIHJldHVybiAndG9raW4nO1xuICAgIGNhc2UgJytsJzpcbiAgICAgIHJldHVybiAncHJvbW90ZWRsYW5jZSc7XG4gICAgY2FzZSAnK24nOlxuICAgICAgcmV0dXJuICdwcm9tb3RlZGtuaWdodCc7XG4gICAgY2FzZSAnK3MnOlxuICAgICAgcmV0dXJuICdwcm9tb3RlZHNpbHZlcic7XG4gICAgY2FzZSAnK2InOlxuICAgICAgcmV0dXJuICdob3JzZSc7XG4gICAgY2FzZSAnK3InOlxuICAgICAgcmV0dXJuICdkcmFnb24nO1xuICAgIGNhc2UgJ2snOlxuICAgICAgcmV0dXJuICdraW5nJztcbiAgICBkZWZhdWx0OlxuICAgICAgcmV0dXJuO1xuICB9XG59XG5leHBvcnQgZnVuY3Rpb24gc3RhbmRhcmRUb0ZvcnN5dGgocm9sZTogc3RyaW5nKTogc3RyaW5nIHwgdW5kZWZpbmVkIHtcbiAgc3dpdGNoIChyb2xlKSB7XG4gICAgY2FzZSAncGF3bic6XG4gICAgICByZXR1cm4gJ3AnO1xuICAgIGNhc2UgJ2xhbmNlJzpcbiAgICAgIHJldHVybiAnbCc7XG4gICAgY2FzZSAna25pZ2h0JzpcbiAgICAgIHJldHVybiAnbic7XG4gICAgY2FzZSAnc2lsdmVyJzpcbiAgICAgIHJldHVybiAncyc7XG4gICAgY2FzZSAnZ29sZCc6XG4gICAgICByZXR1cm4gJ2cnO1xuICAgIGNhc2UgJ2Jpc2hvcCc6XG4gICAgICByZXR1cm4gJ2InO1xuICAgIGNhc2UgJ3Jvb2snOlxuICAgICAgcmV0dXJuICdyJztcbiAgICBjYXNlICd0b2tpbic6XG4gICAgICByZXR1cm4gJytwJztcbiAgICBjYXNlICdwcm9tb3RlZGxhbmNlJzpcbiAgICAgIHJldHVybiAnK2wnO1xuICAgIGNhc2UgJ3Byb21vdGVka25pZ2h0JzpcbiAgICAgIHJldHVybiAnK24nO1xuICAgIGNhc2UgJ3Byb21vdGVkc2lsdmVyJzpcbiAgICAgIHJldHVybiAnK3MnO1xuICAgIGNhc2UgJ2hvcnNlJzpcbiAgICAgIHJldHVybiAnK2InO1xuICAgIGNhc2UgJ2RyYWdvbic6XG4gICAgICByZXR1cm4gJytyJztcbiAgICBjYXNlICdraW5nJzpcbiAgICAgIHJldHVybiAnayc7XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybjtcbiAgfVxufVxuIiwgImltcG9ydCB7IHNob3VsZEFuaW1hdGUgfSBmcm9tICcuL2FuaW0uanMnO1xuaW1wb3J0IHsgY2xlYXJQcmVEZXN0cywgc2V0Q2hlY2tzLCB1bnNlbGVjdE1pc3NpbmdQaWVjZSB9IGZyb20gJy4vYm9hcmQuanMnO1xuaW1wb3J0IHsgaW5mZXJEaW1lbnNpb25zLCBzZmVuVG9Cb2FyZCwgc2ZlblRvSGFuZHMgfSBmcm9tICcuL3NmZW4uanMnO1xuaW1wb3J0IHR5cGUgeyBIZWFkbGVzc1N0YXRlIH0gZnJvbSAnLi9zdGF0ZS5qcyc7XG5pbXBvcnQgdHlwZSAqIGFzIHNnIGZyb20gJy4vdHlwZXMuanMnO1xuXG50eXBlIERlZXBQYXJ0aWFsPFQsIEF0b21pYyA9IG5ldmVyPiA9IFQgZXh0ZW5kc1xuICB8IEF0b21pY1xuICB8ICgoLi4uYXJnczogbmV2ZXJbXSkgPT4gdW5rbm93bilcbiAgfCByZWFkb25seSB1bmtub3duW11cbiAgfCBSZWFkb25seU1hcDx1bmtub3duLCB1bmtub3duPlxuICB8IFJlYWRvbmx5U2V0PHVua25vd24+XG4gID8gVFxuICA6IFQgZXh0ZW5kcyBvYmplY3RcbiAgICA/IHsgW0sgaW4ga2V5b2YgVF0/OiBEZWVwUGFydGlhbDxUW0tdLCBBdG9taWM+IH1cbiAgICA6IFQ7XG5cbi8vIEtlZXAgaW50ZXJuYWwgZmllbGRzIG91dCBvZiBjb25maWcsIGluY2x1ZGluZyB0aG9zZSBuZXN0ZWQgYWxvbmdzaWRlIG9wdGlvbnMuXG50eXBlIENvbmZpZ3VyYWJsZVN0YXRlID0gT21pdDxcbiAgSGVhZGxlc3NTdGF0ZSxcbiAgfCAncGllY2VzJ1xuICB8ICdkaW1lbnNpb25zJ1xuICB8ICdjaGVja3MnXG4gIHwgJ2hvdmVyZWQnXG4gIHwgJ2FuaW1hdGlvbidcbiAgfCAnaGFuZHMnXG4gIHwgJ3ByZW1vdmFibGUnXG4gIHwgJ3ByZWRyb3BwYWJsZSdcbiAgfCAnZHJhZ2dhYmxlJ1xuICB8ICdrZXlib2FyZCdcbiAgfCAncHJvbW90aW9uJ1xuICB8ICdkcmF3YWJsZSdcbj4gJiB7XG4gIGFuaW1hdGlvbjogT21pdDxIZWFkbGVzc1N0YXRlWydhbmltYXRpb24nXSwgJ2N1cnJlbnQnPjtcbiAgaGFuZHM6IE9taXQ8SGVhZGxlc3NTdGF0ZVsnaGFuZHMnXSwgJ2hhbmRNYXAnPjtcbiAgcHJlbW92YWJsZTogT21pdDxIZWFkbGVzc1N0YXRlWydwcmVtb3ZhYmxlJ10sICdjdXJyZW50JyB8ICdkZXN0cyc+O1xuICBwcmVkcm9wcGFibGU6IE9taXQ8SGVhZGxlc3NTdGF0ZVsncHJlZHJvcHBhYmxlJ10sICdjdXJyZW50JyB8ICdkZXN0cyc+O1xuICBkcmFnZ2FibGU6IE9taXQ8SGVhZGxlc3NTdGF0ZVsnZHJhZ2dhYmxlJ10sICdjdXJyZW50Jz47XG4gIGtleWJvYXJkOiBQaWNrPEhlYWRsZXNzU3RhdGVbJ2tleWJvYXJkJ10sICdlbmFibGVkJyB8ICdhcmlhTGFiZWwnPjtcbiAgcHJvbW90aW9uOiBPbWl0PEhlYWRsZXNzU3RhdGVbJ3Byb21vdGlvbiddLCAnY3VycmVudCcgfCAncHJldlByb21vdGlvbkhhc2gnPjtcbiAgZHJhd2FibGU6IE9taXQ8SGVhZGxlc3NTdGF0ZVsnZHJhd2FibGUnXSwgJ2N1cnJlbnQnIHwgJ3ByZXZTdmdIYXNoJyB8ICdwaWVjZSc+O1xufTtcblxuZXhwb3J0IGludGVyZmFjZSBDb25maWcgZXh0ZW5kcyBEZWVwUGFydGlhbDxDb25maWd1cmFibGVTdGF0ZSwgc2cuUGllY2U+IHtcbiAgc2Zlbj86IHtcbiAgICBib2FyZD86IHNnLkJvYXJkU2ZlbjsgLy8gcGllY2VzIG9uIHRoZSBib2FyZCBpbiBGb3JzeXRoIG5vdGF0aW9uXG4gICAgaGFuZHM/OiBzZy5IYW5kc1NmZW47IC8vIHBpZWNlcyBpbiBoYW5kIGluIEZvcnN5dGggbm90YXRpb25cbiAgfTtcbiAgY2hlY2tzPzogc2cuS2V5W10gfCBzZy5Db2xvciB8IGJvb2xlYW47IC8vIHNxdWFyZXMgY3VycmVudGx5IGluIGNoZWNrIFtcIjVhXCJdLCBjb2xvciBpbiBjaGVjayAoc2VlIGhpZ2hsaWdodC5jaGVja1JvbGVzKSBvciBib29sZWFuIGZvciBjdXJyZW50IHR1cm4gY29sb3Jcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGFwcGx5QW5pbWF0aW9uKHN0YXRlOiBIZWFkbGVzc1N0YXRlLCBjb25maWc6IENvbmZpZyk6IHZvaWQge1xuICBpZiAoY29uZmlnLmFuaW1hdGlvbikge1xuICAgIGRlZXBNZXJnZShzdGF0ZS5hbmltYXRpb24sIGNvbmZpZy5hbmltYXRpb24pO1xuICAgIGlmICghc2hvdWxkQW5pbWF0ZShzdGF0ZS5hbmltYXRpb24pKSBzdGF0ZS5hbmltYXRpb24uY3VycmVudCA9IHVuZGVmaW5lZDtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY29uZmlndXJlKHN0YXRlOiBIZWFkbGVzc1N0YXRlLCBjb25maWc6IENvbmZpZyk6IHZvaWQge1xuICAvLyBTRkVOIGlzIGlucHV0IG9ubHkuIFBpZWNlIHJlZmVyZW5jZXMgY2FuIGFsc28gYmUgaGVsZCBieSB0aGUgYm9hcmQgb3IgdGhlIGNhbGxlci5cbiAgY29uc3QgeyBzZmVuLCBsYXN0UGllY2UsIHNlbGVjdGVkUGllY2UsIGNoZWNrcywgLi4ub3B0aW9ucyB9ID0gY29uZmlnO1xuICBkZWVwTWVyZ2Uoc3RhdGUsIG9wdGlvbnMpO1xuICBpZiAoJ2xhc3RQaWVjZScgaW4gY29uZmlnKSBzdGF0ZS5sYXN0UGllY2UgPSBsYXN0UGllY2U7XG4gIGlmICgnc2VsZWN0ZWRQaWVjZScgaW4gY29uZmlnKSBzdGF0ZS5zZWxlY3RlZFBpZWNlID0gc2VsZWN0ZWRQaWVjZTtcblxuICBjb25zdCB7IHNoYXBlcywgYXV0b1NoYXBlcyB9ID0gY29uZmlnLmRyYXdhYmxlID8/IHt9O1xuICBpZiAoc2hhcGVzKSBzdGF0ZS5kcmF3YWJsZS5zaGFwZXMgPSBzaGFwZXMuc2xpY2UoKTtcbiAgaWYgKGF1dG9TaGFwZXMpIHN0YXRlLmRyYXdhYmxlLmF1dG9TaGFwZXMgPSBhdXRvU2hhcGVzLnNsaWNlKCk7XG5cbiAgaWYgKHNmZW4/LmJvYXJkKSB7XG4gICAgc3RhdGUuZGltZW5zaW9ucyA9IGluZmVyRGltZW5zaW9ucyhzZmVuLmJvYXJkKTtcbiAgICBzdGF0ZS5waWVjZXMgPSBzZmVuVG9Cb2FyZChzZmVuLmJvYXJkLCBzdGF0ZS5kaW1lbnNpb25zLCBzdGF0ZS5mb3JzeXRoLmZyb21Gb3JzeXRoKTtcbiAgICBpZiAoIXNoYXBlcykgc3RhdGUuZHJhd2FibGUuc2hhcGVzID0gW107XG4gIH1cblxuICBpZiAoc2Zlbj8uaGFuZHMpIHtcbiAgICBzdGF0ZS5oYW5kcy5oYW5kTWFwID0gc2ZlblRvSGFuZHMoc2Zlbi5oYW5kcywgc3RhdGUuZm9yc3l0aC5mcm9tRm9yc3l0aCk7XG4gIH1cbiAgaWYgKHNmZW4/LmJvYXJkIHx8IHNmZW4/LmhhbmRzIHx8IHN0YXRlLnByb21vdGlvbi5jdXJyZW50KSB1bnNlbGVjdE1pc3NpbmdQaWVjZShzdGF0ZSk7XG4gIGlmICgnY2hlY2tzJyBpbiBjb25maWcpIHNldENoZWNrcyhzdGF0ZSwgY2hlY2tzIHx8IGZhbHNlKTtcblxuICAvLyB0aGUgYm9hcmQgb3IgZ2VuZXJhdG9ycyBtYXkgaGF2ZSBjaGFuZ2VkXG4gIGNsZWFyUHJlRGVzdHMoc3RhdGUpO1xuXG4gIGFwcGx5QW5pbWF0aW9uKHN0YXRlLCBjb25maWcpO1xufVxuXG5mdW5jdGlvbiBkZWVwTWVyZ2UoYmFzZTogYW55LCBleHRlbmQ6IGFueSk6IHZvaWQge1xuICBmb3IgKGNvbnN0IGtleSBpbiBleHRlbmQpIHtcbiAgICBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGV4dGVuZCwga2V5KSkge1xuICAgICAgaWYgKFxuICAgICAgICBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwoYmFzZSwga2V5KSAmJlxuICAgICAgICBpc1BsYWluT2JqZWN0KGJhc2Vba2V5XSkgJiZcbiAgICAgICAgaXNQbGFpbk9iamVjdChleHRlbmRba2V5XSlcbiAgICAgIClcbiAgICAgICAgZGVlcE1lcmdlKGJhc2Vba2V5XSwgZXh0ZW5kW2tleV0pO1xuICAgICAgZWxzZSBiYXNlW2tleV0gPSBleHRlbmRba2V5XTtcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gaXNQbGFpbk9iamVjdChvOiB1bmtub3duKTogYm9vbGVhbiB7XG4gIGlmICh0eXBlb2YgbyAhPT0gJ29iamVjdCcgfHwgbyA9PT0gbnVsbCkgcmV0dXJuIGZhbHNlO1xuICBjb25zdCBwcm90byA9IE9iamVjdC5nZXRQcm90b3R5cGVPZihvKTtcbiAgcmV0dXJuIHByb3RvID09PSBPYmplY3QucHJvdG90eXBlIHx8IHByb3RvID09PSBudWxsO1xufVxuIiwgImltcG9ydCB0eXBlIHsgRHJhd0N1cnJlbnQsIERyYXdTaGFwZSwgRHJhd1NoYXBlUGllY2UgfSBmcm9tICcuL2RyYXcuanMnO1xuaW1wb3J0IHR5cGUgeyBTdGF0ZSB9IGZyb20gJy4vc3RhdGUuanMnO1xuaW1wb3J0IHR5cGUgKiBhcyBzZyBmcm9tICcuL3R5cGVzLmpzJztcbmltcG9ydCB7XG4gIGNyZWF0ZUVsLFxuICBrZXkycG9zLFxuICBwaWVjZU5hbWVPZixcbiAgcG9zT2ZPdXRzaWRlRWwsXG4gIHBvc1RvVHJhbnNsYXRlUmVsLFxuICBzYW1lUGllY2UsXG4gIHNlbnRlUG92LFxuICB0cmFuc2xhdGVSZWwsXG59IGZyb20gJy4vdXRpbC5qcyc7XG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVTVkdFbGVtZW50KHRhZ05hbWU6IHN0cmluZyk6IFNWR0VsZW1lbnQge1xuICByZXR1cm4gZG9jdW1lbnQuY3JlYXRlRWxlbWVudE5TKCdodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZycsIHRhZ05hbWUpO1xufVxuXG5pbnRlcmZhY2UgU2hhcGUge1xuICBzaGFwZTogRHJhd1NoYXBlO1xuICBoYXNoOiBIYXNoO1xuICBjdXJyZW50PzogYm9vbGVhbjtcbn1cblxudHlwZSBBcnJvd0Rlc3RzID0gTWFwPHNnLktleSB8IHNnLlBpZWNlTmFtZSwgbnVtYmVyPjsgLy8gaG93IG1hbnkgYXJyb3dzIGxhbmQgb24gYSBzcXVhcmVcblxudHlwZSBIYXNoID0gc3RyaW5nO1xuXG5jb25zdCBvdXRzaWRlQXJyb3dIYXNoID0gJ291dHNpZGVBcnJvdyc7XG5jb25zdCBkZWZhdWx0QnJ1c2ggPSAncHJpbWFyeSc7XG5jb25zdCBtYXJrZXJQcmVmaXhlcyA9IG5ldyBXZWFrTWFwPFNWR0VsZW1lbnQsIHN0cmluZz4oKTtcbmxldCBuZXh0TWFya2VyU2NvcGUgPSAwO1xuXG5mdW5jdGlvbiBnZXRNYXJrZXJQcmVmaXgoc3ZnOiBTVkdFbGVtZW50KTogc3RyaW5nIHtcbiAgbGV0IHByZWZpeCA9IG1hcmtlclByZWZpeGVzLmdldChzdmcpO1xuICBpZiAoIXByZWZpeCkge1xuICAgIHByZWZpeCA9IGBzZy1hcnJvd2hlYWQtJHsrK25leHRNYXJrZXJTY29wZX1gO1xuICAgIG1hcmtlclByZWZpeGVzLnNldChzdmcsIHByZWZpeCk7XG4gIH1cbiAgcmV0dXJuIHByZWZpeDtcbn1cblxuZnVuY3Rpb24gbWFya2VySWQocHJlZml4OiBzdHJpbmcsIGJydXNoOiBzdHJpbmcpOiBzdHJpbmcge1xuICByZXR1cm4gYCR7cHJlZml4fS0ke2JydXNoIHx8IGRlZmF1bHRCcnVzaH1gO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gcmVuZGVyU2hhcGVzKFxuICBzdGF0ZTogU3RhdGUsXG4gIHN2ZzogU1ZHRWxlbWVudCxcbiAgY3VzdG9tU3ZnOiBTVkdFbGVtZW50LFxuICBmcmVlUGllY2VzOiBIVE1MRWxlbWVudCxcbik6IHZvaWQge1xuICBjb25zdCBkID0gc3RhdGUuZHJhd2FibGU7XG4gIGNvbnN0IGN1ckQgPSBkLmN1cnJlbnQ7XG4gIGNvbnN0IGN1ciA9IGN1ckQ/LmRlc3QgPyAoY3VyRCBhcyBEcmF3U2hhcGUpIDogdW5kZWZpbmVkO1xuICBjb25zdCBvdXRzaWRlQXJyb3cgPSAhIWN1ckQgJiYgIWN1cjtcbiAgY29uc3QgYXJyb3dEZXN0czogQXJyb3dEZXN0cyA9IG5ldyBNYXAoKTtcbiAgY29uc3QgcGllY2VNYXAgPSBuZXcgTWFwPHNnLktleSwgRHJhd1NoYXBlPigpO1xuXG4gIGNvbnN0IGhhc2hCb3VuZHMgPSAocGllY2U6IHNnLlBpZWNlKSA9PiB7XG4gICAgY29uc3QgYm91bmRzID0gc3RhdGUuZG9tLmJvdW5kcy5ib2FyZC5ib3VuZHMoKTtcbiAgICBjb25zdCBwaWVjZUJvdW5kcyA9IHN0YXRlLmRvbS5ib3VuZHMuaGFuZHMucGllY2VCb3VuZHMoKS5nZXQocGllY2VOYW1lT2YocGllY2UpKTtcbiAgICByZXR1cm4gYm91bmRzICYmIHBpZWNlQm91bmRzXG4gICAgICA/IFtcbiAgICAgICAgICBib3VuZHMud2lkdGgsXG4gICAgICAgICAgYm91bmRzLmhlaWdodCxcbiAgICAgICAgICBwaWVjZUJvdW5kcy5sZWZ0IC0gYm91bmRzLmxlZnQsXG4gICAgICAgICAgcGllY2VCb3VuZHMudG9wIC0gYm91bmRzLnRvcCxcbiAgICAgICAgICBwaWVjZUJvdW5kcy53aWR0aCxcbiAgICAgICAgICBwaWVjZUJvdW5kcy5oZWlnaHQsXG4gICAgICAgIF0uam9pbignOicpXG4gICAgICA6ICcnO1xuICB9O1xuXG4gIGZvciAoY29uc3QgcyBvZiBkLnNoYXBlcy5jb25jYXQoZC5hdXRvU2hhcGVzKS5jb25jYXQoY3VyID8gW2N1cl0gOiBbXSkpIHtcbiAgICBjb25zdCBkZXN0TmFtZSA9IGlzUGllY2Uocy5kZXN0KSA/IHBpZWNlTmFtZU9mKHMuZGVzdCkgOiBzLmRlc3Q7XG4gICAgaWYgKCFzYW1lUGllY2VPcktleShzLmRlc3QsIHMub3JpZykpXG4gICAgICBhcnJvd0Rlc3RzLnNldChkZXN0TmFtZSwgKGFycm93RGVzdHMuZ2V0KGRlc3ROYW1lKSB8fCAwKSArIDEpO1xuICB9XG5cbiAgZm9yIChjb25zdCBzIG9mIGQuc2hhcGVzLmNvbmNhdChjdXIgPyBbY3VyXSA6IFtdKS5jb25jYXQoZC5hdXRvU2hhcGVzKSkge1xuICAgIGlmIChzLnBpZWNlICYmICFpc1BpZWNlKHMub3JpZykpIHBpZWNlTWFwLnNldChzLm9yaWcsIHMpO1xuICB9XG4gIGNvbnN0IHBpZWNlU2hhcGVzID0gWy4uLnBpZWNlTWFwLnZhbHVlcygpXS5tYXAoKHMpID0+IHtcbiAgICByZXR1cm4ge1xuICAgICAgc2hhcGU6IHMsXG4gICAgICBoYXNoOiBwaWVjZVNoYXBlSGFzaChzLCBzdGF0ZS5zY2FsZURvd25QaWVjZXMpLFxuICAgIH07XG4gIH0pO1xuXG4gIGNvbnN0IHNoYXBlczogU2hhcGVbXSA9IGQuYXV0b1NoYXBlcy5jb25jYXQoZC5zaGFwZXMpLm1hcCgoczogRHJhd1NoYXBlKSA9PiB7XG4gICAgcmV0dXJuIHtcbiAgICAgIHNoYXBlOiBzLFxuICAgICAgaGFzaDogcy5jdXN0b21TdmdcbiAgICAgICAgPyBjdXN0b21TaGFwZUhhc2gocywgaGFzaEJvdW5kcylcbiAgICAgICAgOiBzaGFwZUhhc2gocywgYXJyb3dEZXN0cywgZmFsc2UsIGhhc2hCb3VuZHMpLFxuICAgIH07XG4gIH0pO1xuICBpZiAoY3VyKVxuICAgIHNoYXBlcy5wdXNoKHtcbiAgICAgIHNoYXBlOiBjdXIsXG4gICAgICBoYXNoOiBzaGFwZUhhc2goY3VyLCBhcnJvd0Rlc3RzLCB0cnVlLCBoYXNoQm91bmRzKSxcbiAgICAgIGN1cnJlbnQ6IHRydWUsXG4gICAgfSk7XG5cbiAgY29uc3QgZnVsbEhhc2ggPVxuICAgIHNoYXBlcy5tYXAoKHNjKSA9PiBzYy5oYXNoKS5qb2luKCc7JykgK1xuICAgIChvdXRzaWRlQXJyb3cgPyBvdXRzaWRlQXJyb3dIYXNoIDogJycpICtcbiAgICBzdGF0ZS5zY2FsZURvd25QaWVjZXM7XG4gIGlmIChmdWxsSGFzaCA9PT0gc3RhdGUuZHJhd2FibGUucHJldlN2Z0hhc2gpIHJldHVybjtcbiAgc3RhdGUuZHJhd2FibGUucHJldlN2Z0hhc2ggPSBmdWxsSGFzaDtcblxuICBjb25zdCBtYXJrZXJQcmVmaXggPSBnZXRNYXJrZXJQcmVmaXgoc3ZnKTtcblxuICAvKlxuICAgIC0tIERPTSBoaWVyYXJjaHkgLS1cbiAgICA8c3ZnIGNsYXNzPVwic2ctc2hhcGVzXCI+ICg8PSBzdmcpXG4gICAgICA8ZGVmcz5cbiAgICAgICAgLi4uKGZvciBicnVzaGVzKS4uLlxuICAgICAgPC9kZWZzPlxuICAgICAgPGc+XG4gICAgICAgIC4uLihmb3IgYXJyb3dzIGFuZCBjaXJjbGVzKS4uLlxuICAgICAgPC9nPlxuICAgIDwvc3ZnPlxuICAgIDxzdmcgY2xhc3M9XCJzZy1jdXN0b20tc3Znc1wiPiAoPD0gY3VzdG9tU3ZnKVxuICAgICAgPGc+XG4gICAgICAgIC4uLihmb3IgY3VzdG9tIHN2Z3MpLi4uXG4gICAgICA8L2c+XG4gICAgPHNnLWZyZWUtcGllY2VzPiAoPD0gZnJlZVBpZWNlcylcbiAgICAgIC4uLihmb3IgcGllY2VzKS4uLlxuICAgIDwvc2ctZnJlZS1waWVjZXM+XG4gICAgPC9zdmc+XG4gICovXG4gIGNvbnN0IGRlZnNFbCA9IHN2Zy5xdWVyeVNlbGVjdG9yKCdkZWZzJykgYXMgU1ZHRWxlbWVudDtcbiAgY29uc3Qgc2hhcGVzRWwgPSBzdmcucXVlcnlTZWxlY3RvcignZycpIGFzIFNWR0VsZW1lbnQ7XG4gIGNvbnN0IGN1c3RvbVN2Z3NFbCA9IGN1c3RvbVN2Zy5xdWVyeVNlbGVjdG9yKCdnJykgYXMgU1ZHRWxlbWVudDtcblxuICBzeW5jRGVmcyhzaGFwZXMsIG91dHNpZGVBcnJvdyA/IGN1ckQgOiB1bmRlZmluZWQsIGRlZnNFbCwgbWFya2VyUHJlZml4KTtcbiAgc3luY1NoYXBlcyhcbiAgICBzaGFwZXMuZmlsdGVyKChzKSA9PiAhcy5zaGFwZS5jdXN0b21TdmcgJiYgKCFzLnNoYXBlLnBpZWNlIHx8IHMuY3VycmVudCkpLFxuICAgIHNoYXBlc0VsLFxuICAgIChzaGFwZSkgPT4gcmVuZGVyU1ZHU2hhcGUoc3RhdGUsIHNoYXBlLCBhcnJvd0Rlc3RzLCBtYXJrZXJQcmVmaXgpLFxuICAgIG91dHNpZGVBcnJvdyxcbiAgKTtcbiAgc3luY1NoYXBlcyhcbiAgICBzaGFwZXMuZmlsdGVyKChzKSA9PiBzLnNoYXBlLmN1c3RvbVN2ZyksXG4gICAgY3VzdG9tU3Znc0VsLFxuICAgIChzaGFwZSkgPT4gcmVuZGVyU1ZHU2hhcGUoc3RhdGUsIHNoYXBlLCBhcnJvd0Rlc3RzLCBtYXJrZXJQcmVmaXgpLFxuICApO1xuICBzeW5jU2hhcGVzKHBpZWNlU2hhcGVzLCBmcmVlUGllY2VzLCAoc2hhcGUpID0+IHJlbmRlclBpZWNlKHN0YXRlLCBzaGFwZSkpO1xuXG4gIGlmICghb3V0c2lkZUFycm93ICYmIGN1ckQpIGN1ckQuYXJyb3cgPSB1bmRlZmluZWQ7XG5cbiAgaWYgKG91dHNpZGVBcnJvdyAmJiAhY3VyRC5hcnJvdykge1xuICAgIGNvbnN0IG9yaWcgPSBwaWVjZU9yS2V5VG9Qb3MoY3VyRC5vcmlnLCBzdGF0ZSk7XG4gICAgaWYgKG9yaWcpIHtcbiAgICAgIGNvbnN0IGcgPSBzZXRBdHRyaWJ1dGVzKGNyZWF0ZVNWR0VsZW1lbnQoJ2cnKSwge1xuICAgICAgICBjbGFzczogc2hhcGVDbGFzcyhjdXJELmJydXNoLCB0cnVlLCB0cnVlKSxcbiAgICAgICAgc2dIYXNoOiBvdXRzaWRlQXJyb3dIYXNoLFxuICAgICAgfSk7XG4gICAgICBjb25zdCBlbCA9IHJlbmRlckFycm93KFxuICAgICAgICBtYXJrZXJJZChtYXJrZXJQcmVmaXgsIGN1ckQuYnJ1c2gpLFxuICAgICAgICBvcmlnLFxuICAgICAgICBvcmlnLFxuICAgICAgICBzdGF0ZS5zcXVhcmVSYXRpbyxcbiAgICAgICAgdHJ1ZSxcbiAgICAgICAgZmFsc2UsXG4gICAgICApO1xuICAgICAgZy5hcHBlbmRDaGlsZChlbCk7XG4gICAgICBjdXJELmFycm93ID0gZWw7XG4gICAgICBzaGFwZXNFbC5hcHBlbmRDaGlsZChnKTtcbiAgICB9XG4gIH1cbn1cblxuLy8gYXBwZW5kIG9ubHkuIERvbid0IHRyeSB0byB1cGRhdGUvcmVtb3ZlLlxuZnVuY3Rpb24gc3luY0RlZnMoXG4gIHNoYXBlczogU2hhcGVbXSxcbiAgb3V0c2lkZVNoYXBlOiBEcmF3Q3VycmVudCB8IHVuZGVmaW5lZCxcbiAgZGVmc0VsOiBTVkdFbGVtZW50LFxuICBtYXJrZXJQcmVmaXg6IHN0cmluZyxcbik6IHZvaWQge1xuICBjb25zdCBicnVzaGVzID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gIGZvciAoY29uc3QgcyBvZiBzaGFwZXMpIHtcbiAgICBpZiAoIXNhbWVQaWVjZU9yS2V5KHMuc2hhcGUuZGVzdCwgcy5zaGFwZS5vcmlnKSkgYnJ1c2hlcy5hZGQocy5zaGFwZS5icnVzaCB8fCBkZWZhdWx0QnJ1c2gpO1xuICB9XG4gIGlmIChvdXRzaWRlU2hhcGUpIGJydXNoZXMuYWRkKG91dHNpZGVTaGFwZS5icnVzaCB8fCBkZWZhdWx0QnJ1c2gpO1xuICBjb25zdCBrZXlzSW5Eb20gPSBuZXcgU2V0KCk7XG4gIGxldCBlbDogU1ZHRWxlbWVudCB8IHVuZGVmaW5lZCA9IGRlZnNFbC5maXJzdEVsZW1lbnRDaGlsZCBhcyBTVkdFbGVtZW50O1xuICB3aGlsZSAoZWwpIHtcbiAgICBrZXlzSW5Eb20uYWRkKGVsLmdldEF0dHJpYnV0ZSgnZGF0YS1icnVzaCcpKTtcbiAgICBlbCA9IGVsLm5leHRFbGVtZW50U2libGluZyBhcyBTVkdFbGVtZW50IHwgdW5kZWZpbmVkO1xuICB9XG4gIGZvciAoY29uc3QgYnJ1c2ggb2YgYnJ1c2hlcykge1xuICAgIGlmICgha2V5c0luRG9tLmhhcyhicnVzaCkpXG4gICAgICBkZWZzRWwuYXBwZW5kQ2hpbGQocmVuZGVyTWFya2VyKG1hcmtlcklkKG1hcmtlclByZWZpeCwgYnJ1c2gpLCBicnVzaCkpO1xuICB9XG59XG5cbi8vIGFwcGVuZCwgcmVtb3ZlIGFuZCByZW9yZGVyIG9ubHkuIE5vIHVwZGF0ZXMuXG5leHBvcnQgZnVuY3Rpb24gc3luY1NoYXBlcyhcbiAgc2hhcGVzOiBTaGFwZVtdLFxuICByb290OiBIVE1MRWxlbWVudCB8IFNWR0VsZW1lbnQsXG4gIHJlbmRlclNoYXBlOiAoc2hhcGU6IFNoYXBlKSA9PiBIVE1MRWxlbWVudCB8IFNWR0VsZW1lbnQgfCB1bmRlZmluZWQsXG4gIG91dHNpZGVBcnJvdz86IGJvb2xlYW4sXG4pOiB2b2lkIHtcbiAgY29uc3QgZWxzSW5Eb20gPSBuZXcgTWFwPEhhc2ggfCBudWxsLCBFbGVtZW50W10+KCk7IC8vIGJ5IGhhc2hcbiAgbGV0IGVsID0gcm9vdC5maXJzdEVsZW1lbnRDaGlsZDtcbiAgd2hpbGUgKGVsKSB7XG4gICAgY29uc3QgZWxIYXNoID0gZWwuZ2V0QXR0cmlidXRlKCdzZ0hhc2gnKTtcbiAgICAvLyB0aGUgb3V0c2lkZSBhcnJvdyBpcyBtYW5hZ2VkIGJ5IHJlbmRlclNoYXBlc1xuICAgIGlmICghb3V0c2lkZUFycm93IHx8IGVsSGFzaCAhPT0gb3V0c2lkZUFycm93SGFzaCkge1xuICAgICAgY29uc3QgZWxzID0gZWxzSW5Eb20uZ2V0KGVsSGFzaCk7XG4gICAgICBpZiAoZWxzKSBlbHMucHVzaChlbCk7XG4gICAgICBlbHNlIGVsc0luRG9tLnNldChlbEhhc2gsIFtlbF0pO1xuICAgIH1cbiAgICBlbCA9IGVsLm5leHRFbGVtZW50U2libGluZztcbiAgfVxuICAvLyBmb3VuZCBzaGFwZSBlbGVtZW50cyB0aGF0IGFyZSBoZXJlIHRvIHN0YXlcbiAgY29uc3Qga2VwdCA9IHNoYXBlcy5tYXAoKHNjKSA9PiBlbHNJbkRvbS5nZXQoc2MuaGFzaCk/LnNoaWZ0KCkpO1xuICAvLyByZW1vdmUgb2xkIHNoYXBlc1xuICBmb3IgKGNvbnN0IGVscyBvZiBlbHNJbkRvbS52YWx1ZXMoKSkge1xuICAgIGZvciAoY29uc3QgZWwgb2YgZWxzKSByb290LnJlbW92ZUNoaWxkKGVsKTtcbiAgfVxuICAvLyB3YWxrIHRoZSBkb20gYWxvbmcgd2l0aCBzaGFwZXMsIGluc2VydGluZyBuZXcgZWxlbWVudHMgYW5kIG1vdmluZyBtaXNwbGFjZWQgb25lc1xuICBlbCA9IHJvb3QuZmlyc3RFbGVtZW50Q2hpbGQ7XG4gIHNoYXBlcy5mb3JFYWNoKChzYywgaSkgPT4ge1xuICAgIGNvbnN0IHNoYXBlRWwgPSBrZXB0W2ldIHx8IHJlbmRlclNoYXBlKHNjKTtcbiAgICBpZiAoc2hhcGVFbCA9PT0gZWwpIGVsID0gZWw/Lm5leHRFbGVtZW50U2libGluZyA/PyBudWxsO1xuICAgIGVsc2UgaWYgKHNoYXBlRWwpIHJvb3QuaW5zZXJ0QmVmb3JlKHNoYXBlRWwsIGVsKTtcbiAgfSk7XG59XG5cbmZ1bmN0aW9uIHNoYXBlSGFzaChcbiAgeyBvcmlnLCBkZXN0LCBicnVzaCwgcGllY2UsIGRlc2NyaXB0aW9uIH06IERyYXdTaGFwZSxcbiAgYXJyb3dEZXN0czogQXJyb3dEZXN0cyxcbiAgY3VycmVudDogYm9vbGVhbixcbiAgYm91bmRIYXNoOiAocGllY2U6IHNnLlBpZWNlKSA9PiBzdHJpbmcsXG4pOiBIYXNoIHtcbiAgcmV0dXJuIFtcbiAgICBjdXJyZW50LFxuICAgIGlzUGllY2Uob3JpZykgJiYgYm91bmRIYXNoKG9yaWcpLFxuICAgIGlzUGllY2UoZGVzdCkgJiYgYm91bmRIYXNoKGRlc3QpLFxuICAgIGlzUGllY2Uob3JpZykgPyBwaWVjZUhhc2gob3JpZykgOiBvcmlnLFxuICAgIGlzUGllY2UoZGVzdCkgPyBwaWVjZUhhc2goZGVzdCkgOiBkZXN0LFxuICAgIGJydXNoLFxuICAgIChhcnJvd0Rlc3RzLmdldChpc1BpZWNlKGRlc3QpID8gcGllY2VOYW1lT2YoZGVzdCkgOiBkZXN0KSB8fCAwKSA+IDEsXG4gICAgcGllY2UgJiYgcGllY2VIYXNoKHBpZWNlKSxcbiAgICBkZXNjcmlwdGlvbixcbiAgXVxuICAgIC5maWx0ZXIoKHgpID0+IHgpXG4gICAgLmpvaW4oJywnKTtcbn1cblxuZnVuY3Rpb24gcGllY2VTaGFwZUhhc2goeyBvcmlnLCBwaWVjZSB9OiBEcmF3U2hhcGUsIHNjYWxlRG93bjogYm9vbGVhbik6IEhhc2gge1xuICByZXR1cm4gW3NjYWxlRG93biwgaXNQaWVjZShvcmlnKSA/IHBpZWNlSGFzaChvcmlnKSA6IG9yaWcsIHBpZWNlICYmIHBpZWNlSGFzaChwaWVjZSldLmpvaW4oJywnKTtcbn1cblxuZnVuY3Rpb24gY3VzdG9tU2hhcGVIYXNoKFxuICB7IG9yaWcsIGJydXNoLCBjdXN0b21TdmcgfTogRHJhd1NoYXBlLFxuICBib3VuZEhhc2g6IChwaWVjZTogc2cuUGllY2UpID0+IHN0cmluZyxcbik6IEhhc2gge1xuICByZXR1cm4gW1xuICAgIGlzUGllY2Uob3JpZykgJiYgYm91bmRIYXNoKG9yaWcpLFxuICAgIGlzUGllY2Uob3JpZykgPyBwaWVjZUhhc2gob3JpZykgOiBvcmlnLFxuICAgIGJydXNoLFxuICAgIGN1c3RvbVN2ZyAmJiBjdXN0b21TdmdIYXNoKGN1c3RvbVN2ZyksXG4gIF1cbiAgICAuZmlsdGVyKCh4KSA9PiB4KVxuICAgIC5qb2luKCcsJyk7XG59XG5cbmZ1bmN0aW9uIHBpZWNlSGFzaChwaWVjZTogRHJhd1NoYXBlUGllY2UpOiBIYXNoIHtcbiAgcmV0dXJuIFtwaWVjZS5jb2xvciwgcGllY2Uucm9sZSwgcGllY2Uuc2NhbGVdLmZpbHRlcigoeCkgPT4geCkuam9pbignLCcpO1xufVxuXG5mdW5jdGlvbiBjdXN0b21TdmdIYXNoKHM6IHN0cmluZyk6IEhhc2gge1xuICAvLyBSb2xsaW5nIGhhc2ggd2l0aCBiYXNlIDMxIChjZi4gaHR0cHM6Ly9zdGFja292ZXJmbG93LmNvbS9xdWVzdGlvbnMvNzYxNjQ2MS9nZW5lcmF0ZS1hLWhhc2gtZnJvbS1zdHJpbmctaW4tamF2YXNjcmlwdClcbiAgbGV0IGggPSAwO1xuICBmb3IgKGxldCBpID0gMDsgaSA8IHMubGVuZ3RoOyBpKyspIHtcbiAgICBoID0gKChoIDw8IDUpIC0gaCArIHMuY2hhckNvZGVBdChpKSkgPj4+IDA7XG4gIH1cbiAgcmV0dXJuIGBjdXN0b20tJHtoLnRvU3RyaW5nKCl9YDtcbn1cblxuZnVuY3Rpb24gcmVuZGVyU1ZHU2hhcGUoXG4gIHN0YXRlOiBTdGF0ZSxcbiAgeyBzaGFwZSwgY3VycmVudCwgaGFzaCB9OiBTaGFwZSxcbiAgYXJyb3dEZXN0czogQXJyb3dEZXN0cyxcbiAgbWFya2VyUHJlZml4OiBzdHJpbmcsXG4pOiBTVkdFbGVtZW50IHwgdW5kZWZpbmVkIHtcbiAgY29uc3Qgb3JpZyA9IHBpZWNlT3JLZXlUb1BvcyhzaGFwZS5vcmlnLCBzdGF0ZSk7XG4gIGlmICghb3JpZykgcmV0dXJuO1xuICBpZiAoc2hhcGUuY3VzdG9tU3ZnKSB7XG4gICAgcmV0dXJuIHJlbmRlckN1c3RvbVN2ZyhzaGFwZS5icnVzaCwgc2hhcGUuY3VzdG9tU3ZnLCBvcmlnLCBzdGF0ZS5zcXVhcmVSYXRpbywgaGFzaCk7XG4gIH0gZWxzZSB7XG4gICAgbGV0IGVsOiBTVkdFbGVtZW50IHwgdW5kZWZpbmVkO1xuICAgIGNvbnN0IGRlc3QgPSAhc2FtZVBpZWNlT3JLZXkoc2hhcGUub3JpZywgc2hhcGUuZGVzdCkgJiYgcGllY2VPcktleVRvUG9zKHNoYXBlLmRlc3QsIHN0YXRlKTtcbiAgICBpZiAoZGVzdCkge1xuICAgICAgZWwgPSByZW5kZXJBcnJvdyhcbiAgICAgICAgbWFya2VySWQobWFya2VyUHJlZml4LCBzaGFwZS5icnVzaCksXG4gICAgICAgIG9yaWcsXG4gICAgICAgIGRlc3QsXG4gICAgICAgIHN0YXRlLnNxdWFyZVJhdGlvLFxuICAgICAgICAhIWN1cnJlbnQsXG4gICAgICAgIChhcnJvd0Rlc3RzLmdldChpc1BpZWNlKHNoYXBlLmRlc3QpID8gcGllY2VOYW1lT2Yoc2hhcGUuZGVzdCkgOiBzaGFwZS5kZXN0KSB8fCAwKSA+IDEsXG4gICAgICApO1xuICAgIH0gZWxzZSBpZiAoc2FtZVBpZWNlT3JLZXkoc2hhcGUuZGVzdCwgc2hhcGUub3JpZykpIHtcbiAgICAgIGxldCByYXRpbzogc2cuTnVtYmVyUGFpciA9IHN0YXRlLnNxdWFyZVJhdGlvO1xuICAgICAgaWYgKGlzUGllY2Uoc2hhcGUub3JpZykpIHtcbiAgICAgICAgY29uc3QgcGllY2VCb3VuZHMgPSBzdGF0ZS5kb20uYm91bmRzLmhhbmRzLnBpZWNlQm91bmRzKCkuZ2V0KHBpZWNlTmFtZU9mKHNoYXBlLm9yaWcpKTtcbiAgICAgICAgY29uc3QgYm91bmRzID0gc3RhdGUuZG9tLmJvdW5kcy5ib2FyZC5ib3VuZHMoKTtcbiAgICAgICAgaWYgKHBpZWNlQm91bmRzICYmIGJvdW5kcykge1xuICAgICAgICAgIGNvbnN0IGhlaWdodEJhc2UgPSBwaWVjZUJvdW5kcy5oZWlnaHQgLyAoYm91bmRzLmhlaWdodCAvIHN0YXRlLmRpbWVuc2lvbnMucmFua3MpO1xuICAgICAgICAgIC8vIHdlIHdhbnQgdG8ga2VlcCB0aGUgcmF0aW8gdGhhdCBpcyBvbiB0aGUgYm9hcmRcbiAgICAgICAgICByYXRpbyA9IFtoZWlnaHRCYXNlICogc3RhdGUuc3F1YXJlUmF0aW9bMF0sIGhlaWdodEJhc2UgKiBzdGF0ZS5zcXVhcmVSYXRpb1sxXV07XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIGVsID0gcmVuZGVyRWxsaXBzZShvcmlnLCByYXRpbywgISFjdXJyZW50KTtcbiAgICB9XG4gICAgaWYgKGVsKSB7XG4gICAgICBjb25zdCBnID0gc2V0QXR0cmlidXRlcyhjcmVhdGVTVkdFbGVtZW50KCdnJyksIHtcbiAgICAgICAgY2xhc3M6IHNoYXBlQ2xhc3Moc2hhcGUuYnJ1c2gsICEhY3VycmVudCwgZmFsc2UpLFxuICAgICAgICBzZ0hhc2g6IGhhc2gsXG4gICAgICB9KTtcbiAgICAgIGcuYXBwZW5kQ2hpbGQoZWwpO1xuICAgICAgY29uc3QgZGVzY0VsID0gc2hhcGUuZGVzY3JpcHRpb24gJiYgcmVuZGVyRGVzY3JpcHRpb24oc3RhdGUsIHNoYXBlLCBhcnJvd0Rlc3RzKTtcbiAgICAgIGlmIChkZXNjRWwpIGcuYXBwZW5kQ2hpbGQoZGVzY0VsKTtcbiAgICAgIHJldHVybiBnO1xuICAgIH0gZWxzZSByZXR1cm47XG4gIH1cbn1cblxuZnVuY3Rpb24gcmVuZGVyQ3VzdG9tU3ZnKFxuICBicnVzaDogc3RyaW5nLFxuICBjdXN0b21Tdmc6IHN0cmluZyxcbiAgcG9zOiBzZy5Qb3MsXG4gIHJhdGlvOiBzZy5OdW1iZXJQYWlyLFxuICBoYXNoOiBIYXNoLFxuKTogU1ZHRWxlbWVudCB7XG4gIGNvbnN0IFt4LCB5XSA9IHBvcztcblxuICAvLyBUcmFuc2xhdGUgdG8gdG9wLWxlZnQgb2YgYG9yaWdgIHNxdWFyZVxuICBjb25zdCBnID0gc2V0QXR0cmlidXRlcyhjcmVhdGVTVkdFbGVtZW50KCdnJyksIHtcbiAgICB0cmFuc2Zvcm06IGB0cmFuc2xhdGUoJHt4fSwke3l9KWAsXG4gICAgc2dIYXNoOiBoYXNoLFxuICB9KTtcblxuICBjb25zdCBzdmcgPSBzZXRBdHRyaWJ1dGVzKGNyZWF0ZVNWR0VsZW1lbnQoJ3N2ZycpLCB7XG4gICAgY2xhc3M6IGJydXNoLFxuICAgIHdpZHRoOiByYXRpb1swXSxcbiAgICBoZWlnaHQ6IHJhdGlvWzFdLFxuICAgIHZpZXdCb3g6IGAwIDAgJHtyYXRpb1swXSAqIDEwfSAke3JhdGlvWzFdICogMTB9YCxcbiAgfSk7XG5cbiAgZy5hcHBlbmRDaGlsZChzdmcpO1xuICBzdmcuaW5uZXJIVE1MID0gY3VzdG9tU3ZnO1xuXG4gIHJldHVybiBnO1xufVxuXG5mdW5jdGlvbiByZW5kZXJFbGxpcHNlKHBvczogc2cuUG9zLCByYXRpbzogc2cuTnVtYmVyUGFpciwgY3VycmVudDogYm9vbGVhbik6IFNWR0VsZW1lbnQge1xuICBjb25zdCBvID0gcG9zO1xuICBjb25zdCB3aWR0aHMgPSBlbGxpcHNlV2lkdGgocmF0aW8pO1xuICByZXR1cm4gc2V0QXR0cmlidXRlcyhjcmVhdGVTVkdFbGVtZW50KCdlbGxpcHNlJyksIHtcbiAgICAnc3Ryb2tlLXdpZHRoJzogd2lkdGhzW2N1cnJlbnQgPyAwIDogMV0sXG4gICAgZmlsbDogJ25vbmUnLFxuICAgIGN4OiBvWzBdLFxuICAgIGN5OiBvWzFdLFxuICAgIHJ4OiByYXRpb1swXSAvIDIgLSB3aWR0aHNbMV0gLyAyLFxuICAgIHJ5OiByYXRpb1sxXSAvIDIgLSB3aWR0aHNbMV0gLyAyLFxuICB9KTtcbn1cblxuZnVuY3Rpb24gcmVuZGVyQXJyb3coXG4gIG1hcmtlcklkOiBzdHJpbmcsXG4gIG9yaWc6IHNnLlBvcyxcbiAgZGVzdDogc2cuUG9zLFxuICByYXRpbzogc2cuTnVtYmVyUGFpcixcbiAgY3VycmVudDogYm9vbGVhbixcbiAgc2hvcnRlbjogYm9vbGVhbixcbik6IFNWR0VsZW1lbnQge1xuICBjb25zdCBtID0gYXJyb3dNYXJnaW4oc2hvcnRlbiAmJiAhY3VycmVudCwgcmF0aW8pO1xuICBjb25zdCBhID0gb3JpZztcbiAgY29uc3QgYiA9IGRlc3Q7XG4gIGNvbnN0IGR4ID0gYlswXSAtIGFbMF07XG4gIGNvbnN0IGR5ID0gYlsxXSAtIGFbMV07XG4gIGNvbnN0IGFuZ2xlID0gTWF0aC5hdGFuMihkeSwgZHgpO1xuICBjb25zdCB4byA9IE1hdGguY29zKGFuZ2xlKSAqIG07XG4gIGNvbnN0IHlvID0gTWF0aC5zaW4oYW5nbGUpICogbTtcbiAgcmV0dXJuIHNldEF0dHJpYnV0ZXMoY3JlYXRlU1ZHRWxlbWVudCgnbGluZScpLCB7XG4gICAgJ3N0cm9rZS13aWR0aCc6IGxpbmVXaWR0aChjdXJyZW50LCByYXRpbyksXG4gICAgJ3N0cm9rZS1saW5lY2FwJzogJ3JvdW5kJyxcbiAgICAnbWFya2VyLWVuZCc6IGB1cmwoIyR7bWFya2VySWR9KWAsXG4gICAgeDE6IGFbMF0sXG4gICAgeTE6IGFbMV0sXG4gICAgeDI6IGJbMF0gLSB4byxcbiAgICB5MjogYlsxXSAtIHlvLFxuICB9KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlbmRlclBpZWNlKHN0YXRlOiBTdGF0ZSwgeyBzaGFwZSwgaGFzaCB9OiBTaGFwZSk6IHNnLlBpZWNlTm9kZSB8IHVuZGVmaW5lZCB7XG4gIGlmICghc2hhcGUucGllY2UgfHwgaXNQaWVjZShzaGFwZS5vcmlnKSkgcmV0dXJuO1xuXG4gIGNvbnN0IG9yaWcgPSBzaGFwZS5vcmlnO1xuICBjb25zdCBzY2FsZSA9IChzaGFwZS5waWVjZS5zY2FsZSB8fCAxKSAqIChzdGF0ZS5zY2FsZURvd25QaWVjZXMgPyAwLjUgOiAxKTtcblxuICBjb25zdCBwaWVjZUVsID0gY3JlYXRlRWwoJ3BpZWNlJywgcGllY2VOYW1lT2Yoc2hhcGUucGllY2UpKSBhcyBzZy5QaWVjZU5vZGU7XG4gIHBpZWNlRWwuc2V0QXR0cmlidXRlKCdzZ0hhc2gnLCBoYXNoKTtcbiAgcGllY2VFbC5zZ0tleSA9IG9yaWc7XG4gIHBpZWNlRWwuc2dTY2FsZSA9IHNjYWxlO1xuICB0cmFuc2xhdGVSZWwoXG4gICAgcGllY2VFbCxcbiAgICBwb3NUb1RyYW5zbGF0ZVJlbChzdGF0ZS5kaW1lbnNpb25zKShrZXkycG9zKG9yaWcpLCBzZW50ZVBvdihzdGF0ZS5vcmllbnRhdGlvbikpLFxuICAgIHN0YXRlLnNjYWxlRG93blBpZWNlcyA/IDAuNSA6IDEsXG4gICAgc2NhbGUsXG4gICk7XG5cbiAgcmV0dXJuIHBpZWNlRWw7XG59XG5cbmZ1bmN0aW9uIHJlbmRlckRlc2NyaXB0aW9uKFxuICBzdGF0ZTogU3RhdGUsXG4gIHNoYXBlOiBEcmF3U2hhcGUsXG4gIGFycm93RGVzdHM6IEFycm93RGVzdHMsXG4pOiBTVkdFbGVtZW50IHwgdW5kZWZpbmVkIHtcbiAgY29uc3Qgb3JpZyA9IHBpZWNlT3JLZXlUb1BvcyhzaGFwZS5vcmlnLCBzdGF0ZSk7XG4gIGlmICghb3JpZyB8fCAhc2hhcGUuZGVzY3JpcHRpb24pIHJldHVybjtcbiAgY29uc3QgZGVzdCA9ICFzYW1lUGllY2VPcktleShzaGFwZS5vcmlnLCBzaGFwZS5kZXN0KSAmJiBwaWVjZU9yS2V5VG9Qb3Moc2hhcGUuZGVzdCwgc3RhdGUpO1xuICBjb25zdCBkaWZmID0gZGVzdCA/IFtkZXN0WzBdIC0gb3JpZ1swXSwgZGVzdFsxXSAtIG9yaWdbMV1dIDogWzAsIDBdO1xuICBjb25zdCBvZmZzZXQgPVxuICAgIChhcnJvd0Rlc3RzLmdldChpc1BpZWNlKHNoYXBlLmRlc3QpID8gcGllY2VOYW1lT2Yoc2hhcGUuZGVzdCkgOiBzaGFwZS5kZXN0KSB8fCAwKSA+IDFcbiAgICAgID8gMC4zXG4gICAgICA6IDAuMTU7XG4gIGNvbnN0IGNsb3NlID1cbiAgICAoZGlmZlswXSA9PT0gMCB8fCBNYXRoLmFicyhkaWZmWzBdKSA9PT0gc3RhdGUuc3F1YXJlUmF0aW9bMF0pICYmXG4gICAgKGRpZmZbMV0gPT09IDAgfHwgTWF0aC5hYnMoZGlmZlsxXSkgPT09IHN0YXRlLnNxdWFyZVJhdGlvWzFdKTtcbiAgY29uc3QgcmF0aW8gPSBkZXN0ID8gMC41NSAtIChjbG9zZSA/IG9mZnNldCA6IDApIDogMDtcbiAgY29uc3QgbWlkOiBzZy5Qb3MgPSBbb3JpZ1swXSArIGRpZmZbMF0gKiByYXRpbywgb3JpZ1sxXSArIGRpZmZbMV0gKiByYXRpb107XG4gIGNvbnN0IHRleHRMZW5ndGggPSBzaGFwZS5kZXNjcmlwdGlvbi5sZW5ndGg7XG4gIGNvbnN0IGcgPSBzZXRBdHRyaWJ1dGVzKGNyZWF0ZVNWR0VsZW1lbnQoJ2cnKSwgeyBjbGFzczogJ2Rlc2NyaXB0aW9uJyB9KTtcbiAgY29uc3QgY2lyY2xlID0gc2V0QXR0cmlidXRlcyhjcmVhdGVTVkdFbGVtZW50KCdlbGxpcHNlJyksIHtcbiAgICBjeDogbWlkWzBdLFxuICAgIGN5OiBtaWRbMV0sXG4gICAgcng6IHRleHRMZW5ndGggKyAxLjUsXG4gICAgcnk6IDIuNSxcbiAgfSk7XG4gIGNvbnN0IHRleHQgPSBzZXRBdHRyaWJ1dGVzKGNyZWF0ZVNWR0VsZW1lbnQoJ3RleHQnKSwge1xuICAgIHg6IG1pZFswXSxcbiAgICB5OiBtaWRbMV0sXG4gICAgJ3RleHQtYW5jaG9yJzogJ21pZGRsZScsXG4gICAgJ2RvbWluYW50LWJhc2VsaW5lJzogJ2NlbnRyYWwnLFxuICB9KTtcbiAgZy5hcHBlbmRDaGlsZChjaXJjbGUpO1xuICB0ZXh0LmFwcGVuZENoaWxkKGRvY3VtZW50LmNyZWF0ZVRleHROb2RlKHNoYXBlLmRlc2NyaXB0aW9uKSk7XG4gIGcuYXBwZW5kQ2hpbGQodGV4dCk7XG4gIHJldHVybiBnO1xufVxuXG5mdW5jdGlvbiByZW5kZXJNYXJrZXIoaWQ6IHN0cmluZywgYnJ1c2g6IHN0cmluZyk6IFNWR0VsZW1lbnQge1xuICBjb25zdCBtYXJrZXIgPSBzZXRBdHRyaWJ1dGVzKGNyZWF0ZVNWR0VsZW1lbnQoJ21hcmtlcicpLCB7XG4gICAgaWQsXG4gICAgJ2RhdGEtYnJ1c2gnOiBicnVzaCxcbiAgICBvcmllbnQ6ICdhdXRvJyxcbiAgICBtYXJrZXJXaWR0aDogNCxcbiAgICBtYXJrZXJIZWlnaHQ6IDgsXG4gICAgcmVmWDogMi4wNSxcbiAgICByZWZZOiAyLjAxLFxuICB9KTtcbiAgbWFya2VyLmFwcGVuZENoaWxkKFxuICAgIHNldEF0dHJpYnV0ZXMoY3JlYXRlU1ZHRWxlbWVudCgncGF0aCcpLCB7XG4gICAgICBkOiAnTTAsMCBWNCBMMywyIFonLFxuICAgIH0pLFxuICApO1xuICByZXR1cm4gbWFya2VyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0QXR0cmlidXRlcyhlbDogU1ZHRWxlbWVudCwgYXR0cnM6IFJlY29yZDxzdHJpbmcsIGFueT4pOiBTVkdFbGVtZW50IHtcbiAgZm9yIChjb25zdCBrZXkgaW4gYXR0cnMpIHtcbiAgICBpZiAoT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eS5jYWxsKGF0dHJzLCBrZXkpKSBlbC5zZXRBdHRyaWJ1dGUoa2V5LCBhdHRyc1trZXldKTtcbiAgfVxuICByZXR1cm4gZWw7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwb3MydXNlcihcbiAgcG9zOiBzZy5Qb3MsXG4gIGNvbG9yOiBzZy5Db2xvcixcbiAgZGltczogc2cuRGltZW5zaW9ucyxcbiAgcmF0aW86IHNnLk51bWJlclBhaXIsXG4pOiBzZy5OdW1iZXJQYWlyIHtcbiAgcmV0dXJuIGNvbG9yID09PSAnc2VudGUnXG4gICAgPyBbKGRpbXMuZmlsZXMgLSAxIC0gcG9zWzBdKSAqIHJhdGlvWzBdLCBwb3NbMV0gKiByYXRpb1sxXV1cbiAgICA6IFtwb3NbMF0gKiByYXRpb1swXSwgKGRpbXMucmFua3MgLSAxIC0gcG9zWzFdKSAqIHJhdGlvWzFdXTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGlzUGllY2UoeDogc2cuS2V5IHwgc2cuUGllY2UpOiB4IGlzIHNnLlBpZWNlIHtcbiAgcmV0dXJuIHR5cGVvZiB4ID09PSAnb2JqZWN0Jztcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHNhbWVQaWVjZU9yS2V5KGtwMTogc2cuS2V5IHwgc2cuUGllY2UsIGtwMjogc2cuS2V5IHwgc2cuUGllY2UpOiBib29sZWFuIHtcbiAgcmV0dXJuIChpc1BpZWNlKGtwMSkgJiYgaXNQaWVjZShrcDIpICYmIHNhbWVQaWVjZShrcDEsIGtwMikpIHx8IGtwMSA9PT0ga3AyO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gdXNlc0JvdW5kcyhzaGFwZXM6IERyYXdTaGFwZVtdKTogYm9vbGVhbiB7XG4gIHJldHVybiBzaGFwZXMuc29tZSgocykgPT4gaXNQaWVjZShzLm9yaWcpIHx8IGlzUGllY2Uocy5kZXN0KSk7XG59XG5cbmZ1bmN0aW9uIHNoYXBlQ2xhc3MoYnJ1c2g6IHN0cmluZywgY3VycmVudDogYm9vbGVhbiwgb3V0c2lkZTogYm9vbGVhbik6IHN0cmluZyB7XG4gIHJldHVybiAoYnJ1c2ggfHwgZGVmYXVsdEJydXNoKSArIChjdXJyZW50ID8gJyBjdXJyZW50JyA6ICcnKSArIChvdXRzaWRlID8gJyBvdXRzaWRlJyA6ICcnKTtcbn1cblxuZnVuY3Rpb24gcmF0aW9BdmVyYWdlKHJhdGlvOiBzZy5OdW1iZXJQYWlyKTogbnVtYmVyIHtcbiAgcmV0dXJuIChyYXRpb1swXSArIHJhdGlvWzFdKSAvIDI7XG59XG5cbmZ1bmN0aW9uIGVsbGlwc2VXaWR0aChyYXRpbzogc2cuTnVtYmVyUGFpcik6IFtudW1iZXIsIG51bWJlcl0ge1xuICByZXR1cm4gWygzIC8gNjQpICogcmF0aW9BdmVyYWdlKHJhdGlvKSwgKDQgLyA2NCkgKiByYXRpb0F2ZXJhZ2UocmF0aW8pXTtcbn1cblxuZnVuY3Rpb24gbGluZVdpZHRoKGN1cnJlbnQ6IGJvb2xlYW4sIHJhdGlvOiBzZy5OdW1iZXJQYWlyKTogbnVtYmVyIHtcbiAgcmV0dXJuICgoY3VycmVudCA/IDguNSA6IDEwKSAvIDY0KSAqIHJhdGlvQXZlcmFnZShyYXRpbyk7XG59XG5cbmZ1bmN0aW9uIGFycm93TWFyZ2luKHNob3J0ZW46IGJvb2xlYW4sIHJhdGlvOiBzZy5OdW1iZXJQYWlyKTogbnVtYmVyIHtcbiAgcmV0dXJuICgoc2hvcnRlbiA/IDIwIDogMTApIC8gNjQpICogcmF0aW9BdmVyYWdlKHJhdGlvKTtcbn1cblxuZnVuY3Rpb24gcGllY2VPcktleVRvUG9zKGtwOiBzZy5LZXkgfCBzZy5QaWVjZSwgc3RhdGU6IFN0YXRlKTogc2cuUG9zIHwgdW5kZWZpbmVkIHtcbiAgaWYgKGlzUGllY2Uoa3ApKSB7XG4gICAgY29uc3QgcGllY2VCb3VuZHMgPSBzdGF0ZS5kb20uYm91bmRzLmhhbmRzLnBpZWNlQm91bmRzKCkuZ2V0KHBpZWNlTmFtZU9mKGtwKSk7XG4gICAgY29uc3QgYm91bmRzID0gc3RhdGUuZG9tLmJvdW5kcy5ib2FyZC5ib3VuZHMoKTtcbiAgICBjb25zdCBvZmZzZXQgPSBzZW50ZVBvdihzdGF0ZS5vcmllbnRhdGlvbikgPyBbMC41LCAtMC41XSA6IFstMC41LCAwLjVdO1xuICAgIGNvbnN0IHBvcyA9XG4gICAgICBwaWVjZUJvdW5kcyAmJlxuICAgICAgYm91bmRzICYmXG4gICAgICBwb3NPZk91dHNpZGVFbChcbiAgICAgICAgcGllY2VCb3VuZHMubGVmdCArIHBpZWNlQm91bmRzLndpZHRoIC8gMixcbiAgICAgICAgcGllY2VCb3VuZHMudG9wICsgcGllY2VCb3VuZHMuaGVpZ2h0IC8gMixcbiAgICAgICAgc2VudGVQb3Yoc3RhdGUub3JpZW50YXRpb24pLFxuICAgICAgICBzdGF0ZS5kaW1lbnNpb25zLFxuICAgICAgICBib3VuZHMsXG4gICAgICApO1xuICAgIHJldHVybiAoXG4gICAgICBwb3MgJiZcbiAgICAgIHBvczJ1c2VyKFxuICAgICAgICBbcG9zWzBdICsgb2Zmc2V0WzBdLCBwb3NbMV0gKyBvZmZzZXRbMV1dLFxuICAgICAgICBzdGF0ZS5vcmllbnRhdGlvbixcbiAgICAgICAgc3RhdGUuZGltZW5zaW9ucyxcbiAgICAgICAgc3RhdGUuc3F1YXJlUmF0aW8sXG4gICAgICApXG4gICAgKTtcbiAgfSBlbHNlIHJldHVybiBwb3MydXNlcihrZXkycG9zKGtwKSwgc3RhdGUub3JpZW50YXRpb24sIHN0YXRlLmRpbWVuc2lvbnMsIHN0YXRlLnNxdWFyZVJhdGlvKTtcbn1cbiIsICJpbXBvcnQgeyBjYW5jZWxNb3ZlT3JEcm9wLCB1bnNlbGVjdCB9IGZyb20gJy4vYm9hcmQuanMnO1xuaW1wb3J0IHsgaXNQaWVjZSwgcG9zMnVzZXIsIHNhbWVQaWVjZU9yS2V5LCBzZXRBdHRyaWJ1dGVzIH0gZnJvbSAnLi9zaGFwZXMuanMnO1xuaW1wb3J0IHR5cGUgeyBTdGF0ZSB9IGZyb20gJy4vc3RhdGUuanMnO1xuaW1wb3J0IHR5cGUgKiBhcyBzZyBmcm9tICcuL3R5cGVzLmpzJztcbmltcG9ydCB7XG4gIGV2ZW50UG9zaXRpb24sXG4gIGdldEhhbmRQaWVjZUF0RG9tUG9zLFxuICBnZXRLZXlBdERvbVBvcyxcbiAgaXNSaWdodEJ1dHRvbixcbiAgcG9zT2ZPdXRzaWRlRWwsXG4gIHNhbWVQaWVjZSxcbiAgc2VudGVQb3YsXG59IGZyb20gJy4vdXRpbC5qcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgRHJhd1NoYXBlIHtcbiAgb3JpZzogc2cuS2V5IHwgc2cuUGllY2U7XG4gIGRlc3Q6IHNnLktleSB8IHNnLlBpZWNlO1xuICBwaWVjZT86IERyYXdTaGFwZVBpZWNlO1xuICBjdXN0b21Tdmc/OiBzdHJpbmc7IC8vIHN2Z1xuICBkZXNjcmlwdGlvbj86IHN0cmluZztcbiAgYnJ1c2g6IHN0cmluZzsgLy8gY3NzIGNsYXNzIHRvIGJlIGFwcGVuZGVkXG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgU3F1YXJlSGlnaGxpZ2h0IHtcbiAga2V5OiBzZy5LZXk7XG4gIGNsYXNzTmFtZTogc3RyaW5nO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIERyYXdTaGFwZVBpZWNlIHtcbiAgcm9sZTogc2cuUm9sZVN0cmluZztcbiAgY29sb3I6IHNnLkNvbG9yO1xuICBzY2FsZT86IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBEcmF3YWJsZSB7XG4gIGVuYWJsZWQ6IGJvb2xlYW47IC8vIGNhbiBkcmF3XG4gIHZpc2libGU6IGJvb2xlYW47IC8vIGNhbiB2aWV3XG4gIGZvcmNlZDogYm9vbGVhbjsgLy8gY2FuIG9ubHkgZHJhd1xuICBlcmFzZU9uQ2xpY2s6IGJvb2xlYW47XG4gIG9uQ2hhbmdlPzogKHNoYXBlczogRHJhd1NoYXBlW10pID0+IHZvaWQ7XG4gIHNoYXBlczogRHJhd1NoYXBlW107IC8vIHVzZXIgc2hhcGVzXG4gIGF1dG9TaGFwZXM6IERyYXdTaGFwZVtdOyAvLyBjb21wdXRlciBzaGFwZXNcbiAgc3F1YXJlczogU3F1YXJlSGlnaGxpZ2h0W107XG4gIGN1cnJlbnQ/OiBEcmF3Q3VycmVudDtcbiAgcHJldlN2Z0hhc2g6IHN0cmluZztcbiAgcGllY2U/OiBzZy5QaWVjZTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBEcmF3Q3VycmVudCB7XG4gIG9yaWc6IHNnLktleSB8IHNnLlBpZWNlO1xuICBkZXN0Pzogc2cuS2V5IHwgc2cuUGllY2U7IC8vIHVuZGVmaW5lZCBpZiBvdXRzaWRlIGJvYXJkL2hhbmRzXG4gIGFycm93PzogU1ZHRWxlbWVudDtcbiAgcGllY2U/OiBzZy5QaWVjZTtcbiAgcG9zOiBzZy5OdW1iZXJQYWlyO1xuICBicnVzaDogc3RyaW5nOyAvLyBicnVzaCBuYW1lIGZvciBzaGFwZVxufVxuXG5jb25zdCBicnVzaGVzID0gWydwcmltYXJ5JywgJ2FsdGVybmF0aXZlMCcsICdhbHRlcm5hdGl2ZTEnLCAnYWx0ZXJuYXRpdmUyJ107XG5cbmV4cG9ydCBmdW5jdGlvbiBzdGFydChzdGF0ZTogU3RhdGUsIGU6IHNnLk1vdWNoRXZlbnQpOiB2b2lkIHtcbiAgLy8gc3VwcG9ydCBvbmUgZmluZ2VyIHRvdWNoIG9ubHlcbiAgaWYgKGUudG91Y2hlcyAmJiBlLnRvdWNoZXMubGVuZ3RoID4gMSkgcmV0dXJuO1xuICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICBlLnByZXZlbnREZWZhdWx0KCk7XG5cbiAgaWYgKGUuY3RybEtleSkgdW5zZWxlY3Qoc3RhdGUpO1xuICBlbHNlIGNhbmNlbE1vdmVPckRyb3Aoc3RhdGUpO1xuXG4gIGNvbnN0IHBvcyA9IGV2ZW50UG9zaXRpb24oZSk7XG4gIGNvbnN0IGJvdW5kcyA9IHN0YXRlLmRvbS5ib3VuZHMuYm9hcmQuYm91bmRzKCk7XG4gIGNvbnN0IG9yaWcgPVxuICAgIHBvcyAmJiBib3VuZHMgJiYgZ2V0S2V5QXREb21Qb3MocG9zLCBzZW50ZVBvdihzdGF0ZS5vcmllbnRhdGlvbiksIHN0YXRlLmRpbWVuc2lvbnMsIGJvdW5kcyk7XG4gIGNvbnN0IHBpZWNlID0gc3RhdGUuZHJhd2FibGUucGllY2U7XG4gIGlmICghb3JpZykgcmV0dXJuO1xuICBzdGF0ZS5kcmF3YWJsZS5jdXJyZW50ID0ge1xuICAgIG9yaWcsXG4gICAgZGVzdDogdW5kZWZpbmVkLFxuICAgIHBvcyxcbiAgICBwaWVjZSxcbiAgICBicnVzaDogZXZlbnRCcnVzaChlLCBpc1JpZ2h0QnV0dG9uKGUpIHx8IHN0YXRlLmRyYXdhYmxlLmZvcmNlZCksXG4gIH07XG4gIHByb2Nlc3NEcmF3KHN0YXRlKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHN0YXJ0RnJvbUhhbmQoc3RhdGU6IFN0YXRlLCBwaWVjZTogc2cuUGllY2UsIGU6IHNnLk1vdWNoRXZlbnQpOiB2b2lkIHtcbiAgLy8gc3VwcG9ydCBvbmUgZmluZ2VyIHRvdWNoIG9ubHlcbiAgaWYgKGUudG91Y2hlcyAmJiBlLnRvdWNoZXMubGVuZ3RoID4gMSkgcmV0dXJuO1xuICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuICBlLnByZXZlbnREZWZhdWx0KCk7XG5cbiAgaWYgKGUuY3RybEtleSkgdW5zZWxlY3Qoc3RhdGUpO1xuICBlbHNlIGNhbmNlbE1vdmVPckRyb3Aoc3RhdGUpO1xuXG4gIGNvbnN0IHBvcyA9IGV2ZW50UG9zaXRpb24oZSk7XG4gIGlmICghcG9zKSByZXR1cm47XG4gIHN0YXRlLmRyYXdhYmxlLmN1cnJlbnQgPSB7XG4gICAgb3JpZzogcGllY2UsXG4gICAgZGVzdDogdW5kZWZpbmVkLFxuICAgIHBvcyxcbiAgICBicnVzaDogZXZlbnRCcnVzaChlLCBpc1JpZ2h0QnV0dG9uKGUpIHx8IHN0YXRlLmRyYXdhYmxlLmZvcmNlZCksXG4gIH07XG4gIHByb2Nlc3NEcmF3KHN0YXRlKTtcbn1cblxuZnVuY3Rpb24gcHJvY2Vzc0RyYXcoc3RhdGU6IFN0YXRlKTogdm9pZCB7XG4gIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG4gICAgY29uc3QgY3VyID0gc3RhdGUuZHJhd2FibGUuY3VycmVudDtcbiAgICBjb25zdCBib3VuZHMgPSBzdGF0ZS5kb20uYm91bmRzLmJvYXJkLmJvdW5kcygpO1xuICAgIGlmIChjdXIgJiYgYm91bmRzKSB7XG4gICAgICBjb25zdCBkZXN0ID0gZ2V0RGVzdGluYXRpb24oc3RhdGUsIGN1ci5wb3MpO1xuICAgICAgaWYgKGN1ci5kZXN0ICE9PSBkZXN0ICYmICEoY3VyLmRlc3QgJiYgZGVzdCAmJiBzYW1lUGllY2VPcktleShkZXN0LCBjdXIuZGVzdCkpKSB7XG4gICAgICAgIGN1ci5kZXN0ID0gZGVzdDtcbiAgICAgICAgc3RhdGUuZG9tLnJlZHJhd05vdygpO1xuICAgICAgfVxuICAgICAgY29uc3Qgb3V0UG9zID0gcG9zT2ZPdXRzaWRlRWwoXG4gICAgICAgIGN1ci5wb3NbMF0sXG4gICAgICAgIGN1ci5wb3NbMV0sXG4gICAgICAgIHNlbnRlUG92KHN0YXRlLm9yaWVudGF0aW9uKSxcbiAgICAgICAgc3RhdGUuZGltZW5zaW9ucyxcbiAgICAgICAgYm91bmRzLFxuICAgICAgKTtcbiAgICAgIGlmICghY3VyLmRlc3QgJiYgY3VyLmFycm93ICYmIG91dFBvcykge1xuICAgICAgICBjb25zdCBkZXN0ID0gcG9zMnVzZXIob3V0UG9zLCBzdGF0ZS5vcmllbnRhdGlvbiwgc3RhdGUuZGltZW5zaW9ucywgc3RhdGUuc3F1YXJlUmF0aW8pO1xuXG4gICAgICAgIHNldEF0dHJpYnV0ZXMoY3VyLmFycm93LCB7XG4gICAgICAgICAgeDI6IGRlc3RbMF0gLSBzdGF0ZS5zcXVhcmVSYXRpb1swXSAvIDIsXG4gICAgICAgICAgeTI6IGRlc3RbMV0gLSBzdGF0ZS5zcXVhcmVSYXRpb1sxXSAvIDIsXG4gICAgICAgIH0pO1xuICAgICAgfVxuICAgICAgcHJvY2Vzc0RyYXcoc3RhdGUpO1xuICAgIH1cbiAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtb3ZlKHN0YXRlOiBTdGF0ZSwgZTogc2cuTW91Y2hFdmVudCk6IHZvaWQge1xuICBjb25zdCBwb3MgPSBldmVudFBvc2l0aW9uKGUpO1xuICBpZiAocG9zICYmIHN0YXRlLmRyYXdhYmxlLmN1cnJlbnQpIHN0YXRlLmRyYXdhYmxlLmN1cnJlbnQucG9zID0gcG9zO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZW5kKHN0YXRlOiBTdGF0ZSwgZTogc2cuTW91Y2hFdmVudCk6IHZvaWQge1xuICBjb25zdCBjdXIgPSBzdGF0ZS5kcmF3YWJsZS5jdXJyZW50O1xuICBpZiAoY3VyKSB7XG4gICAgY3VyLmRlc3QgPSBnZXREZXN0aW5hdGlvbihzdGF0ZSwgZXZlbnRQb3NpdGlvbihlKSB8fCBjdXIucG9zKTtcbiAgICBhZGRTaGFwZShzdGF0ZS5kcmF3YWJsZSwgY3VyKTtcbiAgICBjYW5jZWwoc3RhdGUpO1xuICB9XG59XG5cbmZ1bmN0aW9uIGdldERlc3RpbmF0aW9uKHN0YXRlOiBTdGF0ZSwgcG9zOiBzZy5OdW1iZXJQYWlyKTogc2cuS2V5IHwgc2cuUGllY2UgfCB1bmRlZmluZWQge1xuICBjb25zdCBib3VuZHMgPSBzdGF0ZS5kb20uYm91bmRzLmJvYXJkLmJvdW5kcygpO1xuICByZXR1cm4gKFxuICAgIGJvdW5kcyAmJlxuICAgIChnZXRLZXlBdERvbVBvcyhwb3MsIHNlbnRlUG92KHN0YXRlLm9yaWVudGF0aW9uKSwgc3RhdGUuZGltZW5zaW9ucywgYm91bmRzKSB8fFxuICAgICAgZ2V0SGFuZFBpZWNlQXREb21Qb3MocG9zLCBzdGF0ZS5oYW5kcy5yb2xlcywgc3RhdGUuZG9tLmJvdW5kcy5oYW5kcy5waWVjZUJvdW5kcygpKSlcbiAgKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbmNlbChzdGF0ZTogU3RhdGUpOiB2b2lkIHtcbiAgaWYgKHN0YXRlLmRyYXdhYmxlLmN1cnJlbnQpIHtcbiAgICBzdGF0ZS5kcmF3YWJsZS5jdXJyZW50ID0gdW5kZWZpbmVkO1xuICAgIHN0YXRlLmRvbS5yZWRyYXcoKTtcbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gY2xlYXIoc3RhdGU6IFN0YXRlKTogdm9pZCB7XG4gIGNvbnN0IGRyYXdhYmxlTGVuZ3RoID0gc3RhdGUuZHJhd2FibGUuc2hhcGVzLmxlbmd0aDtcbiAgaWYgKGRyYXdhYmxlTGVuZ3RoIHx8IHN0YXRlLmRyYXdhYmxlLnBpZWNlKSB7XG4gICAgc3RhdGUuZHJhd2FibGUuc2hhcGVzID0gW107XG4gICAgc3RhdGUuZHJhd2FibGUucGllY2UgPSB1bmRlZmluZWQ7XG4gICAgc3RhdGUuZG9tLnJlZHJhdygpO1xuICAgIGlmIChkcmF3YWJsZUxlbmd0aCkgb25DaGFuZ2Uoc3RhdGUuZHJhd2FibGUpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBzZXREcmF3UGllY2Uoc3RhdGU6IFN0YXRlLCBwaWVjZTogc2cuUGllY2UpOiB2b2lkIHtcbiAgaWYgKHN0YXRlLmRyYXdhYmxlLnBpZWNlICYmIHNhbWVQaWVjZShzdGF0ZS5kcmF3YWJsZS5waWVjZSwgcGllY2UpKVxuICAgIHN0YXRlLmRyYXdhYmxlLnBpZWNlID0gdW5kZWZpbmVkO1xuICBlbHNlIHN0YXRlLmRyYXdhYmxlLnBpZWNlID0gcGllY2U7XG4gIHN0YXRlLmRvbS5yZWRyYXcoKTtcbn1cblxuZnVuY3Rpb24gZXZlbnRCcnVzaChlOiBzZy5Nb3VjaEV2ZW50LCBhbGxvd0ZpcnN0TW9kaWZpZXI6IGJvb2xlYW4pOiBzdHJpbmcge1xuICBjb25zdCBtb2RBID0gYWxsb3dGaXJzdE1vZGlmaWVyICYmIChlLnNoaWZ0S2V5IHx8IGUuY3RybEtleSk7XG4gIGNvbnN0IG1vZEIgPSBlLmFsdEtleSB8fCBlLm1ldGFLZXkgfHwgZS5nZXRNb2RpZmllclN0YXRlPy4oJ0FsdEdyYXBoJyk7XG4gIHJldHVybiBicnVzaGVzWyhtb2RBID8gMSA6IDApICsgKG1vZEIgPyAyIDogMCldO1xufVxuXG5mdW5jdGlvbiBhZGRTaGFwZShkcmF3YWJsZTogRHJhd2FibGUsIGN1cjogRHJhd0N1cnJlbnQpOiB2b2lkIHtcbiAgaWYgKCFjdXIuZGVzdCkgcmV0dXJuO1xuXG4gIGNvbnN0IHNpbWlsYXJTaGFwZSA9IChzOiBEcmF3U2hhcGUpID0+XG4gICAgY3VyLmRlc3QgJiYgc2FtZVBpZWNlT3JLZXkoY3VyLm9yaWcsIHMub3JpZykgJiYgc2FtZVBpZWNlT3JLZXkoY3VyLmRlc3QsIHMuZGVzdCk7XG5cbiAgLy8gc2VwYXJhdGUgc2hhcGUgZm9yIHBpZWNlc1xuICBjb25zdCBwaWVjZSA9IGN1ci5waWVjZTtcbiAgY3VyLnBpZWNlID0gdW5kZWZpbmVkO1xuXG4gIGNvbnN0IHNpbWlsYXIgPSBkcmF3YWJsZS5zaGFwZXMuZmluZChzaW1pbGFyU2hhcGUpO1xuICBjb25zdCByZW1vdmVQaWVjZSA9IGRyYXdhYmxlLnNoYXBlcy5maW5kKFxuICAgIChzKSA9PiBzaW1pbGFyU2hhcGUocykgJiYgcGllY2UgJiYgcy5waWVjZSAmJiBzYW1lUGllY2UocGllY2UsIHMucGllY2UpLFxuICApO1xuICBjb25zdCBkaWZmUGllY2UgPSBkcmF3YWJsZS5zaGFwZXMuZmluZChcbiAgICAocykgPT4gc2ltaWxhclNoYXBlKHMpICYmIHBpZWNlICYmIHMucGllY2UgJiYgIXNhbWVQaWVjZShwaWVjZSwgcy5waWVjZSksXG4gICk7XG5cbiAgLy8gcmVtb3ZlIGV2ZXJ5IHNpbWlsYXIgc2hhcGVcbiAgaWYgKHNpbWlsYXIpIGRyYXdhYmxlLnNoYXBlcyA9IGRyYXdhYmxlLnNoYXBlcy5maWx0ZXIoKHMpID0+ICFzaW1pbGFyU2hhcGUocykpO1xuXG4gIGlmICghaXNQaWVjZShjdXIub3JpZykgJiYgcGllY2UgJiYgIXJlbW92ZVBpZWNlKSB7XG4gICAgZHJhd2FibGUuc2hhcGVzLnB1c2goe1xuICAgICAgb3JpZzogY3VyLm9yaWcsXG4gICAgICBkZXN0OiBjdXIub3JpZyxcbiAgICAgIHBpZWNlOiBwaWVjZSxcbiAgICAgIGJydXNoOiBjdXIuYnJ1c2gsXG4gICAgfSk7XG4gICAgLy8gZm9yY2UgY2lyY2xlIGFyb3VuZCBkcmF3biBwaWVjZXNcbiAgICBpZiAoIXNhbWVQaWVjZU9yS2V5KGN1ci5vcmlnLCBjdXIuZGVzdCkpXG4gICAgICBkcmF3YWJsZS5zaGFwZXMucHVzaCh7XG4gICAgICAgIG9yaWc6IGN1ci5vcmlnLFxuICAgICAgICBkZXN0OiBjdXIub3JpZyxcbiAgICAgICAgYnJ1c2g6IGN1ci5icnVzaCxcbiAgICAgIH0pO1xuICB9XG5cbiAgaWYgKCFzaW1pbGFyIHx8IGRpZmZQaWVjZSB8fCBzaW1pbGFyLmJydXNoICE9PSBjdXIuYnJ1c2gpXG4gICAgZHJhd2FibGUuc2hhcGVzLnB1c2goeyBvcmlnOiBjdXIub3JpZywgZGVzdDogY3VyLmRlc3QsIGJydXNoOiBjdXIuYnJ1c2ggfSk7XG4gIG9uQ2hhbmdlKGRyYXdhYmxlKTtcbn1cblxuZnVuY3Rpb24gb25DaGFuZ2UoZHJhd2FibGU6IERyYXdhYmxlKTogdm9pZCB7XG4gIGlmIChkcmF3YWJsZS5vbkNoYW5nZSkgZHJhd2FibGUub25DaGFuZ2UoZHJhd2FibGUuc2hhcGVzKTtcbn1cbiIsICJpbXBvcnQgeyBhbmltIH0gZnJvbSAnLi9hbmltLmpzJztcbmltcG9ydCAqIGFzIGJvYXJkIGZyb20gJy4vYm9hcmQuanMnO1xuaW1wb3J0IHsgY29sb3JzIH0gZnJvbSAnLi9jb25zdGFudHMuanMnO1xuaW1wb3J0IHsgY2xlYXIgYXMgZHJhd0NsZWFyIH0gZnJvbSAnLi9kcmF3LmpzJztcbmltcG9ydCB7IGFkZFRvSGFuZCwgbnVtYmVySW5IYW5kLCByZW1vdmVGcm9tSGFuZCB9IGZyb20gJy4vaGFuZHMuanMnO1xuaW1wb3J0IHR5cGUgeyBTdGF0ZSB9IGZyb20gJy4vc3RhdGUuanMnO1xuaW1wb3J0IHR5cGUgKiBhcyBzZyBmcm9tICcuL3R5cGVzLmpzJztcbmltcG9ydCAqIGFzIHV0aWwgZnJvbSAnLi91dGlsLmpzJztcblxuZXhwb3J0IGludGVyZmFjZSBEcmFnQ3VycmVudCB7XG4gIHBpZWNlOiBzZy5QaWVjZTsgLy8gcGllY2UgYmVpbmcgZHJhZ2dlZFxuICBwb3M6IHNnLk51bWJlclBhaXI7IC8vIGxhdGVzdCBldmVudCBwb3NpdGlvblxuICBvcmlnUG9zOiBzZy5OdW1iZXJQYWlyOyAvLyBmaXJzdCBldmVudCBwb3NpdGlvblxuICBzdGFydGVkOiBib29sZWFuOyAvLyB3aGV0aGVyIHRoZSBkcmFnIGhhcyBzdGFydGVkOyBhcyBwZXIgdGhlIGRpc3RhbmNlIHNldHRpbmdcbiAgc3BhcmU6IGJvb2xlYW47IC8vIHdoZXRoZXIgdGhpcyBwaWVjZSBpcyBhIHNwYXJlIG9uZVxuICB0b3VjaDogYm9vbGVhbjsgLy8gd2FzIHRoZSBkcmFnZ2luZyBpbml0aWF0ZWQgZnJvbSB0b3VjaCBldmVudFxuICBvcmlnaW5UYXJnZXQ6IEV2ZW50VGFyZ2V0IHwgbnVsbDtcbiAgZnJvbUJvYXJkPzoge1xuICAgIG9yaWc6IHNnLktleTsgLy8gb3JpZyBrZXkgb2YgZHJhZ2dpbmcgcGllY2VcbiAgICBwcmV2aW91c2x5U2VsZWN0ZWQ/OiBzZy5LZXk7IC8vIHNlbGVjdGVkIHBpZWNlIGJlZm9yZSBkcmFnIGJlZ2FuXG4gICAga2V5SGFzQ2hhbmdlZDogYm9vbGVhbjsgLy8gd2hldGhlciB0aGUgZHJhZyBoYXMgbGVmdCB0aGUgb3JpZyBrZXkgb3IgcGllY2VcbiAgfTtcbiAgZnJvbU91dHNpZGU/OiB7XG4gICAgb3JpZ2luQm91bmRzOiBET01SZWN0IHwgdW5kZWZpbmVkOyAvLyBib3VuZHMgb2YgdGhlIHBpZWNlIHRoYXQgaW5pdGlhdGVkIHRoZSBkcmFnXG4gICAgbGVmdE9yaWdpbjogYm9vbGVhbjsgLy8gaGF2ZSB3ZSBldmVyIGxlZnQgb3JpZ2luQm91bmRzXG4gICAgcHJldmlvdXNseVNlbGVjdGVkUGllY2U/OiBzZy5QaWVjZTtcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHN0YXJ0KHM6IFN0YXRlLCBlOiBzZy5Nb3VjaEV2ZW50KTogdm9pZCB7XG4gIGNvbnN0IGJvdW5kcyA9IHMuZG9tLmJvdW5kcy5ib2FyZC5ib3VuZHMoKTtcbiAgY29uc3QgcG9zaXRpb24gPSB1dGlsLmV2ZW50UG9zaXRpb24oZSk7XG4gIGNvbnN0IG9yaWcgPVxuICAgIGJvdW5kcyAmJlxuICAgIHBvc2l0aW9uICYmXG4gICAgdXRpbC5nZXRLZXlBdERvbVBvcyhwb3NpdGlvbiwgdXRpbC5zZW50ZVBvdihzLm9yaWVudGF0aW9uKSwgcy5kaW1lbnNpb25zLCBib3VuZHMpO1xuXG4gIGlmICghb3JpZykgcmV0dXJuO1xuXG4gIGNvbnN0IHBpZWNlID0gcy5waWVjZXMuZ2V0KG9yaWcpO1xuICBjb25zdCBwcmV2aW91c2x5U2VsZWN0ZWQgPSBzLnNlbGVjdGVkO1xuICBpZiAoXG4gICAgIXByZXZpb3VzbHlTZWxlY3RlZCAmJlxuICAgIHMuZHJhd2FibGUuZW5hYmxlZCAmJlxuICAgIChzLmRyYXdhYmxlLmVyYXNlT25DbGljayB8fCAhcGllY2UgfHwgcGllY2UuY29sb3IgIT09IHMudHVybkNvbG9yKVxuICApXG4gICAgZHJhd0NsZWFyKHMpO1xuXG4gIC8vIFByZXZlbnQgdG91Y2ggc2Nyb2xsIGFuZCBjcmVhdGUgbm8gY29ycmVzcG9uZGluZyBtb3VzZSBldmVudCwgaWYgdGhlcmVcbiAgLy8gaXMgYW4gaW50ZW50IHRvIGludGVyYWN0IHdpdGggdGhlIGJvYXJkLlxuICBpZiAoXG4gICAgZS5jYW5jZWxhYmxlICE9PSBmYWxzZSAmJlxuICAgICghZS50b3VjaGVzIHx8XG4gICAgICBzLmJsb2NrVG91Y2hTY3JvbGwgfHxcbiAgICAgIHMuc2VsZWN0ZWRQaWVjZSB8fFxuICAgICAgcGllY2UgfHxcbiAgICAgIHByZXZpb3VzbHlTZWxlY3RlZCB8fFxuICAgICAgcGllY2VDbG9zZVRvKHMsIHBvc2l0aW9uLCBib3VuZHMpKVxuICApXG4gICAgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICBjb25zdCBoYWRQcmVtb3ZlID0gISFzLnByZW1vdmFibGUuY3VycmVudDtcbiAgY29uc3QgaGFkUHJlZHJvcCA9ICEhcy5wcmVkcm9wcGFibGUuY3VycmVudDtcbiAgaWYgKHMuc2VsZWN0YWJsZS5kZWxldGVPblRvdWNoKSBib2FyZC5kZWxldGVQaWVjZShzLCBvcmlnKTtcbiAgZWxzZSBpZiAocy5zZWxlY3RlZCkge1xuICAgIGlmICghcy5zZWxlY3RhYmxlLmVuYWJsZWQgfHwgIWJvYXJkLnByb21vdGlvbkRpYWxvZ01vdmUocywgcy5zZWxlY3RlZCwgb3JpZykpIHtcbiAgICAgIGlmIChib2FyZC5jYW5Nb3ZlKHMsIHMuc2VsZWN0ZWQsIG9yaWcpKSBhbmltKChzdGF0ZSkgPT4gYm9hcmQuc2VsZWN0U3F1YXJlKHN0YXRlLCBvcmlnKSwgcyk7XG4gICAgICBlbHNlIGJvYXJkLnNlbGVjdFNxdWFyZShzLCBvcmlnKTtcbiAgICB9XG4gIH0gZWxzZSBpZiAocy5zZWxlY3RlZFBpZWNlKSB7XG4gICAgaWYgKCFzLnNlbGVjdGFibGUuZW5hYmxlZCB8fCAhYm9hcmQucHJvbW90aW9uRGlhbG9nRHJvcChzLCBzLnNlbGVjdGVkUGllY2UsIG9yaWcpKSB7XG4gICAgICBpZiAoYm9hcmQuY2FuRHJvcChzLCBzLnNlbGVjdGVkUGllY2UsIG9yaWcpKVxuICAgICAgICBhbmltKChzdGF0ZSkgPT4gYm9hcmQuc2VsZWN0U3F1YXJlKHN0YXRlLCBvcmlnKSwgcyk7XG4gICAgICBlbHNlIGJvYXJkLnNlbGVjdFNxdWFyZShzLCBvcmlnKTtcbiAgICB9XG4gIH0gZWxzZSB7XG4gICAgYm9hcmQuc2VsZWN0U3F1YXJlKHMsIG9yaWcpO1xuICB9XG5cbiAgY29uc3Qgc3RpbGxTZWxlY3RlZCA9IHMuc2VsZWN0ZWQgPT09IG9yaWc7XG4gIGNvbnN0IGRyYWdnZWRFbCA9IHMuZG9tLmVsZW1lbnRzLmJvYXJkPy5kcmFnZ2VkO1xuXG4gIGlmIChwaWVjZSAmJiBkcmFnZ2VkRWwgJiYgc3RpbGxTZWxlY3RlZCAmJiBib2FyZC5pc0RyYWdnYWJsZShzLCBwaWVjZSkpIHtcbiAgICBjb25zdCB0b3VjaCA9IGUudHlwZSA9PT0gJ3RvdWNoc3RhcnQnO1xuXG4gICAgcy5kcmFnZ2FibGUuY3VycmVudCA9IHtcbiAgICAgIHBpZWNlLFxuICAgICAgcG9zOiBwb3NpdGlvbixcbiAgICAgIG9yaWdQb3M6IHBvc2l0aW9uLFxuICAgICAgc3RhcnRlZDogcy5kcmFnZ2FibGUuYXV0b0Rpc3RhbmNlICYmICF0b3VjaCxcbiAgICAgIHNwYXJlOiBmYWxzZSxcbiAgICAgIHRvdWNoLFxuICAgICAgb3JpZ2luVGFyZ2V0OiBlLnRhcmdldCxcbiAgICAgIGZyb21Cb2FyZDoge1xuICAgICAgICBvcmlnLFxuICAgICAgICBwcmV2aW91c2x5U2VsZWN0ZWQsXG4gICAgICAgIGtleUhhc0NoYW5nZWQ6IGZhbHNlLFxuICAgICAgfSxcbiAgICB9O1xuXG4gICAgZHJhZ2dlZEVsLnNnQ29sb3IgPSBwaWVjZS5jb2xvcjtcbiAgICBkcmFnZ2VkRWwuc2dSb2xlID0gcGllY2Uucm9sZTtcbiAgICBkcmFnZ2VkRWwuY2xhc3NOYW1lID0gYGRyYWdnaW5nICR7dXRpbC5waWVjZU5hbWVPZihwaWVjZSl9YDtcbiAgICBkcmFnZ2VkRWwuY2xhc3NMaXN0LnRvZ2dsZSgndG91Y2gnLCB0b3VjaCk7XG5cbiAgICBwcm9jZXNzRHJhZyhzKTtcbiAgfSBlbHNlIHtcbiAgICBpZiAoaGFkUHJlbW92ZSkgYm9hcmQudW5zZXRQcmVtb3ZlKHMpO1xuICAgIGlmIChoYWRQcmVkcm9wKSBib2FyZC51bnNldFByZWRyb3Aocyk7XG4gIH1cbiAgcy5kb20ucmVkcmF3KCk7XG59XG5cbmZ1bmN0aW9uIHBpZWNlQ2xvc2VUbyhzOiBTdGF0ZSwgcG9zOiBzZy5OdW1iZXJQYWlyLCBib3VuZHM6IERPTVJlY3QpOiBib29sZWFuIHtcbiAgY29uc3QgYXNTZW50ZSA9IHV0aWwuc2VudGVQb3Yocy5vcmllbnRhdGlvbik7XG4gIGNvbnN0IHJhZGl1c1NxID0gKGJvdW5kcy53aWR0aCAvIHMuZGltZW5zaW9ucy5maWxlcykgKiogMjtcbiAgZm9yIChjb25zdCBrZXkgb2Ygcy5waWVjZXMua2V5cygpKSB7XG4gICAgY29uc3QgY2VudGVyID0gdXRpbC5jb21wdXRlU3F1YXJlQ2VudGVyKGtleSwgYXNTZW50ZSwgcy5kaW1lbnNpb25zLCBib3VuZHMpO1xuICAgIGlmICh1dGlsLmRpc3RhbmNlU3EoY2VudGVyLCBwb3MpIDw9IHJhZGl1c1NxKSByZXR1cm4gdHJ1ZTtcbiAgfVxuICByZXR1cm4gZmFsc2U7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkcmFnTmV3UGllY2UoczogU3RhdGUsIHBpZWNlOiBzZy5QaWVjZSwgZTogc2cuTW91Y2hFdmVudCwgc3BhcmU/OiBib29sZWFuKTogdm9pZCB7XG4gIGNvbnN0IHByZXZpb3VzbHlTZWxlY3RlZFBpZWNlID0gcy5zZWxlY3RlZFBpZWNlO1xuICBjb25zdCBkcmFnZ2VkRWwgPSBzLmRvbS5lbGVtZW50cy5ib2FyZD8uZHJhZ2dlZDtcbiAgY29uc3QgcG9zaXRpb24gPSB1dGlsLmV2ZW50UG9zaXRpb24oZSk7XG4gIGNvbnN0IHRvdWNoID0gZS50eXBlID09PSAndG91Y2hzdGFydCc7XG5cbiAgaWYgKCFwcmV2aW91c2x5U2VsZWN0ZWRQaWVjZSAmJiAhc3BhcmUgJiYgcy5kcmF3YWJsZS5lbmFibGVkICYmIHMuZHJhd2FibGUuZXJhc2VPbkNsaWNrKVxuICAgIGRyYXdDbGVhcihzKTtcblxuICBpZiAoIXNwYXJlICYmIHMuc2VsZWN0YWJsZS5kZWxldGVPblRvdWNoKSB7XG4gICAgcmVtb3ZlRnJvbUhhbmQocywgcGllY2UpO1xuICAgIGJvYXJkLnVuc2VsZWN0KHMpO1xuICAgIHV0aWwuY2FsbFVzZXJGdW5jdGlvbihzLmV2ZW50cy5jaGFuZ2UpO1xuICB9IGVsc2UgYm9hcmQuc2VsZWN0UGllY2UocywgcGllY2UsIHNwYXJlKTtcblxuICBjb25zdCBoYWRQcmVtb3ZlID0gISFzLnByZW1vdmFibGUuY3VycmVudDtcbiAgY29uc3QgaGFkUHJlZHJvcCA9ICEhcy5wcmVkcm9wcGFibGUuY3VycmVudDtcbiAgY29uc3Qgc3RpbGxTZWxlY3RlZCA9IHMuc2VsZWN0ZWRQaWVjZSAmJiB1dGlsLnNhbWVQaWVjZShzLnNlbGVjdGVkUGllY2UsIHBpZWNlKTtcblxuICAvLyBQcmV2ZW50IHRvdWNoIHNjcm9sbCBhbmQgY3JlYXRlIG5vIGNvcnJlc3BvbmRpbmcgbW91c2UgZXZlbnQsIGlmIHRoZXJlXG4gIC8vIGlzIGFuIGludGVudCB0byBpbnRlcmFjdCB3aXRoIHRoZSBoYW5kcy5cbiAgaWYgKFxuICAgIGUuY2FuY2VsYWJsZSAhPT0gZmFsc2UgJiZcbiAgICAoIWUudG91Y2hlcyB8fFxuICAgICAgcy5ibG9ja1RvdWNoU2Nyb2xsIHx8XG4gICAgICBzLnNlbGVjdGVkUGllY2UgfHxcbiAgICAgIHByZXZpb3VzbHlTZWxlY3RlZFBpZWNlIHx8XG4gICAgICBzdGlsbFNlbGVjdGVkIHx8XG4gICAgICBudW1iZXJJbkhhbmQocywgcGllY2UpID4gMCB8fFxuICAgICAgKHBvc2l0aW9uICYmIGhhbmRQaWVjZUNsb3NlVG8ocywgcG9zaXRpb24pKSlcbiAgKVxuICAgIGUucHJldmVudERlZmF1bHQoKTtcblxuICBpZiAoXG4gICAgZHJhZ2dlZEVsICYmXG4gICAgcG9zaXRpb24gJiZcbiAgICBzLnNlbGVjdGVkUGllY2UgJiZcbiAgICBzdGlsbFNlbGVjdGVkICYmXG4gICAgYm9hcmQuaXNEcmFnZ2FibGUocywgcGllY2UsIHRydWUpXG4gICkge1xuICAgIHMuZHJhZ2dhYmxlLmN1cnJlbnQgPSB7XG4gICAgICBwaWVjZTogcy5zZWxlY3RlZFBpZWNlLFxuICAgICAgcG9zOiBwb3NpdGlvbixcbiAgICAgIG9yaWdQb3M6IHBvc2l0aW9uLFxuICAgICAgdG91Y2gsXG4gICAgICBzdGFydGVkOiBzLmRyYWdnYWJsZS5hdXRvRGlzdGFuY2UgJiYgIXRvdWNoLFxuICAgICAgc3BhcmU6ICEhc3BhcmUsXG4gICAgICBvcmlnaW5UYXJnZXQ6IGUudGFyZ2V0LFxuICAgICAgZnJvbU91dHNpZGU6IHtcbiAgICAgICAgb3JpZ2luQm91bmRzOiAhc3BhcmVcbiAgICAgICAgICA/IHMuZG9tLmJvdW5kcy5oYW5kcy5waWVjZUJvdW5kcygpLmdldCh1dGlsLnBpZWNlTmFtZU9mKHBpZWNlKSlcbiAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgbGVmdE9yaWdpbjogZmFsc2UsXG4gICAgICAgIHByZXZpb3VzbHlTZWxlY3RlZFBpZWNlOiAhc3BhcmUgPyBwcmV2aW91c2x5U2VsZWN0ZWRQaWVjZSA6IHVuZGVmaW5lZCxcbiAgICAgIH0sXG4gICAgfTtcblxuICAgIGRyYWdnZWRFbC5zZ0NvbG9yID0gcGllY2UuY29sb3I7XG4gICAgZHJhZ2dlZEVsLnNnUm9sZSA9IHBpZWNlLnJvbGU7XG4gICAgZHJhZ2dlZEVsLmNsYXNzTmFtZSA9IGBkcmFnZ2luZyAke3V0aWwucGllY2VOYW1lT2YocGllY2UpfWA7XG4gICAgZHJhZ2dlZEVsLmNsYXNzTGlzdC50b2dnbGUoJ3RvdWNoJywgdG91Y2gpO1xuXG4gICAgcHJvY2Vzc0RyYWcocyk7XG4gIH0gZWxzZSB7XG4gICAgaWYgKGhhZFByZW1vdmUpIGJvYXJkLnVuc2V0UHJlbW92ZShzKTtcbiAgICBpZiAoaGFkUHJlZHJvcCkgYm9hcmQudW5zZXRQcmVkcm9wKHMpO1xuICB9XG4gIHMuZG9tLnJlZHJhdygpO1xufVxuXG5mdW5jdGlvbiBpc0RyYWdQaWVjZVZhbGlkKHM6IFN0YXRlLCBjdXI6IERyYWdDdXJyZW50KTogYm9vbGVhbiB7XG4gIGlmICghY3VyLmZyb21Cb2FyZCkgcmV0dXJuIGN1ci5zcGFyZSB8fCBudW1iZXJJbkhhbmQocywgY3VyLnBpZWNlKSA+IDA7XG4gIGNvbnN0IG9yaWdQaWVjZSA9IHMucGllY2VzLmdldChjdXIuZnJvbUJvYXJkLm9yaWcpO1xuICByZXR1cm4gISFvcmlnUGllY2UgJiYgdXRpbC5zYW1lUGllY2Uob3JpZ1BpZWNlLCBjdXIucGllY2UpO1xufVxuXG5mdW5jdGlvbiB0cnlTdGFydERyYWcoczogU3RhdGUsIGN1cjogRHJhZ0N1cnJlbnQsIHBvczogc2cuTnVtYmVyUGFpcik6IGJvb2xlYW4ge1xuICBpZiAoIWN1ci5zdGFydGVkICYmIHV0aWwuZGlzdGFuY2VTcShwb3MsIGN1ci5vcmlnUG9zKSA+PSBzLmRyYWdnYWJsZS5kaXN0YW5jZSAqKiAyKSByZXR1cm4gdHJ1ZTtcbiAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBwcm9jZXNzRHJhZyhzOiBTdGF0ZSk6IHZvaWQge1xuICByZXF1ZXN0QW5pbWF0aW9uRnJhbWUoKCkgPT4ge1xuICAgIGNvbnN0IGN1ciA9IHMuZHJhZ2dhYmxlLmN1cnJlbnQ7XG4gICAgY29uc3QgZHJhZ2dlZEVsID0gcy5kb20uZWxlbWVudHMuYm9hcmQ/LmRyYWdnZWQ7XG4gICAgY29uc3QgYm91bmRzID0gcy5kb20uYm91bmRzLmJvYXJkLmJvdW5kcygpO1xuICAgIGlmICghY3VyIHx8ICFkcmFnZ2VkRWwgfHwgIWJvdW5kcykgcmV0dXJuO1xuICAgIC8vIGNhbmNlbCBhbmltYXRpb25zIHdoaWxlIGRyYWdnaW5nXG4gICAgaWYgKGN1ci5mcm9tQm9hcmQ/Lm9yaWcgJiYgcy5hbmltYXRpb24uY3VycmVudD8ucGxhbi5hbmltcy5oYXMoY3VyLmZyb21Cb2FyZC5vcmlnKSlcbiAgICAgIHMuYW5pbWF0aW9uLmN1cnJlbnQgPSB1bmRlZmluZWQ7XG4gICAgLy8gaWYgbW92aW5nIHBpZWNlIGlzIGdvbmUsIGNhbmNlbFxuICAgIGlmICghaXNEcmFnUGllY2VWYWxpZChzLCBjdXIpKSBjYW5jZWwocyk7XG4gICAgZWxzZSB7XG4gICAgICBpZiAodHJ5U3RhcnREcmFnKHMsIGN1ciwgY3VyLnBvcykpIHtcbiAgICAgICAgY3VyLnN0YXJ0ZWQgPSB0cnVlO1xuICAgICAgICBzLmRvbS5yZWRyYXcoKTtcbiAgICAgIH1cbiAgICAgIGlmIChjdXIuc3RhcnRlZCkge1xuICAgICAgICB1dGlsLnRyYW5zbGF0ZUFicyhcbiAgICAgICAgICBkcmFnZ2VkRWwsXG4gICAgICAgICAgW1xuICAgICAgICAgICAgY3VyLnBvc1swXSAtIGJvdW5kcy5sZWZ0IC0gYm91bmRzLndpZHRoIC8gKHMuZGltZW5zaW9ucy5maWxlcyAqIDIpLFxuICAgICAgICAgICAgY3VyLnBvc1sxXSAtIGJvdW5kcy50b3AgLSBib3VuZHMuaGVpZ2h0IC8gKHMuZGltZW5zaW9ucy5yYW5rcyAqIDIpLFxuICAgICAgICAgIF0sXG4gICAgICAgICAgcy5zY2FsZURvd25QaWVjZXMgPyAwLjUgOiAxLFxuICAgICAgICApO1xuXG4gICAgICAgIGlmICghZHJhZ2dlZEVsLnNnRHJhZ2dpbmcpIHtcbiAgICAgICAgICBkcmFnZ2VkRWwuc2dEcmFnZ2luZyA9IHRydWU7XG4gICAgICAgICAgdXRpbC5zZXREaXNwbGF5KGRyYWdnZWRFbCwgdHJ1ZSk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgaG92ZXIgPSB1dGlsLmdldEtleUF0RG9tUG9zKFxuICAgICAgICAgIGN1ci5wb3MsXG4gICAgICAgICAgdXRpbC5zZW50ZVBvdihzLm9yaWVudGF0aW9uKSxcbiAgICAgICAgICBzLmRpbWVuc2lvbnMsXG4gICAgICAgICAgYm91bmRzLFxuICAgICAgICApO1xuXG4gICAgICAgIGlmIChjdXIuZnJvbUJvYXJkKVxuICAgICAgICAgIGN1ci5mcm9tQm9hcmQua2V5SGFzQ2hhbmdlZCA9IGN1ci5mcm9tQm9hcmQua2V5SGFzQ2hhbmdlZCB8fCBjdXIuZnJvbUJvYXJkLm9yaWcgIT09IGhvdmVyO1xuICAgICAgICBlbHNlIGlmIChjdXIuZnJvbU91dHNpZGUpXG4gICAgICAgICAgY3VyLmZyb21PdXRzaWRlLmxlZnRPcmlnaW4gPVxuICAgICAgICAgICAgY3VyLmZyb21PdXRzaWRlLmxlZnRPcmlnaW4gfHxcbiAgICAgICAgICAgICghIWN1ci5mcm9tT3V0c2lkZS5vcmlnaW5Cb3VuZHMgJiZcbiAgICAgICAgICAgICAgIXV0aWwuaXNJbnNpZGVSZWN0KGN1ci5mcm9tT3V0c2lkZS5vcmlnaW5Cb3VuZHMsIGN1ci5wb3MpKTtcblxuICAgICAgICAvLyBpZiB0aGUgaG92ZXJlZCBzcXVhcmUgY2hhbmdlZFxuICAgICAgICBpZiAoaG92ZXIgIT09IHMuaG92ZXJlZCkge1xuICAgICAgICAgIHVwZGF0ZUhvdmVyZWRTcXVhcmVzKHMsIGhvdmVyKTtcbiAgICAgICAgICBpZiAoY3VyLnRvdWNoICYmIHMuZG9tLmVsZW1lbnRzLmJvYXJkPy5zcXVhcmVPdmVyKSB7XG4gICAgICAgICAgICBpZiAoaG92ZXIgJiYgcy5kcmFnZ2FibGUuc2hvd1RvdWNoU3F1YXJlT3ZlcmxheSkge1xuICAgICAgICAgICAgICB1dGlsLnRyYW5zbGF0ZUFicyhcbiAgICAgICAgICAgICAgICBzLmRvbS5lbGVtZW50cy5ib2FyZC5zcXVhcmVPdmVyLFxuICAgICAgICAgICAgICAgIHV0aWwucG9zVG9UcmFuc2xhdGVBYnMocy5kaW1lbnNpb25zLCBib3VuZHMpKFxuICAgICAgICAgICAgICAgICAgdXRpbC5rZXkycG9zKGhvdmVyKSxcbiAgICAgICAgICAgICAgICAgIHV0aWwuc2VudGVQb3Yocy5vcmllbnRhdGlvbiksXG4gICAgICAgICAgICAgICAgKSxcbiAgICAgICAgICAgICAgICAxLFxuICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgICB1dGlsLnNldERpc3BsYXkocy5kb20uZWxlbWVudHMuYm9hcmQuc3F1YXJlT3ZlciwgdHJ1ZSk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICB1dGlsLnNldERpc3BsYXkocy5kb20uZWxlbWVudHMuYm9hcmQuc3F1YXJlT3ZlciwgZmFsc2UpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgICBwcm9jZXNzRHJhZyhzKTtcbiAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBtb3ZlKHM6IFN0YXRlLCBlOiBzZy5Nb3VjaEV2ZW50KTogdm9pZCB7XG4gIC8vIHN1cHBvcnQgb25lIGZpbmdlciB0b3VjaCBvbmx5XG4gIGlmIChzLmRyYWdnYWJsZS5jdXJyZW50ICYmICghZS50b3VjaGVzIHx8IGUudG91Y2hlcy5sZW5ndGggPCAyKSkge1xuICAgIGNvbnN0IHBvcyA9IHV0aWwuZXZlbnRQb3NpdGlvbihlKTtcbiAgICBpZiAocG9zKSBzLmRyYWdnYWJsZS5jdXJyZW50LnBvcyA9IHBvcztcbiAgfSBlbHNlIGlmIChcbiAgICAocy5zZWxlY3RlZCB8fCBzLnNlbGVjdGVkUGllY2UgfHwgcy5oaWdobGlnaHQuaG92ZXJlZCkgJiZcbiAgICAhcy5kcmFnZ2FibGUuY3VycmVudCAmJlxuICAgICghZS50b3VjaGVzIHx8IGUudG91Y2hlcy5sZW5ndGggPCAyKVxuICApIHtcbiAgICBjb25zdCBwb3MgPSB1dGlsLmV2ZW50UG9zaXRpb24oZSk7XG4gICAgY29uc3QgYm91bmRzID0gcy5kb20uYm91bmRzLmJvYXJkLmJvdW5kcygpO1xuICAgIGNvbnN0IGhvdmVyID1cbiAgICAgIHBvcyAmJiBib3VuZHMgJiYgdXRpbC5nZXRLZXlBdERvbVBvcyhwb3MsIHV0aWwuc2VudGVQb3Yocy5vcmllbnRhdGlvbiksIHMuZGltZW5zaW9ucywgYm91bmRzKTtcbiAgICBpZiAoaG92ZXIgIT09IHMuaG92ZXJlZCkgdXBkYXRlSG92ZXJlZFNxdWFyZXMocywgaG92ZXIpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBlbmQoczogU3RhdGUsIGU6IHNnLk1vdWNoRXZlbnQpOiB2b2lkIHtcbiAgY29uc3QgY3VyID0gcy5kcmFnZ2FibGUuY3VycmVudDtcbiAgaWYgKCFjdXIpIHJldHVybjtcbiAgLy8gY3JlYXRlIG5vIGNvcnJlc3BvbmRpbmcgbW91c2UgZXZlbnRcbiAgaWYgKGUudHlwZSA9PT0gJ3RvdWNoZW5kJyAmJiBlLmNhbmNlbGFibGUgIT09IGZhbHNlKSBlLnByZXZlbnREZWZhdWx0KCk7XG4gIC8vIFRoZSBvcmlnaW4gbWF5IGhhdmUgY2hhbmdlZCBzaW5jZSB0aGUgbGFzdCBhbmltYXRpb24gZnJhbWUuXG4gIGlmICghaXNEcmFnUGllY2VWYWxpZChzLCBjdXIpKSB7XG4gICAgY2FuY2VsKHMpO1xuICAgIHJldHVybjtcbiAgfVxuICAvLyBjb21wYXJpbmcgd2l0aCB0aGUgb3JpZ2luIHRhcmdldCBpcyBhbiBlYXN5IHdheSB0byB0ZXN0IHRoYXQgdGhlIGVuZCBldmVudFxuICAvLyBoYXMgdGhlIHNhbWUgdG91Y2ggb3JpZ2luXG4gIGlmIChlLnR5cGUgPT09ICd0b3VjaGVuZCcgJiYgY3VyLm9yaWdpblRhcmdldCAhPT0gZS50YXJnZXQgJiYgIWN1ci5mcm9tT3V0c2lkZSkge1xuICAgIHMuZHJhZ2dhYmxlLmN1cnJlbnQgPSB1bmRlZmluZWQ7XG4gICAgaWYgKHMuaG92ZXJlZCAmJiAhcy5oaWdobGlnaHQuaG92ZXJlZCkgdXBkYXRlSG92ZXJlZFNxdWFyZXMocywgdW5kZWZpbmVkKTtcbiAgICBzLmRvbS5yZWRyYXcoKTtcbiAgICByZXR1cm47XG4gIH1cbiAgYm9hcmQudW5zZXRQcmVtb3ZlKHMpO1xuICBib2FyZC51bnNldFByZWRyb3Aocyk7XG4gIC8vIHRvdWNoZW5kIGhhcyBubyBwb3NpdGlvbjsgc28gdXNlIHRoZSBsYXN0IHRvdWNobW92ZSBwb3NpdGlvbiBpbnN0ZWFkXG4gIGNvbnN0IGV2ZW50UG9zID0gdXRpbC5ldmVudFBvc2l0aW9uKGUpIHx8IGN1ci5wb3M7XG5cbiAgaWYgKHRyeVN0YXJ0RHJhZyhzLCBjdXIsIGV2ZW50UG9zKSkge1xuICAgIGN1ci5zdGFydGVkID0gdHJ1ZTtcbiAgfVxuXG4gIGNvbnN0IGJvdW5kcyA9IHMuZG9tLmJvdW5kcy5ib2FyZC5ib3VuZHMoKTtcbiAgY29uc3QgZGVzdCA9XG4gICAgYm91bmRzICYmIHV0aWwuZ2V0S2V5QXREb21Qb3MoZXZlbnRQb3MsIHV0aWwuc2VudGVQb3Yocy5vcmllbnRhdGlvbiksIHMuZGltZW5zaW9ucywgYm91bmRzKTtcbiAgY29uc3Qgb3JpZ2luSGFuZEJvdW5kcyA9XG4gICAgY3VyLmZyb21PdXRzaWRlICYmICFjdXIuc3BhcmVcbiAgICAgID8gcy5kb20uYm91bmRzLmhhbmRzLmJvdW5kcygpLmdldChjdXIucGllY2UuY29sb3IgPT09IHMub3JpZW50YXRpb24gPyAnYm90dG9tJyA6ICd0b3AnKSB8fFxuICAgICAgICBjdXIuZnJvbU91dHNpZGUub3JpZ2luQm91bmRzXG4gICAgICA6IHVuZGVmaW5lZDtcblxuICBpZiAoZGVzdCAmJiBjdXIuc3RhcnRlZCAmJiBjdXIuZnJvbUJvYXJkPy5vcmlnICE9PSBkZXN0KSB7XG4gICAgaWYgKGN1ci5mcm9tT3V0c2lkZSAmJiAhYm9hcmQucHJvbW90aW9uRGlhbG9nRHJvcChzLCBjdXIucGllY2UsIGRlc3QpKVxuICAgICAgYm9hcmQudXNlckRyb3AocywgY3VyLnBpZWNlLCBkZXN0KTtcbiAgICBlbHNlIGlmIChjdXIuZnJvbUJvYXJkICYmICFib2FyZC5wcm9tb3Rpb25EaWFsb2dNb3ZlKHMsIGN1ci5mcm9tQm9hcmQub3JpZywgZGVzdCkpXG4gICAgICBib2FyZC51c2VyTW92ZShzLCBjdXIuZnJvbUJvYXJkLm9yaWcsIGRlc3QpO1xuICB9IGVsc2UgaWYgKFxuICAgIHMuZHJhZ2dhYmxlLmRlbGV0ZU9uRHJvcE9mZiAmJlxuICAgIGN1ci5zdGFydGVkICYmXG4gICAgIWRlc3QgJiZcbiAgICAoIW9yaWdpbkhhbmRCb3VuZHMgfHwgIXV0aWwuaXNJbnNpZGVSZWN0KG9yaWdpbkhhbmRCb3VuZHMsIGV2ZW50UG9zKSlcbiAgKSB7XG4gICAgaWYgKGN1ci5mcm9tQm9hcmQpIHtcbiAgICAgIHMucGllY2VzLmRlbGV0ZShjdXIuZnJvbUJvYXJkLm9yaWcpO1xuICAgICAgYm9hcmQuY2xlYXJQcmVEZXN0cyhzKTtcbiAgICB9IGVsc2UgaWYgKGN1ci5mcm9tT3V0c2lkZSAmJiAhY3VyLnNwYXJlKSByZW1vdmVGcm9tSGFuZChzLCBjdXIucGllY2UpO1xuXG4gICAgaWYgKHMuZHJhZ2dhYmxlLmFkZFRvSGFuZE9uRHJvcE9mZikge1xuICAgICAgY29uc3QgaGFuZEJvdW5kcyA9IHMuZG9tLmJvdW5kcy5oYW5kcy5ib3VuZHMoKTtcbiAgICAgIGNvbnN0IGhhbmRCb3VuZHNUb3AgPSBoYW5kQm91bmRzLmdldCgndG9wJyk7XG4gICAgICBjb25zdCBoYW5kQm91bmRzQm90dG9tID0gaGFuZEJvdW5kcy5nZXQoJ2JvdHRvbScpO1xuICAgICAgaWYgKGhhbmRCb3VuZHNUb3AgJiYgdXRpbC5pc0luc2lkZVJlY3QoaGFuZEJvdW5kc1RvcCwgZXZlbnRQb3MpKVxuICAgICAgICBhZGRUb0hhbmQocywge1xuICAgICAgICAgIGNvbG9yOiB1dGlsLm9wcG9zaXRlKHMub3JpZW50YXRpb24pLFxuICAgICAgICAgIHJvbGU6IGN1ci5waWVjZS5yb2xlLFxuICAgICAgICB9KTtcbiAgICAgIGVsc2UgaWYgKGhhbmRCb3VuZHNCb3R0b20gJiYgdXRpbC5pc0luc2lkZVJlY3QoaGFuZEJvdW5kc0JvdHRvbSwgZXZlbnRQb3MpKVxuICAgICAgICBhZGRUb0hhbmQocywgeyBjb2xvcjogcy5vcmllbnRhdGlvbiwgcm9sZTogY3VyLnBpZWNlLnJvbGUgfSk7XG5cbiAgICAgIGJvYXJkLnVuc2VsZWN0KHMpO1xuICAgIH1cbiAgICB1dGlsLmNhbGxVc2VyRnVuY3Rpb24ocy5ldmVudHMuY2hhbmdlKTtcbiAgfVxuXG4gIGlmIChcbiAgICBjdXIuZnJvbUJvYXJkICYmXG4gICAgKGN1ci5mcm9tQm9hcmQub3JpZyA9PT0gY3VyLmZyb21Cb2FyZC5wcmV2aW91c2x5U2VsZWN0ZWQgfHwgY3VyLmZyb21Cb2FyZC5rZXlIYXNDaGFuZ2VkKSAmJlxuICAgIChjdXIuZnJvbUJvYXJkLm9yaWcgPT09IGRlc3QgfHwgIWRlc3QpXG4gICkge1xuICAgIHVuc2VsZWN0KHMsIGN1ciwgZGVzdCk7XG4gIH0gZWxzZSBpZiAoXG4gICAgKCFkZXN0ICYmIGN1ci5mcm9tT3V0c2lkZT8ubGVmdE9yaWdpbikgfHxcbiAgICAoY3VyLmZyb21PdXRzaWRlPy5vcmlnaW5Cb3VuZHMgJiZcbiAgICAgIHV0aWwuaXNJbnNpZGVSZWN0KGN1ci5mcm9tT3V0c2lkZS5vcmlnaW5Cb3VuZHMsIGN1ci5wb3MpICYmXG4gICAgICBjdXIuZnJvbU91dHNpZGUucHJldmlvdXNseVNlbGVjdGVkUGllY2UgJiZcbiAgICAgIHV0aWwuc2FtZVBpZWNlKGN1ci5mcm9tT3V0c2lkZS5wcmV2aW91c2x5U2VsZWN0ZWRQaWVjZSwgY3VyLnBpZWNlKSlcbiAgKSB7XG4gICAgdW5zZWxlY3QocywgY3VyLCBkZXN0KTtcbiAgfSBlbHNlIGlmICghcy5zZWxlY3RhYmxlLmVuYWJsZWQgJiYgIXMucHJvbW90aW9uLmN1cnJlbnQpIHtcbiAgICB1bnNlbGVjdChzLCBjdXIsIGRlc3QpO1xuICB9XG5cbiAgcy5kcmFnZ2FibGUuY3VycmVudCA9IHVuZGVmaW5lZDtcbiAgaWYgKCFzLmhpZ2hsaWdodC5ob3ZlcmVkICYmICFzLnByb21vdGlvbi5jdXJyZW50KSBzLmhvdmVyZWQgPSB1bmRlZmluZWQ7XG4gIHMuZG9tLnJlZHJhdygpO1xufVxuXG5mdW5jdGlvbiBoYW5kUGllY2VDbG9zZVRvKHM6IFN0YXRlLCBwb3M6IHNnLk51bWJlclBhaXIpOiBib29sZWFuIHtcbiAgZm9yIChjb25zdCBjb2xvciBvZiBjb2xvcnMpIHtcbiAgICBmb3IgKGNvbnN0IHJvbGUgb2Ygcy5oYW5kcy5yb2xlcykge1xuICAgICAgY29uc3QgcGllY2UgPSB7IGNvbG9yLCByb2xlIH07XG4gICAgICBjb25zdCByZWN0ID0gcy5kb20uYm91bmRzLmhhbmRzLnBpZWNlQm91bmRzKCkuZ2V0KHV0aWwucGllY2VOYW1lT2YocGllY2UpKTtcblxuICAgICAgaWYgKHJlY3QgJiYgdXRpbC5pc05lYXJSZWN0KHJlY3QsIHBvcywgcmVjdC53aWR0aCAvIDIpICYmIG51bWJlckluSGFuZChzLCBwaWVjZSkgPiAwKVxuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIHVuc2VsZWN0KHM6IFN0YXRlLCBjdXI6IERyYWdDdXJyZW50LCBkZXN0Pzogc2cuS2V5KTogdm9pZCB7XG4gIGlmIChjdXIuZnJvbUJvYXJkICYmIGN1ci5mcm9tQm9hcmQub3JpZyA9PT0gZGVzdClcbiAgICB1dGlsLmNhbGxVc2VyRnVuY3Rpb24ocy5ldmVudHMudW5zZWxlY3QsIGN1ci5mcm9tQm9hcmQub3JpZyk7XG4gIGVsc2UgaWYgKFxuICAgIGN1ci5mcm9tT3V0c2lkZT8ub3JpZ2luQm91bmRzICYmXG4gICAgdXRpbC5pc0luc2lkZVJlY3QoY3VyLmZyb21PdXRzaWRlLm9yaWdpbkJvdW5kcywgY3VyLnBvcylcbiAgKVxuICAgIHV0aWwuY2FsbFVzZXJGdW5jdGlvbihzLmV2ZW50cy5waWVjZVVuc2VsZWN0LCBjdXIucGllY2UpO1xuICBib2FyZC51bnNlbGVjdChzKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNhbmNlbChzOiBTdGF0ZSk6IHZvaWQge1xuICBpZiAocy5kcmFnZ2FibGUuY3VycmVudCkge1xuICAgIHMuZHJhZ2dhYmxlLmN1cnJlbnQgPSB1bmRlZmluZWQ7XG4gICAgaWYgKCFzLmhpZ2hsaWdodC5ob3ZlcmVkKSBzLmhvdmVyZWQgPSB1bmRlZmluZWQ7XG4gICAgYm9hcmQudW5zZWxlY3Qocyk7XG4gICAgcy5kb20ucmVkcmF3KCk7XG4gIH1cbn1cblxuLy8gc3VwcG9ydCBvbmUgZmluZ2VyIHRvdWNoIG9ubHkgb3IgbGVmdCBjbGlja1xuZXhwb3J0IGZ1bmN0aW9uIHVud2FudGVkRXZlbnQoZTogc2cuTW91Y2hFdmVudCk6IGJvb2xlYW4ge1xuICByZXR1cm4gKFxuICAgICFlLmlzVHJ1c3RlZCB8fFxuICAgIChlLmJ1dHRvbiAhPT0gdW5kZWZpbmVkICYmIGUuYnV0dG9uICE9PSAwKSB8fFxuICAgICghIWUudG91Y2hlcyAmJiBlLnRvdWNoZXMubGVuZ3RoID4gMSlcbiAgKTtcbn1cblxuZnVuY3Rpb24gdmFsaWREZXN0VG9Ib3ZlcihzOiBTdGF0ZSwga2V5OiBzZy5LZXkpOiBib29sZWFuIHtcbiAgcmV0dXJuIChcbiAgICAoISFzLnNlbGVjdGVkICYmIChib2FyZC5jYW5Nb3ZlKHMsIHMuc2VsZWN0ZWQsIGtleSkgfHwgYm9hcmQuY2FuUHJlbW92ZShzLCBzLnNlbGVjdGVkLCBrZXkpKSkgfHxcbiAgICAoISFzLnNlbGVjdGVkUGllY2UgJiZcbiAgICAgIChib2FyZC5jYW5Ecm9wKHMsIHMuc2VsZWN0ZWRQaWVjZSwga2V5KSB8fCBib2FyZC5jYW5QcmVkcm9wKHMsIHMuc2VsZWN0ZWRQaWVjZSwga2V5KSkpXG4gICk7XG59XG5cbmZ1bmN0aW9uIHVwZGF0ZUhvdmVyZWRTcXVhcmVzKHM6IFN0YXRlLCBrZXk6IHNnLktleSB8IHVuZGVmaW5lZCk6IHZvaWQge1xuICBjb25zdCBzcWF1cmVFbHMgPSBzLmRvbS5lbGVtZW50cy5ib2FyZD8uc3F1YXJlcy5jaGlsZHJlbjtcbiAgaWYgKCFzcWF1cmVFbHMgfHwgcy5wcm9tb3Rpb24uY3VycmVudCkgcmV0dXJuO1xuXG4gIGNvbnN0IHByZXZIb3ZlciA9IHMuaG92ZXJlZDtcbiAgaWYgKHMuaGlnaGxpZ2h0LmhvdmVyZWQgfHwgKGtleSAmJiB2YWxpZERlc3RUb0hvdmVyKHMsIGtleSkpKSBzLmhvdmVyZWQgPSBrZXk7XG4gIGVsc2Ugcy5ob3ZlcmVkID0gdW5kZWZpbmVkO1xuXG4gIGNvbnN0IGFzU2VudGUgPSB1dGlsLnNlbnRlUG92KHMub3JpZW50YXRpb24pO1xuICBjb25zdCBjdXJJbmRleCA9IHMuaG92ZXJlZCAmJiB1dGlsLmRvbVNxdWFyZUluZGV4T2ZLZXkocy5ob3ZlcmVkLCBhc1NlbnRlLCBzLmRpbWVuc2lvbnMpO1xuICBjb25zdCBjdXJIb3ZlckVsID0gY3VySW5kZXggIT09IHVuZGVmaW5lZCAmJiBzcWF1cmVFbHNbY3VySW5kZXhdO1xuICBpZiAoY3VySG92ZXJFbCkgY3VySG92ZXJFbC5jbGFzc0xpc3QuYWRkKCdob3ZlcicpO1xuXG4gIGNvbnN0IHByZXZJbmRleCA9IHByZXZIb3ZlciAmJiB1dGlsLmRvbVNxdWFyZUluZGV4T2ZLZXkocHJldkhvdmVyLCBhc1NlbnRlLCBzLmRpbWVuc2lvbnMpO1xuICBjb25zdCBwcmV2SG92ZXJFbCA9IHByZXZJbmRleCAhPT0gdW5kZWZpbmVkICYmIHNxYXVyZUVsc1twcmV2SW5kZXhdO1xuICBpZiAocHJldkhvdmVyRWwpIHByZXZIb3ZlckVsLmNsYXNzTGlzdC5yZW1vdmUoJ2hvdmVyJyk7XG59XG4iLCAiaW1wb3J0IHsgYW5pbSB9IGZyb20gJy4vYW5pbS5qcyc7XG5pbXBvcnQgeyB1bnNlbGVjdCwgdXNlckRyb3AsIHVzZXJNb3ZlIH0gZnJvbSAnLi9ib2FyZC5qcyc7XG5pbXBvcnQgdHlwZSB7IFN0YXRlIH0gZnJvbSAnLi9zdGF0ZS5qcyc7XG5pbXBvcnQgdHlwZSB7IFBpZWNlIH0gZnJvbSAnLi90eXBlcy5qcyc7XG5pbXBvcnQgeyBjYWxsVXNlckZ1bmN0aW9uLCBzYW1lUGllY2UgfSBmcm9tICcuL3V0aWwuanMnO1xuXG4vLyBCb3RoIHBvaW50ZXIgYW5kIGtleWJvYXJkIGNob2ljZXMgZmluaXNoIHRoZSBzYW1lIHBlbmRpbmcgbW92ZSBvciBkcm9wLlxuZXhwb3J0IGZ1bmN0aW9uIGNob29zZVByb21vdGlvbihzOiBTdGF0ZSwgcGllY2U/OiBQaWVjZSk6IHZvaWQge1xuICBjb25zdCBjdXIgPSBzLnByb21vdGlvbi5jdXJyZW50O1xuICBpZiAocGllY2UgJiYgY3VyKSB7XG4gICAgcy5wcm9tb3Rpb24uY3VycmVudCA9IHMuaG92ZXJlZCA9IHVuZGVmaW5lZDtcbiAgICBjb25zdCBwcm9tID0gIXNhbWVQaWVjZShjdXIucGllY2UsIHBpZWNlKTtcbiAgICBjb25zdCB0dXJuID0gcy50dXJuQ29sb3I7XG4gICAgY29uc3QgcGxheSA9IChzOiBTdGF0ZSkgPT4ge1xuICAgICAgaWYgKHMuc2VsZWN0ZWQpIHVzZXJNb3ZlKHMsIHMuc2VsZWN0ZWQsIGN1ci5rZXksIHByb20pO1xuICAgICAgZWxzZSBpZiAocy5zZWxlY3RlZFBpZWNlKSB1c2VyRHJvcChzLCBzLnNlbGVjdGVkUGllY2UsIGN1ci5rZXksIHByb20pO1xuICAgIH07XG4gICAgaWYgKGN1ci5kcmFnZ2VkIHx8ICh0dXJuICE9PSBzLmFjdGl2ZUNvbG9yICYmIHMuYWN0aXZlQ29sb3IgIT09ICdib3RoJykpIHBsYXkocyk7XG4gICAgZWxzZSB7XG4gICAgICBjYWxsVXNlckZ1bmN0aW9uKHMuZXZlbnRzLnNlbGVjdCwgY3VyLmtleSk7XG4gICAgICBhbmltKHBsYXksIHMpO1xuICAgIH1cblxuICAgIC8vIEFuIGltbWVkaWF0ZSBtb3ZlIG9yIGRyb3AgYWR2YW5jZXMgdGhlIHR1cm4uIFF1ZXVpbmcgb25lIGRvZXMgbm90LlxuICAgIGlmIChzLnR1cm5Db2xvciAhPT0gdHVybikgY2FsbFVzZXJGdW5jdGlvbihzLnByb21vdGlvbi5ldmVudHMuYWZ0ZXIsIHBpZWNlKTtcbiAgICBlbHNlIGNhbGxVc2VyRnVuY3Rpb24ocy5wcm9tb3Rpb24uZXZlbnRzLmNhbmNlbCk7XG4gIH0gZWxzZSBpZiAoY3VyKSB1bnNlbGVjdChzKTtcbiAgcy5kb20ucmVkcmF3KCk7XG59XG4iLCAiaW1wb3J0IHsgYW5pbSB9IGZyb20gJy4vYW5pbS5qcyc7XG5pbXBvcnQgKiBhcyBib2FyZCBmcm9tICcuL2JvYXJkLmpzJztcbmltcG9ydCB7IGNhbmNlbCBhcyBjYW5jZWxEcmFnIH0gZnJvbSAnLi9kcmFnLmpzJztcbmltcG9ydCB7IGNhbmNlbCBhcyBjYW5jZWxEcmF3IH0gZnJvbSAnLi9kcmF3LmpzJztcbmltcG9ydCB7IHJlbW92ZUZyb21IYW5kIH0gZnJvbSAnLi9oYW5kcy5qcyc7XG5pbXBvcnQgeyBjaG9vc2VQcm9tb3Rpb24gfSBmcm9tICcuL3Byb21vdGlvbi5qcyc7XG5pbXBvcnQgdHlwZSB7IFN0YXRlIH0gZnJvbSAnLi9zdGF0ZS5qcyc7XG5pbXBvcnQgdHlwZSAqIGFzIHNnIGZyb20gJy4vdHlwZXMuanMnO1xuaW1wb3J0IHtcbiAgY2FsbFVzZXJGdW5jdGlvbixcbiAgY29tcHV0ZVNxdWFyZUNlbnRlcixcbiAgZGlzdGFuY2VTcSxcbiAgaXNLZXksXG4gIGtleTJwb3MsXG4gIG9wcG9zaXRlLFxuICBwYXJzZVBpZWNlTmFtZSxcbiAgcGllY2VOYW1lT2YsXG4gIHBvczJrZXksXG4gIHNhbWVQaWVjZSxcbiAgc2VudGVQb3YsXG59IGZyb20gJy4vdXRpbC5qcyc7XG5cbnR5cGUgQ3Vyc29yID0gc2cuS2V5IHwgc2cuUGllY2U7XG5pbnRlcmZhY2UgVGFyZ2V0IHtcbiAgY3Vyc29yOiBDdXJzb3I7XG4gIGNlbnRlcjogc2cuUG9zO1xufVxuXG5jb25zdCBkaXJlY3Rpb25zOiBSZWNvcmQ8c3RyaW5nLCBzZy5Qb3M+ID0ge1xuICBBcnJvd0xlZnQ6IFstMSwgMF0sXG4gIEFycm93UmlnaHQ6IFsxLCAwXSxcbiAgQXJyb3dVcDogWzAsIC0xXSxcbiAgQXJyb3dEb3duOiBbMCwgMV0sXG59O1xuXG5jb25zdCBkZWZhdWx0QXJpYUxhYmVsID1cbiAgJ1Nob2dpIGJvYXJkLiBVc2UgYXJyb3cga2V5cyB0byBuYXZpZ2F0ZSwgRW50ZXIgdG8gc2VsZWN0LCBFc2NhcGUgdG8gY2FuY2VsLic7XG5jb25zdCBrZXlib2FyZEF0dHJpYnV0ZXMgPSBuZXcgV2Vha01hcDxcbiAgSFRNTEVsZW1lbnQsXG4gIHsgb3JpZ2luYWxBdHRyaWJ1dGVzOiBNYXA8c3RyaW5nLCBzdHJpbmcgfCBudWxsPjsgYXJpYUxhYmVsOiBzdHJpbmcgfVxuPigpO1xuXG5leHBvcnQgZnVuY3Rpb24gZm9jdXNCb2FyZChzOiBTdGF0ZSk6IHZvaWQge1xuICBpZiAocy5rZXlib2FyZC5lbmFibGVkICYmICFzLnZpZXdPbmx5ICYmICFzLmRvbS5kZXN0cm95ZWQpXG4gICAgcy5kb20uZWxlbWVudHMuYm9hcmQ/LmJvYXJkLmZvY3VzKHsgcHJldmVudFNjcm9sbDogdHJ1ZSB9KTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGJpbmRLZXlib2FyZChzOiBTdGF0ZSwgZWw6IEhUTUxFbGVtZW50KTogc2cuVW5iaW5kIHtcbiAgY29uc3QgZm9jdXMgPSAoKSA9PiBmb2N1c0JvYXJkKHMpO1xuICBjb25zdCByZWRyYXcgPSAoKSA9PiB7XG4gICAgaWYgKHMua2V5Ym9hcmQuZW5hYmxlZCkgcy5kb20ucmVkcmF3KCk7XG4gIH07XG4gIGNvbnN0IGtleWRvd24gPSAoZXZlbnQ6IEtleWJvYXJkRXZlbnQpID0+IHtcbiAgICBpZiAoXG4gICAgICAhcy5rZXlib2FyZC5lbmFibGVkIHx8XG4gICAgICBzLnZpZXdPbmx5IHx8XG4gICAgICBzLmRvbS5kZXN0cm95ZWQgfHxcbiAgICAgIGRvY3VtZW50LmFjdGl2ZUVsZW1lbnQgIT09IGVsIHx8XG4gICAgICBldmVudC50YXJnZXQgIT09IGVsIHx8XG4gICAgICBldmVudC5kZWZhdWx0UHJldmVudGVkIHx8XG4gICAgICBldmVudC5pc0NvbXBvc2luZyB8fFxuICAgICAgZXZlbnQuYWx0S2V5IHx8XG4gICAgICBldmVudC5jdHJsS2V5IHx8XG4gICAgICBldmVudC5tZXRhS2V5IHx8XG4gICAgICBldmVudC5zaGlmdEtleVxuICAgIClcbiAgICAgIHJldHVybjtcbiAgICBjb25zdCBkaXJlY3Rpb24gPSBkaXJlY3Rpb25zW2V2ZW50LmtleV07XG4gICAgaWYgKCFkaXJlY3Rpb24gJiYgZXZlbnQua2V5ICE9PSAnRW50ZXInICYmIGV2ZW50LmtleSAhPT0gJ0VzY2FwZScpIHJldHVybjtcbiAgICBpZiAoKHMuZHJhZ2dhYmxlLmN1cnJlbnQgfHwgcy5kcmF3YWJsZS5jdXJyZW50KSAmJiBldmVudC5rZXkgIT09ICdFc2NhcGUnKSByZXR1cm47XG5cbiAgICBldmVudC5wcmV2ZW50RGVmYXVsdCgpO1xuICAgIGV2ZW50LnN0b3BQcm9wYWdhdGlvbigpO1xuICAgIC8vIEhvbGRpbmcgRW50ZXIgbXVzdCBub3Qgc2VsZWN0IGFuZCB0aGVuIGltbWVkaWF0ZWx5IGNvbmZpcm0gYSBwcm9tb3Rpb24uXG4gICAgaWYgKGV2ZW50LnJlcGVhdCAmJiAhZGlyZWN0aW9uKSByZXR1cm47XG5cbiAgICBpZiAoZXZlbnQua2V5ID09PSAnRXNjYXBlJykge1xuICAgICAgY29uc3QgaGFzU2VsZWN0aW9uID0gISEoXG4gICAgICAgIHMuc2VsZWN0ZWQgfHxcbiAgICAgICAgcy5zZWxlY3RlZFBpZWNlIHx8XG4gICAgICAgIHMucHJvbW90aW9uLmN1cnJlbnQgfHxcbiAgICAgICAgcy5kcmFnZ2FibGUuY3VycmVudCB8fFxuICAgICAgICBzLmRyYXdhYmxlLmN1cnJlbnRcbiAgICAgICk7XG4gICAgICBjYW5jZWxEcmFnKHMpO1xuICAgICAgY2FuY2VsRHJhdyhzKTtcbiAgICAgIGJvYXJkLmNhbmNlbE1vdmVPckRyb3Aocyk7XG4gICAgICBpZiAoIWhhc1NlbGVjdGlvbikgZWwuYmx1cigpO1xuICAgIH0gZWxzZSBpZiAocy5wcm9tb3Rpb24uY3VycmVudCkge1xuICAgICAgY29uc3QgY3VyID0gcy5wcm9tb3Rpb24uY3VycmVudDtcbiAgICAgIGlmIChkaXJlY3Rpb24pIGN1ci5rZXlib2FyZENob2ljZSA9ICEoY3VyLmtleWJvYXJkQ2hvaWNlID8/IHRydWUpO1xuICAgICAgZWxzZSBjaG9vc2VQcm9tb3Rpb24ocywgKGN1ci5rZXlib2FyZENob2ljZSA/PyB0cnVlKSA/IGN1ci5wcm9tb3RlZFBpZWNlIDogY3VyLnBpZWNlKTtcbiAgICB9IGVsc2Uge1xuICAgICAgY29uc3QgY3Vyc29yID0gY3VycmVudEN1cnNvcihzKTtcbiAgICAgIGlmIChkaXJlY3Rpb24pIG1vdmVDdXJzb3IocywgY3Vyc29yLCBkaXJlY3Rpb24pO1xuICAgICAgZWxzZSBhY3RpdmF0ZShzLCBjdXJzb3IpO1xuICAgIH1cbiAgICBzLmRvbS5yZWRyYXcoKTtcbiAgfTtcblxuICBlbC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJywga2V5ZG93bik7XG4gIGVsLmFkZEV2ZW50TGlzdGVuZXIoJ21vdXNlZG93bicsIGZvY3VzLCB0cnVlKTtcbiAgZWwuYWRkRXZlbnRMaXN0ZW5lcignZm9jdXMnLCByZWRyYXcpO1xuICBlbC5hZGRFdmVudExpc3RlbmVyKCdibHVyJywgcmVkcmF3KTtcbiAgcmV0dXJuICgpID0+IHtcbiAgICBlbC5yZW1vdmVFdmVudExpc3RlbmVyKCdrZXlkb3duJywga2V5ZG93bik7XG4gICAgZWwucmVtb3ZlRXZlbnRMaXN0ZW5lcignbW91c2Vkb3duJywgZm9jdXMsIHRydWUpO1xuICAgIGVsLnJlbW92ZUV2ZW50TGlzdGVuZXIoJ2ZvY3VzJywgcmVkcmF3KTtcbiAgICBlbC5yZW1vdmVFdmVudExpc3RlbmVyKCdibHVyJywgcmVkcmF3KTtcbiAgICBzLmtleWJvYXJkLmZvY3VzZWQgPSBmYWxzZTtcbiAgfTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHN5bmNLZXlib2FyZFN0YXRlKHM6IFN0YXRlLCBlbGVtZW50czogc2cuQm9hcmRFbGVtZW50cyk6IHZvaWQge1xuICBjb25zdCBlbmFibGVkID0gcy5rZXlib2FyZC5lbmFibGVkICYmICFzLnZpZXdPbmx5O1xuICBpZiAoZW5hYmxlZCkgY3VycmVudEN1cnNvcihzKTtcbiAgcy5rZXlib2FyZC5mb2N1c2VkID0gZW5hYmxlZCAmJiBkb2N1bWVudC5hY3RpdmVFbGVtZW50ID09PSBlbGVtZW50cy5ib2FyZDtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlbmRlcktleWJvYXJkKHM6IFN0YXRlLCBlbGVtZW50czogc2cuQm9hcmRFbGVtZW50cyk6IHZvaWQge1xuICBjb25zdCBlbmFibGVkID0gcy5rZXlib2FyZC5lbmFibGVkICYmICFzLnZpZXdPbmx5O1xuICBjb25zdCBlbCA9IGVsZW1lbnRzLmJvYXJkO1xuICBjb25zdCBwcmV2aW91cyA9IGtleWJvYXJkQXR0cmlidXRlcy5nZXQoZWwpO1xuICBpZiAoZW5hYmxlZCkge1xuICAgIGNvbnN0IGFyaWFMYWJlbCA9IHMua2V5Ym9hcmQuYXJpYUxhYmVsID8/IGRlZmF1bHRBcmlhTGFiZWw7XG4gICAgaWYgKCFwcmV2aW91cykge1xuICAgICAgY29uc3QgYXR0cmlidXRlcyA9IG5ldyBNYXAoW1xuICAgICAgICBbJ3RhYmluZGV4JywgJzAnXSxcbiAgICAgICAgWydyb2xlJywgJ2dyb3VwJ10sXG4gICAgICAgIFsnYXJpYS1sYWJlbCcsIGFyaWFMYWJlbF0sXG4gICAgICBdKTtcbiAgICAgIGNvbnN0IG9yaWdpbmFsQXR0cmlidXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBzdHJpbmcgfCBudWxsPigpO1xuICAgICAgZm9yIChjb25zdCBbbmFtZSwgdmFsdWVdIG9mIGF0dHJpYnV0ZXMpIHtcbiAgICAgICAgb3JpZ2luYWxBdHRyaWJ1dGVzLnNldChuYW1lLCBlbC5nZXRBdHRyaWJ1dGUobmFtZSkpO1xuICAgICAgICBlbC5zZXRBdHRyaWJ1dGUobmFtZSwgdmFsdWUpO1xuICAgICAgfVxuICAgICAga2V5Ym9hcmRBdHRyaWJ1dGVzLnNldChlbCwgeyBvcmlnaW5hbEF0dHJpYnV0ZXMsIGFyaWFMYWJlbCB9KTtcbiAgICB9IGVsc2UgaWYgKHByZXZpb3VzLmFyaWFMYWJlbCAhPT0gYXJpYUxhYmVsKSB7XG4gICAgICBlbC5zZXRBdHRyaWJ1dGUoJ2FyaWEtbGFiZWwnLCBhcmlhTGFiZWwpO1xuICAgICAgcHJldmlvdXMuYXJpYUxhYmVsID0gYXJpYUxhYmVsO1xuICAgIH1cbiAgfSBlbHNlIGlmIChwcmV2aW91cykge1xuICAgIGZvciAoY29uc3QgW25hbWUsIHZhbHVlXSBvZiBwcmV2aW91cy5vcmlnaW5hbEF0dHJpYnV0ZXMpIHtcbiAgICAgIGlmICh2YWx1ZSA9PT0gbnVsbCkgZWwucmVtb3ZlQXR0cmlidXRlKG5hbWUpO1xuICAgICAgZWxzZSBlbC5zZXRBdHRyaWJ1dGUobmFtZSwgdmFsdWUpO1xuICAgIH1cbiAgICBrZXlib2FyZEF0dHJpYnV0ZXMuZGVsZXRlKGVsKTtcbiAgfVxuICBpZiAoIWVuYWJsZWQgJiYgIXByZXZpb3VzKSByZXR1cm47XG5cbiAgY29uc3QgY2hvaWNlcyA9IGVsZW1lbnRzLnByb21vdGlvbj8ucXVlcnlTZWxlY3RvckFsbCgncGllY2UnKTtcbiAgY2hvaWNlcz8uZm9yRWFjaCgocGllY2UsIGluZGV4KSA9PiB7XG4gICAgcGllY2UuY2xhc3NMaXN0LnRvZ2dsZShcbiAgICAgICdrZXlib2FyZC1jdXJzb3InLFxuICAgICAgZW5hYmxlZCAmJlxuICAgICAgICAhIXMucHJvbW90aW9uLmN1cnJlbnQgJiZcbiAgICAgICAgaW5kZXggPT09ICgocy5wcm9tb3Rpb24uY3VycmVudC5rZXlib2FyZENob2ljZSA/PyB0cnVlKSA/IDAgOiAxKSxcbiAgICApO1xuICAgIHBpZWNlLmNsYXNzTGlzdC50b2dnbGUoJ2tleWJvYXJkLWZvY3VzZWQnLCBzLmtleWJvYXJkLmZvY3VzZWQpO1xuICB9KTtcbn1cblxuZnVuY3Rpb24gY3VycmVudEN1cnNvcihzOiBTdGF0ZSk6IEN1cnNvciB7XG4gIGNvbnN0IGN1ciA9IHMua2V5Ym9hcmQuY3VycmVudDtcbiAgaWYgKGlzS2V5KGN1cikpIHtcbiAgICBjb25zdCBbZmlsZSwgcmFua10gPSBrZXkycG9zKGN1cik7XG4gICAgaWYgKGZpbGUgPj0gMCAmJiBmaWxlIDwgcy5kaW1lbnNpb25zLmZpbGVzICYmIHJhbmsgPj0gMCAmJiByYW5rIDwgcy5kaW1lbnNpb25zLnJhbmtzKVxuICAgICAgcmV0dXJuIGN1cjtcbiAgfSBlbHNlIGlmIChcbiAgICBjdXIgJiZcbiAgICBzLmhhbmRzLnJvbGVzLmluY2x1ZGVzKGN1ci5yb2xlKSAmJlxuICAgIGhhbmRUYXJnZXRzKHMsIGN1ci5jb2xvcikuc29tZShcbiAgICAgICh0YXJnZXQpID0+ICFpc0tleSh0YXJnZXQuY3Vyc29yKSAmJiB0YXJnZXQuY3Vyc29yLnJvbGUgPT09IGN1ci5yb2xlLFxuICAgIClcbiAgKVxuICAgIHJldHVybiBjdXI7XG4gIHMua2V5Ym9hcmQuY3VycmVudCA9IHBvczJrZXkoW1xuICAgIE1hdGguZmxvb3Iocy5kaW1lbnNpb25zLmZpbGVzIC8gMiksXG4gICAgTWF0aC5mbG9vcihzLmRpbWVuc2lvbnMucmFua3MgLyAyKSxcbiAgXSk7XG4gIHJldHVybiBzLmtleWJvYXJkLmN1cnJlbnQ7XG59XG5cbmZ1bmN0aW9uIHNjcmVlblBvcyhzOiBTdGF0ZSwga2V5OiBzZy5LZXkpOiBzZy5Qb3Mge1xuICBjb25zdCBbZmlsZSwgcmFua10gPSBrZXkycG9zKGtleSk7XG4gIHJldHVybiBzZW50ZVBvdihzLm9yaWVudGF0aW9uKVxuICAgID8gW3MuZGltZW5zaW9ucy5maWxlcyAtIDEgLSBmaWxlLCByYW5rXVxuICAgIDogW2ZpbGUsIHMuZGltZW5zaW9ucy5yYW5rcyAtIDEgLSByYW5rXTtcbn1cblxuZnVuY3Rpb24gc2NyZWVuS2V5KHM6IFN0YXRlLCBbeCwgeV06IHNnLlBvcyk6IHNnLktleSB7XG4gIHJldHVybiBwb3Mya2V5KFxuICAgIHNlbnRlUG92KHMub3JpZW50YXRpb24pID8gW3MuZGltZW5zaW9ucy5maWxlcyAtIDEgLSB4LCB5XSA6IFt4LCBzLmRpbWVuc2lvbnMucmFua3MgLSAxIC0geV0sXG4gICk7XG59XG5cbmZ1bmN0aW9uIGNlbnRlcihyZWN0OiBET01SZWN0KTogc2cuUG9zIHtcbiAgcmV0dXJuIFtyZWN0LmxlZnQgKyByZWN0LndpZHRoIC8gMiwgcmVjdC50b3AgKyByZWN0LmhlaWdodCAvIDJdO1xufVxuXG5mdW5jdGlvbiBoYW5kVGFyZ2V0cyhzOiBTdGF0ZSwgY29sb3I6IHNnLkNvbG9yKTogVGFyZ2V0W10ge1xuICBjb25zdCBoYW5kID0gcy5kb20uZWxlbWVudHMuaGFuZHM/Lltjb2xvciA9PT0gcy5vcmllbnRhdGlvbiA/ICdib3R0b20nIDogJ3RvcCddO1xuICBpZiAoIWhhbmQgfHwgZ2V0Q29tcHV0ZWRTdHlsZShoYW5kKS52aXNpYmlsaXR5ID09PSAnaGlkZGVuJykgcmV0dXJuIFtdO1xuICBjb25zdCB0YXJnZXRzOiBUYXJnZXRbXSA9IFtdO1xuICBmb3IgKGNvbnN0IFtuYW1lLCBib3VuZHNdIG9mIHMuZG9tLmJvdW5kcy5oYW5kcy5waWVjZUJvdW5kcygpKSB7XG4gICAgY29uc3QgcGllY2UgPSBwYXJzZVBpZWNlTmFtZShuYW1lKTtcbiAgICAvLyBJbmNsdWRlIGVtcHR5IHNsb3RzOyBzZWxlY3Rpb24gc3RpbGwgdXNlcyB0aGUgZXhpc3RpbmcgaGFuZCByZXN0cmljdGlvbnMuXG4gICAgaWYgKHBpZWNlLmNvbG9yID09PSBjb2xvciAmJiBib3VuZHMud2lkdGggPiAwICYmIGJvdW5kcy5oZWlnaHQgPiAwKVxuICAgICAgdGFyZ2V0cy5wdXNoKHsgY3Vyc29yOiBwaWVjZSwgY2VudGVyOiBjZW50ZXIoYm91bmRzKSB9KTtcbiAgfVxuICByZXR1cm4gdGFyZ2V0cztcbn1cblxuZnVuY3Rpb24gbmVhcmVzdCh0YXJnZXRzOiBUYXJnZXRbXSwgb3JpZ2luOiBzZy5Qb3MpOiBUYXJnZXQgfCB1bmRlZmluZWQge1xuICByZXR1cm4gdGFyZ2V0cy5yZWR1Y2U8VGFyZ2V0IHwgdW5kZWZpbmVkPihcbiAgICAoYmVzdCwgdGFyZ2V0KSA9PlxuICAgICAgIWJlc3QgfHwgZGlzdGFuY2VTcSh0YXJnZXQuY2VudGVyLCBvcmlnaW4pIDwgZGlzdGFuY2VTcShiZXN0LmNlbnRlciwgb3JpZ2luKSA/IHRhcmdldCA6IGJlc3QsXG4gICAgdW5kZWZpbmVkLFxuICApO1xufVxuXG5mdW5jdGlvbiBiZXlvbmQocmVjdDogRE9NUmVjdCwgYm91bmRzOiBET01SZWN0LCBbZHgsIGR5XTogc2cuUG9zKTogYm9vbGVhbiB7XG4gIHJldHVybiBkeCA8IDBcbiAgICA/IHJlY3QucmlnaHQgPD0gYm91bmRzLmxlZnQgKyAxXG4gICAgOiBkeCA+IDBcbiAgICAgID8gcmVjdC5sZWZ0ID49IGJvdW5kcy5yaWdodCAtIDFcbiAgICAgIDogZHkgPCAwXG4gICAgICAgID8gcmVjdC5ib3R0b20gPD0gYm91bmRzLnRvcCArIDFcbiAgICAgICAgOiByZWN0LnRvcCA+PSBib3VuZHMuYm90dG9tIC0gMTtcbn1cblxuZnVuY3Rpb24gbW92ZUN1cnNvcihzOiBTdGF0ZSwgY3Vyc29yOiBDdXJzb3IsIGRpcmVjdGlvbjogc2cuUG9zKTogdm9pZCB7XG4gIGNvbnN0IGJvdW5kcyA9IHMuZG9tLmJvdW5kcy5ib2FyZC5ib3VuZHMoKTtcbiAgaWYgKCFib3VuZHMgfHwgIWJvdW5kcy53aWR0aCB8fCAhYm91bmRzLmhlaWdodCkgcmV0dXJuO1xuICBpZiAoaXNLZXkoY3Vyc29yKSkge1xuICAgIGNvbnN0IFt4LCB5XSA9IHNjcmVlblBvcyhzLCBjdXJzb3IpO1xuICAgIGNvbnN0IG5leHQ6IHNnLlBvcyA9IFt4ICsgZGlyZWN0aW9uWzBdLCB5ICsgZGlyZWN0aW9uWzFdXTtcbiAgICBpZiAoXG4gICAgICBuZXh0WzBdID49IDAgJiZcbiAgICAgIG5leHRbMF0gPCBzLmRpbWVuc2lvbnMuZmlsZXMgJiZcbiAgICAgIG5leHRbMV0gPj0gMCAmJlxuICAgICAgbmV4dFsxXSA8IHMuZGltZW5zaW9ucy5yYW5rc1xuICAgICkge1xuICAgICAgcy5rZXlib2FyZC5jdXJyZW50ID0gc2NyZWVuS2V5KHMsIG5leHQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICBjb25zdCB0YXJnZXRzOiBUYXJnZXRbXSA9IFtdO1xuICAgIGZvciAoY29uc3QgW3Nsb3QsIHJlY3RdIG9mIHMuZG9tLmJvdW5kcy5oYW5kcy5ib3VuZHMoKSkge1xuICAgICAgaWYgKGJleW9uZChyZWN0LCBib3VuZHMsIGRpcmVjdGlvbikpXG4gICAgICAgIHRhcmdldHMucHVzaChcbiAgICAgICAgICAuLi5oYW5kVGFyZ2V0cyhzLCBzbG90ID09PSAnYm90dG9tJyA/IHMub3JpZW50YXRpb24gOiBvcHBvc2l0ZShzLm9yaWVudGF0aW9uKSksXG4gICAgICAgICk7XG4gICAgfVxuICAgIGNvbnN0IG9yaWdpbiA9IGNvbXB1dGVTcXVhcmVDZW50ZXIoY3Vyc29yLCBzZW50ZVBvdihzLm9yaWVudGF0aW9uKSwgcy5kaW1lbnNpb25zLCBib3VuZHMpO1xuICAgIHMua2V5Ym9hcmQuY3VycmVudCA9IG5lYXJlc3QodGFyZ2V0cywgb3JpZ2luKT8uY3Vyc29yID8/IGN1cnNvcjtcbiAgfSBlbHNlIHtcbiAgICBjb25zdCByZWN0ID0gcy5kb20uYm91bmRzLmhhbmRzLnBpZWNlQm91bmRzKCkuZ2V0KHBpZWNlTmFtZU9mKGN1cnNvcikpO1xuICAgIGlmICghcmVjdCB8fCAhcmVjdC53aWR0aCB8fCAhcmVjdC5oZWlnaHQpIHtcbiAgICAgIHMua2V5Ym9hcmQuY3VycmVudCA9IHVuZGVmaW5lZDtcbiAgICAgIGN1cnJlbnRDdXJzb3Iocyk7XG4gICAgICByZXR1cm47XG4gICAgfVxuICAgIGNvbnN0IG9yaWdpbiA9IGNlbnRlcihyZWN0KTtcbiAgICBjb25zdCBbZHgsIGR5XSA9IGRpcmVjdGlvbjtcbiAgICBjb25zdCB0YXJnZXRzID0gaGFuZFRhcmdldHMocywgY3Vyc29yLmNvbG9yKS5maWx0ZXIoKHRhcmdldCkgPT4ge1xuICAgICAgY29uc3QgeCA9IHRhcmdldC5jZW50ZXJbMF0gLSBvcmlnaW5bMF07XG4gICAgICBjb25zdCB5ID0gdGFyZ2V0LmNlbnRlclsxXSAtIG9yaWdpblsxXTtcbiAgICAgIGNvbnN0IGZvcndhcmQgPSB4ICogZHggKyB5ICogZHk7XG4gICAgICBjb25zdCBzaWRld2F5cyA9IE1hdGguYWJzKHggKiBkeSAtIHkgKiBkeCk7XG4gICAgICByZXR1cm4gZm9yd2FyZCA+IDEgJiYgc2lkZXdheXMgPD0gZm9yd2FyZCArIDE7XG4gICAgfSk7XG4gICAgLy8gVGhlIG5lYXJlc3QgYm9hcmQgZWRnZSBpcyBhIGNhbmRpZGF0ZSBvbmx5IHdoZW4gcG9pbnRpbmcgYmFjayB0b3dhcmQgaXQuXG4gICAgaWYgKFxuICAgICAgKGR4ID4gMCAmJiBvcmlnaW5bMF0gPCBib3VuZHMubGVmdCkgfHxcbiAgICAgIChkeCA8IDAgJiYgb3JpZ2luWzBdID4gYm91bmRzLnJpZ2h0KSB8fFxuICAgICAgKGR5ID4gMCAmJiBvcmlnaW5bMV0gPCBib3VuZHMudG9wKSB8fFxuICAgICAgKGR5IDwgMCAmJiBvcmlnaW5bMV0gPiBib3VuZHMuYm90dG9tKVxuICAgICkge1xuICAgICAgY29uc3QgeCA9IE1hdGgubWF4KFxuICAgICAgICAwLFxuICAgICAgICBNYXRoLm1pbihcbiAgICAgICAgICBzLmRpbWVuc2lvbnMuZmlsZXMgLSAxLFxuICAgICAgICAgIE1hdGguZmxvb3IoKChvcmlnaW5bMF0gLSBib3VuZHMubGVmdCkgLyBib3VuZHMud2lkdGgpICogcy5kaW1lbnNpb25zLmZpbGVzKSxcbiAgICAgICAgKSxcbiAgICAgICk7XG4gICAgICBjb25zdCB5ID0gTWF0aC5tYXgoXG4gICAgICAgIDAsXG4gICAgICAgIE1hdGgubWluKFxuICAgICAgICAgIHMuZGltZW5zaW9ucy5yYW5rcyAtIDEsXG4gICAgICAgICAgTWF0aC5mbG9vcigoKG9yaWdpblsxXSAtIGJvdW5kcy50b3ApIC8gYm91bmRzLmhlaWdodCkgKiBzLmRpbWVuc2lvbnMucmFua3MpLFxuICAgICAgICApLFxuICAgICAgKTtcbiAgICAgIGNvbnN0IGtleSA9IHNjcmVlbktleShzLCBbeCwgeV0pO1xuICAgICAgdGFyZ2V0cy5wdXNoKHtcbiAgICAgICAgY3Vyc29yOiBrZXksXG4gICAgICAgIGNlbnRlcjogY29tcHV0ZVNxdWFyZUNlbnRlcihrZXksIHNlbnRlUG92KHMub3JpZW50YXRpb24pLCBzLmRpbWVuc2lvbnMsIGJvdW5kcyksXG4gICAgICB9KTtcbiAgICB9XG4gICAgcy5rZXlib2FyZC5jdXJyZW50ID0gbmVhcmVzdCh0YXJnZXRzLCBvcmlnaW4pPy5jdXJzb3IgPz8gY3Vyc29yO1xuICB9XG59XG5cbmZ1bmN0aW9uIGFjdGl2YXRlKHM6IFN0YXRlLCBjdXJzb3I6IEN1cnNvcik6IHZvaWQge1xuICBib2FyZC51bnNldFByZW1vdmUocyk7XG4gIGJvYXJkLnVuc2V0UHJlZHJvcChzKTtcblxuICBjb25zdCB3YXNTZWxlY3RlZCA9IGlzS2V5KGN1cnNvcilcbiAgICA/IHMuc2VsZWN0ZWQgPT09IGN1cnNvclxuICAgIDogISFzLnNlbGVjdGVkUGllY2UgJiYgc2FtZVBpZWNlKHMuc2VsZWN0ZWRQaWVjZSwgY3Vyc29yKTtcbiAgaWYgKCFpc0tleShjdXJzb3IpKSB7XG4gICAgaWYgKHMuc2VsZWN0YWJsZS5kZWxldGVPblRvdWNoKSB7XG4gICAgICByZW1vdmVGcm9tSGFuZChzLCBjdXJzb3IpO1xuICAgICAgYm9hcmQudW5zZWxlY3Qocyk7XG4gICAgICBjYWxsVXNlckZ1bmN0aW9uKHMuZXZlbnRzLmNoYW5nZSk7XG4gICAgfSBlbHNlIGJvYXJkLnNlbGVjdFBpZWNlKHMsIGN1cnNvciwgZmFsc2UsIHRydWUpO1xuICB9IGVsc2UgaWYgKHMuc2VsZWN0YWJsZS5kZWxldGVPblRvdWNoKSBib2FyZC5kZWxldGVQaWVjZShzLCBjdXJzb3IpO1xuICBlbHNlIGlmIChcbiAgICAhKHMuc2VsZWN0ZWQgJiYgYm9hcmQucHJvbW90aW9uRGlhbG9nTW92ZShzLCBzLnNlbGVjdGVkLCBjdXJzb3IpKSAmJlxuICAgICEocy5zZWxlY3RlZFBpZWNlICYmIGJvYXJkLnByb21vdGlvbkRpYWxvZ0Ryb3Aocywgcy5zZWxlY3RlZFBpZWNlLCBjdXJzb3IpKVxuICApIHtcbiAgICAvLyBFbnRlciBpZ25vcmVzIGNsaWNrLXRvLW1vdmUsIGJ1dCBlZGl0b3Igc3BhcmVzIHN0aWxsIGZvbGxvdyBzZWxlY3RhYmxlLmZvcmNlU3BhcmVzLlxuICAgIGFuaW0oKHN0YXRlKSA9PiBib2FyZC5zZWxlY3RTcXVhcmUoc3RhdGUsIGN1cnNvciwgdW5kZWZpbmVkLCAhc3RhdGUuZHJvcHBhYmxlLnNwYXJlKSwgcyk7XG4gIH1cblxuICAvLyBQb2ludGVyIGNsaWNrcyBmaW5pc2ggdGhpcyB0b2dnbGUgb24gbW91c2V1cCB3aGVuIGRyYWdnaW5nIGlzIGVuYWJsZWQuXG4gIGlmICh3YXNTZWxlY3RlZCAmJiBzLmRyYWdnYWJsZS5lbmFibGVkKSB7XG4gICAgaWYgKGlzS2V5KGN1cnNvcikgJiYgcy5zZWxlY3RlZCA9PT0gY3Vyc29yKSB7XG4gICAgICBjYWxsVXNlckZ1bmN0aW9uKHMuZXZlbnRzLnVuc2VsZWN0LCBjdXJzb3IpO1xuICAgICAgYm9hcmQudW5zZWxlY3Qocyk7XG4gICAgfSBlbHNlIGlmICghaXNLZXkoY3Vyc29yKSAmJiBzLnNlbGVjdGVkUGllY2UgJiYgc2FtZVBpZWNlKHMuc2VsZWN0ZWRQaWVjZSwgY3Vyc29yKSkge1xuICAgICAgY2FsbFVzZXJGdW5jdGlvbihzLmV2ZW50cy5waWVjZVVuc2VsZWN0LCBjdXJzb3IpO1xuICAgICAgYm9hcmQudW5zZWxlY3Qocyk7XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgdW5zZWxlY3QgfSBmcm9tICcuL2JvYXJkLmpzJztcbmltcG9ydCAqIGFzIGRyYWcgZnJvbSAnLi9kcmFnLmpzJztcbmltcG9ydCAqIGFzIGRyYXcgZnJvbSAnLi9kcmF3LmpzJztcbmltcG9ydCB7IGJpbmRLZXlib2FyZCwgZm9jdXNCb2FyZCB9IGZyb20gJy4va2V5Ym9hcmQuanMnO1xuaW1wb3J0IHsgY2hvb3NlUHJvbW90aW9uIH0gZnJvbSAnLi9wcm9tb3Rpb24uanMnO1xuaW1wb3J0IHsgdXNlc0JvdW5kcyB9IGZyb20gJy4vc2hhcGVzLmpzJztcbmltcG9ydCB0eXBlIHsgU3RhdGUgfSBmcm9tICcuL3N0YXRlLmpzJztcbmltcG9ydCB0eXBlICogYXMgc2cgZnJvbSAnLi90eXBlcy5qcyc7XG5pbXBvcnQge1xuICBldmVudFBvc2l0aW9uLFxuICBnZXRIYW5kUGllY2VBdERvbVBvcyxcbiAgaXNNaWRkbGVCdXR0b24sXG4gIGlzUGllY2VOb2RlLFxuICBpc1JpZ2h0QnV0dG9uLFxufSBmcm9tICcuL3V0aWwuanMnO1xuXG50eXBlIE1vdWNoQmluZCA9IChlOiBzZy5Nb3VjaEV2ZW50KSA9PiB2b2lkO1xudHlwZSBTdGF0ZU1vdWNoQmluZCA9IChkOiBTdGF0ZSwgZTogc2cuTW91Y2hFdmVudCkgPT4gdm9pZDtcblxuZXhwb3J0IGZ1bmN0aW9uIGNsZWFyQm91bmRzKHM6IFN0YXRlKTogdm9pZCB7XG4gIHMuZG9tLmJvdW5kcy5ib2FyZC5ib3VuZHMuY2xlYXIoKTtcbiAgcy5kb20uYm91bmRzLmhhbmRzLmJvdW5kcy5jbGVhcigpO1xuICBzLmRvbS5ib3VuZHMuaGFuZHMucGllY2VCb3VuZHMuY2xlYXIoKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIHJlZnJlc2hCb3VuZHMoczogU3RhdGUpOiB2b2lkIHtcbiAgY2xlYXJCb3VuZHMocyk7XG4gIGlmICh1c2VzQm91bmRzKHMuZHJhd2FibGUuc2hhcGVzLmNvbmNhdChzLmRyYXdhYmxlLmF1dG9TaGFwZXMpKSkgcy5kb20ucmVkcmF3U2hhcGVzKCk7XG59XG5cbmZ1bmN0aW9uIG9uUmVzaXplKHM6IFN0YXRlKTogKCkgPT4gdm9pZCB7XG4gIHJldHVybiAoKSA9PiByZWZyZXNoQm91bmRzKHMpO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmluZEJvYXJkKHM6IFN0YXRlLCBib2FyZEVsczogc2cuQm9hcmRFbGVtZW50cyk6IHNnLlVuYmluZCB7XG4gIG9ic2VydmVSZXNpemUocywgYm9hcmRFbHMuYm9hcmQpO1xuICBjb25zdCB1bmJpbmRzOiBzZy5VbmJpbmRbXSA9IFtdO1xuXG4gIGlmICghcy52aWV3T25seSkge1xuICAgIGNvbnN0IHBpZWNlc0VsID0gYm9hcmRFbHMucGllY2VzO1xuICAgIGNvbnN0IHByb21vdGlvbkVsID0gYm9hcmRFbHMucHJvbW90aW9uO1xuXG4gICAgLy8gQ2Fubm90IGJlIHBhc3NpdmUsIGJlY2F1c2Ugd2UgcHJldmVudCB0b3VjaCBzY3JvbGxpbmcgYW5kIGRyYWdnaW5nIG9mIHNlbGVjdGVkIGVsZW1lbnRzLlxuICAgIGNvbnN0IG9uU3RhcnQgPSBzdGFydERyYWdPckRyYXcocykgYXMgRXZlbnRMaXN0ZW5lcjtcbiAgICBmb3IgKGNvbnN0IGV2IG9mIFsndG91Y2hzdGFydCcsICdtb3VzZWRvd24nXSlcbiAgICAgIHVuYmluZHMucHVzaCh1bmJpbmRhYmxlKHBpZWNlc0VsLCBldiwgb25TdGFydCwgeyBwYXNzaXZlOiBmYWxzZSB9KSk7XG4gICAgdW5iaW5kcy5wdXNoKFxuICAgICAgdW5iaW5kYWJsZShwaWVjZXNFbCwgJ2NvbnRleHRtZW51JywgKGUpID0+IHtcbiAgICAgICAgaWYgKHMuZGlzYWJsZUNvbnRleHRNZW51IHx8IHMuZHJhd2FibGUuZW5hYmxlZCkgZS5wcmV2ZW50RGVmYXVsdCgpO1xuICAgICAgfSksXG4gICAgKTtcblxuICAgIGlmIChwcm9tb3Rpb25FbCkge1xuICAgICAgY29uc3QgcGllY2VTZWxlY3Rpb24gPSAoZTogc2cuTW91Y2hFdmVudCkgPT4gcHJvbW90ZShzLCBlKTtcbiAgICAgIHVuYmluZHMucHVzaCh1bmJpbmRhYmxlKHByb21vdGlvbkVsLCAnY2xpY2snLCBwaWVjZVNlbGVjdGlvbiBhcyBFdmVudExpc3RlbmVyKSk7XG4gICAgICB1bmJpbmRzLnB1c2goXG4gICAgICAgIHVuYmluZGFibGUocHJvbW90aW9uRWwsICdjb250ZXh0bWVudScsIChlKSA9PiB7XG4gICAgICAgICAgaWYgKHMuZGlzYWJsZUNvbnRleHRNZW51KSBlLnByZXZlbnREZWZhdWx0KCk7XG4gICAgICAgIH0pLFxuICAgICAgKTtcbiAgICB9XG5cbiAgICB1bmJpbmRzLnB1c2goYmluZEtleWJvYXJkKHMsIGJvYXJkRWxzLmJvYXJkKSk7XG4gIH1cblxuICByZXR1cm4gKCkgPT4ge1xuICAgIHVuYmluZHMuZm9yRWFjaCgoZikgPT4ge1xuICAgICAgZigpO1xuICAgIH0pO1xuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gYmluZEhhbmQoczogU3RhdGUsIGhhbmRFbDogSFRNTEVsZW1lbnQpOiBzZy5VbmJpbmQge1xuICBvYnNlcnZlUmVzaXplKHMsIGhhbmRFbCk7XG4gIGNvbnN0IHVuYmluZHM6IHNnLlVuYmluZFtdID0gW107XG5cbiAgaWYgKCFzLnZpZXdPbmx5KSB7XG4gICAgY29uc3Qgb25TdGFydCA9IHN0YXJ0RHJhZ0Zyb21IYW5kKHMpIGFzIEV2ZW50TGlzdGVuZXI7XG4gICAgZm9yIChjb25zdCBldiBvZiBbJ21vdXNlZG93bicsICd0b3VjaHN0YXJ0J10pXG4gICAgICB1bmJpbmRzLnB1c2godW5iaW5kYWJsZShoYW5kRWwsIGV2LCBvblN0YXJ0LCB7IHBhc3NpdmU6IGZhbHNlIH0pKTtcblxuICAgIHVuYmluZHMucHVzaChcbiAgICAgIHVuYmluZGFibGUoaGFuZEVsLCAnY2xpY2snLCAoKSA9PiB7XG4gICAgICAgIGlmIChzLnByb21vdGlvbi5jdXJyZW50KSB7XG4gICAgICAgICAgdW5zZWxlY3Qocyk7XG4gICAgICAgICAgcy5kb20ucmVkcmF3KCk7XG4gICAgICAgIH1cbiAgICAgIH0pLFxuICAgICAgdW5iaW5kYWJsZShoYW5kRWwsICdjb250ZXh0bWVudScsIChlKSA9PiB7XG4gICAgICAgIGlmIChzLmRpc2FibGVDb250ZXh0TWVudSB8fCBzLmRyYXdhYmxlLmVuYWJsZWQpIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgIH0pLFxuICAgICk7XG5cbiAgICB1bmJpbmRzLnB1c2godW5iaW5kYWJsZShoYW5kRWwsICdtb3VzZWRvd24nLCAoKSA9PiBmb2N1c0JvYXJkKHMpLCB7IGNhcHR1cmU6IHRydWUgfSkpO1xuICB9XG5cbiAgcmV0dXJuICgpID0+IHtcbiAgICB1bmJpbmRzLmZvckVhY2goKGYpID0+IHtcbiAgICAgIGYoKTtcbiAgICB9KTtcbiAgfTtcbn1cblxuZnVuY3Rpb24gb2JzZXJ2ZVJlc2l6ZShzOiBTdGF0ZSwgZWw6IEhUTUxFbGVtZW50KTogdm9pZCB7XG4gIGlmICgnUmVzaXplT2JzZXJ2ZXInIGluIHdpbmRvdykge1xuICAgIGlmICghcy5kb20ucmVzaXplT2JzZXJ2ZXIpIHMuZG9tLnJlc2l6ZU9ic2VydmVyID0gbmV3IFJlc2l6ZU9ic2VydmVyKG9uUmVzaXplKHMpKTtcbiAgICBzLmRvbS5yZXNpemVPYnNlcnZlci5vYnNlcnZlKGVsKTtcbiAgfVxufVxuXG4vLyByZXR1cm5zIHRoZSB1bmJpbmQgZnVuY3Rpb25cbmV4cG9ydCBmdW5jdGlvbiBiaW5kRG9jdW1lbnQoczogU3RhdGUpOiBzZy5VbmJpbmQge1xuICBjb25zdCB1bmJpbmRzOiBzZy5VbmJpbmRbXSA9IFtdO1xuICB1bmJpbmRzLnB1c2goKCkgPT4gcy5kb20ucmVzaXplT2JzZXJ2ZXI/LmRpc2Nvbm5lY3QoKSk7XG5cbiAgLy8gUmVzaXplT2JzZXJ2ZXIgbWlzc2VzIHBvc2l0aW9uIGNoYW5nZXMgYW5kIGlzIG1pc3NpbmcgaW4gb2xkIEVkZ2UgYW5kIFNhZmFyaS5cbiAgLy8gSG9zdHMgY2FuIHNlbmQgc2hvZ2lncm91bmQucmVzaXplIGFmdGVyIGNoYW5naW5nIHRoZSBsYXlvdXQgYXJvdW5kIHRoZSBib2FyZC5cbiAgdW5iaW5kcy5wdXNoKHVuYmluZGFibGUoZG9jdW1lbnQuYm9keSwgJ3Nob2dpZ3JvdW5kLnJlc2l6ZScsIG9uUmVzaXplKHMpKSk7XG5cbiAgaWYgKCFzLnZpZXdPbmx5KSB7XG4gICAgY29uc3Qgb25tb3ZlID0gZHJhZ09yRHJhdyhzLCBkcmFnLm1vdmUsIGRyYXcubW92ZSk7XG4gICAgY29uc3Qgb25lbmQgPSBkcmFnT3JEcmF3KHMsIGRyYWcuZW5kLCBkcmF3LmVuZCk7XG4gICAgY29uc3Qgb25jYW5jZWwgPSBkcmFnT3JEcmF3KHMsIGRyYWcuY2FuY2VsLCBkcmF3LmNhbmNlbCk7XG5cbiAgICBmb3IgKGNvbnN0IGV2IG9mIFsndG91Y2htb3ZlJywgJ21vdXNlbW92ZSddKVxuICAgICAgdW5iaW5kcy5wdXNoKHVuYmluZGFibGUoZG9jdW1lbnQsIGV2LCBvbm1vdmUgYXMgRXZlbnRMaXN0ZW5lcikpO1xuICAgIGZvciAoY29uc3QgZXYgb2YgWyd0b3VjaGVuZCcsICdtb3VzZXVwJ10pXG4gICAgICB1bmJpbmRzLnB1c2godW5iaW5kYWJsZShkb2N1bWVudCwgZXYsIG9uZW5kIGFzIEV2ZW50TGlzdGVuZXIpKTtcbiAgICB1bmJpbmRzLnB1c2godW5iaW5kYWJsZShkb2N1bWVudCwgJ3RvdWNoY2FuY2VsJywgb25jYW5jZWwgYXMgRXZlbnRMaXN0ZW5lcikpO1xuXG4gICAgdW5iaW5kcy5wdXNoKFxuICAgICAgdW5iaW5kYWJsZShkb2N1bWVudCwgJ3Njcm9sbCcsICgpID0+IGNsZWFyQm91bmRzKHMpLCB7IGNhcHR1cmU6IHRydWUsIHBhc3NpdmU6IHRydWUgfSksXG4gICAgKTtcbiAgICB1bmJpbmRzLnB1c2godW5iaW5kYWJsZSh3aW5kb3csICdyZXNpemUnLCAoKSA9PiBjbGVhckJvdW5kcyhzKSwgeyBwYXNzaXZlOiB0cnVlIH0pKTtcbiAgfVxuXG4gIHJldHVybiAoKSA9PlxuICAgIHVuYmluZHMuZm9yRWFjaCgoZikgPT4ge1xuICAgICAgZigpO1xuICAgIH0pO1xufVxuXG5mdW5jdGlvbiB1bmJpbmRhYmxlKFxuICBlbDogRXZlbnRUYXJnZXQsXG4gIGV2ZW50TmFtZTogc3RyaW5nLFxuICBjYWxsYmFjazogRXZlbnRMaXN0ZW5lcixcbiAgb3B0aW9ucz86IEFkZEV2ZW50TGlzdGVuZXJPcHRpb25zLFxuKTogc2cuVW5iaW5kIHtcbiAgZWwuYWRkRXZlbnRMaXN0ZW5lcihldmVudE5hbWUsIGNhbGxiYWNrLCBvcHRpb25zKTtcbiAgcmV0dXJuICgpID0+IGVsLnJlbW92ZUV2ZW50TGlzdGVuZXIoZXZlbnROYW1lLCBjYWxsYmFjaywgb3B0aW9ucyk7XG59XG5cbi8vIEJvdW5kcyBhcmUgbWVhc3VyZWQgYWZyZXNoIGZvciBlYWNoIGdlc3R1cmUsIGJlY2F1c2UgY29udGVudCBhcm91bmQgdGhlIGJvYXJkXG4vLyBjYW4gbW92ZSBpdCB3aXRob3V0IGEgc2Nyb2xsIG9yIHJlc2l6ZS5cbmZ1bmN0aW9uIHN0YXJ0RHJhZ09yRHJhdyhzOiBTdGF0ZSk6IE1vdWNoQmluZCB7XG4gIHJldHVybiAoZSkgPT4ge1xuICAgIGNsZWFyQm91bmRzKHMpO1xuICAgIGlmIChzLmRyYWdnYWJsZS5jdXJyZW50KSBkcmFnLmNhbmNlbChzKTtcbiAgICBlbHNlIGlmIChzLmRyYXdhYmxlLmN1cnJlbnQpIGRyYXcuY2FuY2VsKHMpO1xuICAgIGVsc2UgaWYgKGUuc2hpZnRLZXkgfHwgaXNSaWdodEJ1dHRvbihlKSB8fCBzLmRyYXdhYmxlLmZvcmNlZCkge1xuICAgICAgaWYgKHMuZHJhd2FibGUuZW5hYmxlZCkgZHJhdy5zdGFydChzLCBlKTtcbiAgICB9IGVsc2UgaWYgKCFzLnZpZXdPbmx5ICYmICFkcmFnLnVud2FudGVkRXZlbnQoZSkpIGRyYWcuc3RhcnQocywgZSk7XG4gIH07XG59XG5cbmZ1bmN0aW9uIGRyYWdPckRyYXcoczogU3RhdGUsIHdpdGhEcmFnOiBTdGF0ZU1vdWNoQmluZCwgd2l0aERyYXc6IFN0YXRlTW91Y2hCaW5kKTogTW91Y2hCaW5kIHtcbiAgcmV0dXJuIChlKSA9PiB7XG4gICAgaWYgKHMuZHJhd2FibGUuY3VycmVudCkge1xuICAgICAgaWYgKHMuZHJhd2FibGUuZW5hYmxlZCkgd2l0aERyYXcocywgZSk7XG4gICAgfSBlbHNlIGlmICghcy52aWV3T25seSkgd2l0aERyYWcocywgZSk7XG4gIH07XG59XG5cbmZ1bmN0aW9uIHN0YXJ0RHJhZ0Zyb21IYW5kKHM6IFN0YXRlKTogTW91Y2hCaW5kIHtcbiAgcmV0dXJuIChlKSA9PiB7XG4gICAgaWYgKHMucHJvbW90aW9uLmN1cnJlbnQpIHJldHVybjtcblxuICAgIGNsZWFyQm91bmRzKHMpO1xuICAgIGNvbnN0IHBvcyA9IGV2ZW50UG9zaXRpb24oZSk7XG4gICAgY29uc3QgcGllY2UgPSBwb3MgJiYgZ2V0SGFuZFBpZWNlQXREb21Qb3MocG9zLCBzLmhhbmRzLnJvbGVzLCBzLmRvbS5ib3VuZHMuaGFuZHMucGllY2VCb3VuZHMoKSk7XG5cbiAgICBpZiAocGllY2UpIHtcbiAgICAgIGlmIChzLmRyYWdnYWJsZS5jdXJyZW50KSBkcmFnLmNhbmNlbChzKTtcbiAgICAgIGVsc2UgaWYgKHMuZHJhd2FibGUuY3VycmVudCkgZHJhdy5jYW5jZWwocyk7XG4gICAgICBlbHNlIGlmIChpc01pZGRsZUJ1dHRvbihlKSkge1xuICAgICAgICBpZiAocy5kcmF3YWJsZS5lbmFibGVkKSB7XG4gICAgICAgICAgaWYgKGUuY2FuY2VsYWJsZSAhPT0gZmFsc2UpIGUucHJldmVudERlZmF1bHQoKTtcbiAgICAgICAgICBkcmF3LnNldERyYXdQaWVjZShzLCBwaWVjZSk7XG4gICAgICAgIH1cbiAgICAgIH0gZWxzZSBpZiAoZS5zaGlmdEtleSB8fCBpc1JpZ2h0QnV0dG9uKGUpIHx8IHMuZHJhd2FibGUuZm9yY2VkKSB7XG4gICAgICAgIGlmIChzLmRyYXdhYmxlLmVuYWJsZWQpIGRyYXcuc3RhcnRGcm9tSGFuZChzLCBwaWVjZSwgZSk7XG4gICAgICB9IGVsc2UgaWYgKCFzLnZpZXdPbmx5ICYmICFkcmFnLnVud2FudGVkRXZlbnQoZSkpIHtcbiAgICAgICAgZHJhZy5kcmFnTmV3UGllY2UocywgcGllY2UsIGUpO1xuICAgICAgfVxuICAgIH1cbiAgfTtcbn1cblxuZnVuY3Rpb24gcHJvbW90ZShzOiBTdGF0ZSwgZTogc2cuTW91Y2hFdmVudCk6IHZvaWQge1xuICBlLnN0b3BQcm9wYWdhdGlvbigpO1xuXG4gIGNvbnN0IHRhcmdldCA9IGUudGFyZ2V0IGFzIEhUTUxFbGVtZW50IHwgbnVsbDtcbiAgY2hvb3NlUHJvbW90aW9uKFxuICAgIHMsXG4gICAgdGFyZ2V0ICYmIGlzUGllY2VOb2RlKHRhcmdldCkgPyB7IGNvbG9yOiB0YXJnZXQuc2dDb2xvciwgcm9sZTogdGFyZ2V0LnNnUm9sZSB9IDogdW5kZWZpbmVkLFxuICApO1xufVxuIiwgImltcG9ydCB0eXBlIHsgQW5pbUN1cnJlbnQsIEFuaW1GYWRpbmdzLCBBbmltUHJvbW90aW9ucywgQW5pbVZlY3RvciwgQW5pbVZlY3RvcnMgfSBmcm9tICcuL2FuaW0uanMnO1xuaW1wb3J0IHsgcHJlZHJvcERlc3RzLCBwcmVtb3ZlRGVzdHMgfSBmcm9tICcuL2JvYXJkLmpzJztcbmltcG9ydCB0eXBlIHsgRHJhZ0N1cnJlbnQgfSBmcm9tICcuL2RyYWcuanMnO1xuaW1wb3J0IHsgcmVuZGVyS2V5Ym9hcmQsIHN5bmNLZXlib2FyZFN0YXRlIH0gZnJvbSAnLi9rZXlib2FyZC5qcyc7XG5pbXBvcnQgdHlwZSB7IFN0YXRlIH0gZnJvbSAnLi9zdGF0ZS5qcyc7XG5pbXBvcnQgdHlwZSAqIGFzIHNnIGZyb20gJy4vdHlwZXMuanMnO1xuaW1wb3J0IHtcbiAgY3JlYXRlRWwsXG4gIGlzS2V5LFxuICBpc1BpZWNlTm9kZSxcbiAgaXNTcXVhcmVOb2RlLFxuICBrZXkycG9zLFxuICBwaWVjZU5hbWVPZixcbiAgcG9zVG9UcmFuc2xhdGVSZWwsXG4gIHNlbnRlUG92LFxuICBzZXREaXNwbGF5LFxuICB0cmFuc2xhdGVSZWwsXG59IGZyb20gJy4vdXRpbC5qcyc7XG5cbnR5cGUgU3F1YXJlQ2xhc3NlcyA9IE1hcDxzZy5LZXksIHN0cmluZz47XG5cbmV4cG9ydCBmdW5jdGlvbiByZW5kZXIoczogU3RhdGUsIGJvYXJkRWxzOiBzZy5Cb2FyZEVsZW1lbnRzKTogdm9pZCB7XG4gIGNvbnN0IGFzU2VudGU6IGJvb2xlYW4gPSBzZW50ZVBvdihzLm9yaWVudGF0aW9uKTtcbiAgY29uc3Qgc2NhbGVEb3duID0gcy5zY2FsZURvd25QaWVjZXMgPyAwLjUgOiAxO1xuICBjb25zdCBwb3NUb1RyYW5zbGF0ZSA9IHBvc1RvVHJhbnNsYXRlUmVsKHMuZGltZW5zaW9ucyk7XG4gIGNvbnN0IHNxdWFyZXNFbDogSFRNTEVsZW1lbnQgPSBib2FyZEVscy5zcXVhcmVzO1xuICBjb25zdCBwaWVjZXNFbDogSFRNTEVsZW1lbnQgPSBib2FyZEVscy5waWVjZXM7XG4gIGNvbnN0IGRyYWdnZWRFbDogc2cuUGllY2VOb2RlIHwgdW5kZWZpbmVkID0gYm9hcmRFbHMuZHJhZ2dlZDtcbiAgY29uc3Qgc3F1YXJlT3ZlckVsOiBIVE1MRWxlbWVudCB8IHVuZGVmaW5lZCA9IGJvYXJkRWxzLnNxdWFyZU92ZXI7XG4gIGNvbnN0IHByb21vdGlvbkVsOiBIVE1MRWxlbWVudCB8IHVuZGVmaW5lZCA9IGJvYXJkRWxzLnByb21vdGlvbjtcbiAgY29uc3QgcGllY2VzOiBzZy5QaWVjZXMgPSBzLnBpZWNlcztcbiAgY29uc3QgY3VyQW5pbTogQW5pbUN1cnJlbnQgfCB1bmRlZmluZWQgPSBzLmFuaW1hdGlvbi5jdXJyZW50O1xuICBjb25zdCBhbmltczogQW5pbVZlY3RvcnMgPSBjdXJBbmltID8gY3VyQW5pbS5wbGFuLmFuaW1zIDogbmV3IE1hcCgpO1xuICBjb25zdCBmYWRpbmdzOiBBbmltRmFkaW5ncyA9IGN1ckFuaW0gPyBjdXJBbmltLnBsYW4uZmFkaW5ncyA6IG5ldyBNYXAoKTtcbiAgY29uc3QgcHJvbW90aW9uczogQW5pbVByb21vdGlvbnMgPSBjdXJBbmltID8gY3VyQW5pbS5wbGFuLnByb21vdGlvbnMgOiBuZXcgTWFwKCk7XG4gIGNvbnN0IGN1ckRyYWc6IERyYWdDdXJyZW50IHwgdW5kZWZpbmVkID0gcy5kcmFnZ2FibGUuY3VycmVudDtcbiAgY29uc3QgY3VyUHJvbUtleTogc2cuS2V5IHwgdW5kZWZpbmVkID0gcy5wcm9tb3Rpb24uY3VycmVudD8uZHJhZ2dlZCA/IHMuc2VsZWN0ZWQgOiB1bmRlZmluZWQ7XG5cbiAgc3luY0tleWJvYXJkU3RhdGUocywgYm9hcmRFbHMpO1xuXG4gIGNvbnN0IHNxdWFyZXM6IFNxdWFyZUNsYXNzZXMgPSBjb21wdXRlU3F1YXJlQ2xhc3NlcyhzKTtcbiAgY29uc3Qgc2FtZVBpZWNlcyA9IG5ldyBTZXQ8c2cuS2V5PigpO1xuICBjb25zdCBtb3ZlZFBpZWNlcyA9IG5ldyBNYXA8c2cuUGllY2VOYW1lLCBzZy5QaWVjZU5vZGVbXT4oKTtcblxuICAvLyBpZiBwaWVjZSBub3QgYmVpbmcgZHJhZ2dlZCBhbnltb3JlLCBoaWRlIGl0XG4gIGlmICghY3VyRHJhZyAmJiBkcmFnZ2VkRWw/LnNnRHJhZ2dpbmcpIHtcbiAgICBkcmFnZ2VkRWwuc2dEcmFnZ2luZyA9IGZhbHNlO1xuICAgIHNldERpc3BsYXkoZHJhZ2dlZEVsLCBmYWxzZSk7XG4gICAgaWYgKHNxdWFyZU92ZXJFbCkgc2V0RGlzcGxheShzcXVhcmVPdmVyRWwsIGZhbHNlKTtcbiAgfVxuXG4gIGxldCBrOiBzZy5LZXk7XG4gIGxldCBlbDogSFRNTEVsZW1lbnQgfCB1bmRlZmluZWQ7XG4gIGxldCBwaWVjZUF0S2V5OiBzZy5QaWVjZSB8IHVuZGVmaW5lZDtcbiAgbGV0IGVsUGllY2VOYW1lOiBzZy5QaWVjZU5hbWU7XG4gIGxldCBhbmltOiBBbmltVmVjdG9yIHwgdW5kZWZpbmVkO1xuICBsZXQgZmFkaW5nOiBzZy5QaWVjZSB8IHVuZGVmaW5lZDtcbiAgbGV0IHByb206IHNnLlBpZWNlIHwgdW5kZWZpbmVkO1xuICBsZXQgcE12ZHNldDogc2cuUGllY2VOb2RlW10gfCB1bmRlZmluZWQ7XG4gIGxldCBwTXZkOiBzZy5QaWVjZU5vZGUgfCB1bmRlZmluZWQ7XG5cbiAgLy8gd2FsayBvdmVyIGFsbCBib2FyZCBkb20gZWxlbWVudHMsIGFwcGx5IGFuaW1hdGlvbnMgYW5kIGZsYWcgbW92ZWQgcGllY2VzXG4gIGVsID0gcGllY2VzRWwuZmlyc3RFbGVtZW50Q2hpbGQgYXMgSFRNTEVsZW1lbnQgfCB1bmRlZmluZWQ7XG4gIHdoaWxlIChlbCkge1xuICAgIGlmIChpc1BpZWNlTm9kZShlbCkpIHtcbiAgICAgIGsgPSBlbC5zZ0tleTtcbiAgICAgIHBpZWNlQXRLZXkgPSBwaWVjZXMuZ2V0KGspO1xuICAgICAgYW5pbSA9IGFuaW1zLmdldChrKTtcbiAgICAgIGZhZGluZyA9IGZhZGluZ3MuZ2V0KGspO1xuICAgICAgcHJvbSA9IHByb21vdGlvbnMuZ2V0KGspO1xuICAgICAgZWxQaWVjZU5hbWUgPSBwaWVjZU5hbWVPZih7IGNvbG9yOiBlbC5zZ0NvbG9yLCByb2xlOiBlbC5zZ1JvbGUgfSk7XG5cbiAgICAgIC8vIEdob3N0IHRoZSBvcmlnaW4gZHVyaW5nIGEgZHJhZyBvciBkcmFnZ2VkIHByb21vdGlvbi5cbiAgICAgIGlmIChcbiAgICAgICAgKChjdXJEcmFnPy5zdGFydGVkICYmIGN1ckRyYWcuZnJvbUJvYXJkPy5vcmlnID09PSBrKSB8fCAoY3VyUHJvbUtleSAmJiBjdXJQcm9tS2V5ID09PSBrKSkgJiZcbiAgICAgICAgIWVsLnNnR2hvc3RcbiAgICAgICkge1xuICAgICAgICBlbC5zZ0dob3N0ID0gdHJ1ZTtcbiAgICAgICAgZWwuY2xhc3NMaXN0LmFkZCgnZ2hvc3QnKTtcbiAgICAgIH0gZWxzZSBpZiAoXG4gICAgICAgIGVsLnNnR2hvc3QgJiZcbiAgICAgICAgKCFjdXJEcmFnIHx8IGN1ckRyYWcuZnJvbUJvYXJkPy5vcmlnICE9PSBrKSAmJlxuICAgICAgICAoIWN1clByb21LZXkgfHwgY3VyUHJvbUtleSAhPT0gaylcbiAgICAgICkge1xuICAgICAgICBlbC5zZ0dob3N0ID0gZmFsc2U7XG4gICAgICAgIGVsLmNsYXNzTGlzdC5yZW1vdmUoJ2dob3N0Jyk7XG4gICAgICAgIHNldERpc3BsYXkoZWwsIHRydWUpO1xuICAgICAgfVxuICAgICAgaWYgKGVsLnNnR2hvc3QpIHNldERpc3BsYXkoZWwsIHMuZHJhZ2dhYmxlLnNob3dHaG9zdCB8fCBjdXJQcm9tS2V5ID09PSBrKTtcbiAgICAgIC8vIHJlbW92ZSBmYWRpbmcgY2xhc3MgaWYgaXQgc3RpbGwgcmVtYWluc1xuICAgICAgaWYgKCFmYWRpbmcgJiYgZWwuc2dGYWRpbmcpIHtcbiAgICAgICAgZWwuc2dGYWRpbmcgPSBmYWxzZTtcbiAgICAgICAgZWwuY2xhc3NMaXN0LnJlbW92ZSgnZmFkaW5nJyk7XG4gICAgICB9XG4gICAgICAvLyB0aGVyZSBpcyBub3cgYSBwaWVjZSBhdCB0aGlzIGRvbSBrZXlcbiAgICAgIGlmIChwaWVjZUF0S2V5KSB7XG4gICAgICAgIC8vIGNvbnRpbnVlIGFuaW1hdGlvbiBpZiBhbHJlYWR5IGFuaW1hdGluZyBhbmQgc2FtZSBwaWVjZSBvciBwcm9tb3RpbmcgcGllY2VcbiAgICAgICAgLy8gKG90aGVyd2lzZSBpdCBjb3VsZCBhbmltYXRlIGEgY2FwdHVyZWQgcGllY2UpXG4gICAgICAgIGlmIChcbiAgICAgICAgICBhbmltICYmXG4gICAgICAgICAgZWwuc2dBbmltYXRpbmcgJiZcbiAgICAgICAgICAoZWxQaWVjZU5hbWUgPT09IHBpZWNlTmFtZU9mKHBpZWNlQXRLZXkpIHx8IChwcm9tICYmIGVsUGllY2VOYW1lID09PSBwaWVjZU5hbWVPZihwcm9tKSkpXG4gICAgICAgICkge1xuICAgICAgICAgIGNvbnN0IHBvcyA9IGtleTJwb3Moayk7XG4gICAgICAgICAgcG9zWzBdICs9IGFuaW1bMl07XG4gICAgICAgICAgcG9zWzFdICs9IGFuaW1bM107XG4gICAgICAgICAgdHJhbnNsYXRlUmVsKGVsLCBwb3NUb1RyYW5zbGF0ZShwb3MsIGFzU2VudGUpLCBzY2FsZURvd24pO1xuICAgICAgICAgIGVsLnNnU2NhbGVkRG93biA9IHMuc2NhbGVEb3duUGllY2VzO1xuICAgICAgICB9IGVsc2UgaWYgKGVsLnNnQW5pbWF0aW5nIHx8IGVsLnNnU2NhbGVkRG93biAhPT0gcy5zY2FsZURvd25QaWVjZXMpIHtcbiAgICAgICAgICBpZiAoZWwuc2dBbmltYXRpbmcpIHtcbiAgICAgICAgICAgIGVsLnNnQW5pbWF0aW5nID0gZmFsc2U7XG4gICAgICAgICAgICBlbC5jbGFzc0xpc3QucmVtb3ZlKCdhbmltJyk7XG4gICAgICAgICAgfVxuICAgICAgICAgIHRyYW5zbGF0ZVJlbChlbCwgcG9zVG9UcmFuc2xhdGUoa2V5MnBvcyhrKSwgYXNTZW50ZSksIHNjYWxlRG93bik7XG4gICAgICAgICAgZWwuc2dTY2FsZWREb3duID0gcy5zY2FsZURvd25QaWVjZXM7XG4gICAgICAgIH1cbiAgICAgICAgLy8gc2FtZSBwaWVjZTogZmxhZyBhcyBzYW1lXG4gICAgICAgIGlmIChlbFBpZWNlTmFtZSA9PT0gcGllY2VOYW1lT2YocGllY2VBdEtleSkgJiYgKCFmYWRpbmcgfHwgIWVsLnNnRmFkaW5nKSkge1xuICAgICAgICAgIHNhbWVQaWVjZXMuYWRkKGspO1xuICAgICAgICB9XG4gICAgICAgIC8vIGRpZmZlcmVudCBwaWVjZTogZmxhZyBhcyBtb3ZlZCB1bmxlc3MgaXQgaXMgYSBmYWRpbmcgcGllY2Ugb3IgYW4gYW5pbWF0ZWQgcHJvbW90aW5nIHBpZWNlXG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgIGlmIChmYWRpbmcgJiYgZWxQaWVjZU5hbWUgPT09IHBpZWNlTmFtZU9mKGZhZGluZykpIHtcbiAgICAgICAgICAgIGVsLnNnRmFkaW5nID0gdHJ1ZTtcbiAgICAgICAgICAgIGVsLmNsYXNzTGlzdC5hZGQoJ2ZhZGluZycpO1xuICAgICAgICAgIH0gZWxzZSBpZiAocHJvbSAmJiBlbFBpZWNlTmFtZSA9PT0gcGllY2VOYW1lT2YocHJvbSkpIHtcbiAgICAgICAgICAgIHNhbWVQaWVjZXMuYWRkKGspO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBhcHBlbmRWYWx1ZShtb3ZlZFBpZWNlcywgZWxQaWVjZU5hbWUsIGVsKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIC8vIG5vIHBpZWNlOiBmbGFnIGFzIG1vdmVkXG4gICAgICBlbHNlIHtcbiAgICAgICAgYXBwZW5kVmFsdWUobW92ZWRQaWVjZXMsIGVsUGllY2VOYW1lLCBlbCk7XG4gICAgICB9XG4gICAgfVxuICAgIGVsID0gZWwubmV4dEVsZW1lbnRTaWJsaW5nIGFzIEhUTUxFbGVtZW50IHwgdW5kZWZpbmVkO1xuICB9XG5cbiAgLy8gd2FsayBvdmVyIGFsbCBzcXVhcmVzIGFuZCBhcHBseSBjbGFzc2VzXG4gIGxldCBzcUVsID0gc3F1YXJlc0VsLmZpcnN0RWxlbWVudENoaWxkIGFzIEhUTUxFbGVtZW50IHwgdW5kZWZpbmVkO1xuICB3aGlsZSAoc3FFbCAmJiBpc1NxdWFyZU5vZGUoc3FFbCkpIHtcbiAgICBzcUVsLmNsYXNzTmFtZSA9IHNxdWFyZXMuZ2V0KHNxRWwuc2dLZXkpIHx8ICcnO1xuICAgIHNxRWwgPSBzcUVsLm5leHRFbGVtZW50U2libGluZyBhcyBIVE1MRWxlbWVudCB8IHVuZGVmaW5lZDtcbiAgfVxuXG4gIC8vIHdhbGsgb3ZlciBhbGwgcGllY2VzIGluIGN1cnJlbnQgc2V0LCBhcHBseSBkb20gY2hhbmdlcyB0byBtb3ZlZCBwaWVjZXNcbiAgLy8gb3IgYXBwZW5kIG5ldyBwaWVjZXNcbiAgZm9yIChjb25zdCBbaywgcF0gb2YgcGllY2VzKSB7XG4gICAgY29uc3QgcGllY2UgPSBwcm9tb3Rpb25zLmdldChrKSB8fCBwO1xuICAgIGFuaW0gPSBhbmltcy5nZXQoayk7XG4gICAgaWYgKCFzYW1lUGllY2VzLmhhcyhrKSkge1xuICAgICAgcE12ZHNldCA9IG1vdmVkUGllY2VzLmdldChwaWVjZU5hbWVPZihwaWVjZSkpO1xuICAgICAgcE12ZCA9IHBNdmRzZXQ/LnBvcCgpO1xuICAgICAgLy8gYSBzYW1lIHBpZWNlIHdhcyBtb3ZlZFxuICAgICAgaWYgKHBNdmQpIHtcbiAgICAgICAgLy8gYXBwbHkgZG9tIGNoYW5nZXNcbiAgICAgICAgcE12ZC5zZ0tleSA9IGs7XG4gICAgICAgIGlmIChwTXZkLnNnRmFkaW5nKSB7XG4gICAgICAgICAgcE12ZC5zZ0ZhZGluZyA9IGZhbHNlO1xuICAgICAgICAgIHBNdmQuY2xhc3NMaXN0LnJlbW92ZSgnZmFkaW5nJyk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgcG9zID0ga2V5MnBvcyhrKTtcbiAgICAgICAgaWYgKGFuaW0pIHtcbiAgICAgICAgICBwTXZkLnNnQW5pbWF0aW5nID0gdHJ1ZTtcbiAgICAgICAgICBwTXZkLmNsYXNzTGlzdC5hZGQoJ2FuaW0nKTtcbiAgICAgICAgICBwb3NbMF0gKz0gYW5pbVsyXTtcbiAgICAgICAgICBwb3NbMV0gKz0gYW5pbVszXTtcbiAgICAgICAgfVxuICAgICAgICB0cmFuc2xhdGVSZWwocE12ZCwgcG9zVG9UcmFuc2xhdGUocG9zLCBhc1NlbnRlKSwgc2NhbGVEb3duKTtcbiAgICAgICAgcE12ZC5zZ1NjYWxlZERvd24gPSBzLnNjYWxlRG93blBpZWNlcztcbiAgICAgIH1cbiAgICAgIC8vIG5vIHBpZWNlIGluIG1vdmVkIG9iajogaW5zZXJ0IHRoZSBuZXcgcGllY2VcbiAgICAgIGVsc2Uge1xuICAgICAgICBjb25zdCBwaWVjZU5vZGUgPSBjcmVhdGVFbCgncGllY2UnLCBwaWVjZU5hbWVPZihwKSkgYXMgc2cuUGllY2VOb2RlO1xuICAgICAgICBjb25zdCBwb3MgPSBrZXkycG9zKGspO1xuXG4gICAgICAgIHBpZWNlTm9kZS5zZ0NvbG9yID0gcC5jb2xvcjtcbiAgICAgICAgcGllY2VOb2RlLnNnUm9sZSA9IHAucm9sZTtcbiAgICAgICAgcGllY2VOb2RlLnNnS2V5ID0gaztcbiAgICAgICAgaWYgKGFuaW0pIHtcbiAgICAgICAgICBwaWVjZU5vZGUuc2dBbmltYXRpbmcgPSB0cnVlO1xuICAgICAgICAgIHBvc1swXSArPSBhbmltWzJdO1xuICAgICAgICAgIHBvc1sxXSArPSBhbmltWzNdO1xuICAgICAgICB9XG4gICAgICAgIHRyYW5zbGF0ZVJlbChwaWVjZU5vZGUsIHBvc1RvVHJhbnNsYXRlKHBvcywgYXNTZW50ZSksIHNjYWxlRG93bik7XG4gICAgICAgIHBpZWNlTm9kZS5zZ1NjYWxlZERvd24gPSBzLnNjYWxlRG93blBpZWNlcztcblxuICAgICAgICBwaWVjZXNFbC5hcHBlbmRDaGlsZChwaWVjZU5vZGUpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuICAvLyByZW1vdmUgYW55IGVsZW1lbnQgdGhhdCByZW1haW5zIGluIHRoZSBtb3ZlZCBzZXRzXG4gIGZvciAoY29uc3Qgbm9kZXMgb2YgbW92ZWRQaWVjZXMudmFsdWVzKCkpIHtcbiAgICBmb3IgKGNvbnN0IG5vZGUgb2Ygbm9kZXMpIHtcbiAgICAgIHBpZWNlc0VsLnJlbW92ZUNoaWxkKG5vZGUpO1xuICAgIH1cbiAgfVxuXG4gIGlmIChwcm9tb3Rpb25FbCkgcmVuZGVyUHJvbW90aW9uKHMsIHByb21vdGlvbkVsKTtcbiAgcmVuZGVyS2V5Ym9hcmQocywgYm9hcmRFbHMpO1xufVxuXG5mdW5jdGlvbiBhcHBlbmRWYWx1ZTxLLCBWPihtYXA6IE1hcDxLLCBWW10+LCBrZXk6IEssIHZhbHVlOiBWKTogdm9pZCB7XG4gIGNvbnN0IGFyciA9IG1hcC5nZXQoa2V5KTtcbiAgaWYgKGFycikgYXJyLnB1c2godmFsdWUpO1xuICBlbHNlIG1hcC5zZXQoa2V5LCBbdmFsdWVdKTtcbn1cblxuZnVuY3Rpb24gY29tcHV0ZVNxdWFyZUNsYXNzZXMoczogU3RhdGUpOiBTcXVhcmVDbGFzc2VzIHtcbiAgY29uc3Qgc3F1YXJlczogU3F1YXJlQ2xhc3NlcyA9IG5ldyBNYXAoKTtcbiAgaWYgKHMua2V5Ym9hcmQuZW5hYmxlZCAmJiAhcy52aWV3T25seSAmJiAhcy5wcm9tb3Rpb24uY3VycmVudCAmJiBpc0tleShzLmtleWJvYXJkLmN1cnJlbnQpKVxuICAgIGFkZFNxdWFyZShcbiAgICAgIHNxdWFyZXMsXG4gICAgICBzLmtleWJvYXJkLmN1cnJlbnQsXG4gICAgICBga2V5Ym9hcmQtY3Vyc29yJHtzLmtleWJvYXJkLmZvY3VzZWQgPyAnIGtleWJvYXJkLWZvY3VzZWQnIDogJyd9YCxcbiAgICApO1xuICBpZiAocy5sYXN0RGVzdHMgJiYgcy5oaWdobGlnaHQubGFzdERlc3RzKVxuICAgIGZvciAoY29uc3QgayBvZiBzLmxhc3REZXN0cykgYWRkU3F1YXJlKHNxdWFyZXMsIGssICdsYXN0LWRlc3QnKTtcbiAgaWYgKHMuY2hlY2tzICYmIHMuaGlnaGxpZ2h0LmNoZWNrKVxuICAgIGZvciAoY29uc3QgY2hlY2sgb2Ygcy5jaGVja3MpIGFkZFNxdWFyZShzcXVhcmVzLCBjaGVjaywgJ2NoZWNrJyk7XG4gIGlmIChzLmhvdmVyZWQpIGFkZFNxdWFyZShzcXVhcmVzLCBzLmhvdmVyZWQsICdob3ZlcicpO1xuICBpZiAocy5zZWxlY3RlZCkge1xuICAgIGlmIChzLmFjdGl2ZUNvbG9yID09PSAnYm90aCcgfHwgcy5hY3RpdmVDb2xvciA9PT0gcy50dXJuQ29sb3IpXG4gICAgICBhZGRTcXVhcmUoc3F1YXJlcywgcy5zZWxlY3RlZCwgJ3NlbGVjdGVkJyk7XG4gICAgZWxzZSBhZGRTcXVhcmUoc3F1YXJlcywgcy5zZWxlY3RlZCwgJ3ByZXNlbGVjdGVkJyk7XG4gICAgaWYgKHMubW92YWJsZS5zaG93RGVzdHMpIHtcbiAgICAgIGNvbnN0IGRlc3RzID0gcy5tb3ZhYmxlLmRlc3RzPy5nZXQocy5zZWxlY3RlZCk7XG4gICAgICBpZiAoZGVzdHMpXG4gICAgICAgIGZvciAoY29uc3QgayBvZiBkZXN0cykge1xuICAgICAgICAgIGFkZFNxdWFyZShzcXVhcmVzLCBrLCBgZGVzdCR7cy5waWVjZXMuaGFzKGspID8gJyBvYycgOiAnJ31gKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAocy5wcmVtb3ZhYmxlLnNob3dEZXN0cykge1xuICAgICAgZm9yIChjb25zdCBrIG9mIHByZW1vdmVEZXN0cyhzLCBzLnNlbGVjdGVkKSkge1xuICAgICAgICBhZGRTcXVhcmUoc3F1YXJlcywgaywgYHByZS1kZXN0JHtzLnBpZWNlcy5oYXMoaykgPyAnIG9jJyA6ICcnfWApO1xuICAgICAgfVxuICAgIH1cbiAgfSBlbHNlIGlmIChzLnNlbGVjdGVkUGllY2UpIHtcbiAgICBpZiAocy5kcm9wcGFibGUuc2hvd0Rlc3RzKSB7XG4gICAgICBjb25zdCBkZXN0cyA9IHMuZHJvcHBhYmxlLmRlc3RzPy5nZXQocGllY2VOYW1lT2Yocy5zZWxlY3RlZFBpZWNlKSk7XG4gICAgICBpZiAoZGVzdHMpXG4gICAgICAgIGZvciAoY29uc3QgayBvZiBkZXN0cykge1xuICAgICAgICAgIGFkZFNxdWFyZShzcXVhcmVzLCBrLCAnZGVzdCcpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGlmIChzLnByZWRyb3BwYWJsZS5zaG93RGVzdHMpIHtcbiAgICAgIGZvciAoY29uc3QgayBvZiBwcmVkcm9wRGVzdHMocywgcy5zZWxlY3RlZFBpZWNlKSkge1xuICAgICAgICBhZGRTcXVhcmUoc3F1YXJlcywgaywgYHByZS1kZXN0JHtzLnBpZWNlcy5oYXMoaykgPyAnIG9jJyA6ICcnfWApO1xuICAgICAgfVxuICAgIH1cbiAgfVxuICBjb25zdCBwcmVtb3ZlID0gcy5wcmVtb3ZhYmxlLmN1cnJlbnQ7XG4gIGlmIChwcmVtb3ZlKSB7XG4gICAgYWRkU3F1YXJlKHNxdWFyZXMsIHByZW1vdmUub3JpZywgJ2N1cnJlbnQtcHJlJyk7XG4gICAgYWRkU3F1YXJlKHNxdWFyZXMsIHByZW1vdmUuZGVzdCwgYGN1cnJlbnQtcHJlJHtwcmVtb3ZlLnByb20gPyAnIHByb20nIDogJyd9YCk7XG4gIH0gZWxzZSBpZiAocy5wcmVkcm9wcGFibGUuY3VycmVudClcbiAgICBhZGRTcXVhcmUoXG4gICAgICBzcXVhcmVzLFxuICAgICAgcy5wcmVkcm9wcGFibGUuY3VycmVudC5rZXksXG4gICAgICBgY3VycmVudC1wcmUke3MucHJlZHJvcHBhYmxlLmN1cnJlbnQucHJvbSA/ICcgcHJvbScgOiAnJ31gLFxuICAgICk7XG5cbiAgZm9yIChjb25zdCBzcWggb2Ygcy5kcmF3YWJsZS5zcXVhcmVzKSB7XG4gICAgYWRkU3F1YXJlKHNxdWFyZXMsIHNxaC5rZXksIHNxaC5jbGFzc05hbWUpO1xuICB9XG5cbiAgcmV0dXJuIHNxdWFyZXM7XG59XG5cbmZ1bmN0aW9uIGFkZFNxdWFyZShzcXVhcmVzOiBTcXVhcmVDbGFzc2VzLCBrZXk6IHNnLktleSwga2xhc3M6IHN0cmluZyk6IHZvaWQge1xuICBjb25zdCBjbGFzc2VzID0gc3F1YXJlcy5nZXQoa2V5KTtcbiAgaWYgKGNsYXNzZXMpIHNxdWFyZXMuc2V0KGtleSwgYCR7Y2xhc3Nlc30gJHtrbGFzc31gKTtcbiAgZWxzZSBzcXVhcmVzLnNldChrZXksIGtsYXNzKTtcbn1cblxuZnVuY3Rpb24gcmVuZGVyUHJvbW90aW9uKHM6IFN0YXRlLCBwcm9tb3Rpb25FbDogSFRNTEVsZW1lbnQpOiB2b2lkIHtcbiAgY29uc3QgY3VyID0gcy5wcm9tb3Rpb24uY3VycmVudDtcbiAgY29uc3Qga2V5ID0gY3VyPy5rZXk7XG4gIGNvbnN0IHBpZWNlcyA9IGN1ciA/IFtjdXIucHJvbW90ZWRQaWVjZSwgY3VyLnBpZWNlXSA6IFtdO1xuICBjb25zdCBoYXNoID0gcHJvbW90aW9uSGFzaCghIWN1ciwga2V5LCBwaWVjZXMpO1xuICBpZiAocy5wcm9tb3Rpb24ucHJldlByb21vdGlvbkhhc2ggPT09IGhhc2gpIHJldHVybjtcbiAgcy5wcm9tb3Rpb24ucHJldlByb21vdGlvbkhhc2ggPSBoYXNoO1xuXG4gIGlmIChrZXkpIHtcbiAgICBjb25zdCBhc1NlbnRlID0gc2VudGVQb3Yocy5vcmllbnRhdGlvbik7XG4gICAgY29uc3QgaW5pdFBvcyA9IGtleTJwb3Moa2V5KTtcbiAgICBjb25zdCBjb2xvciA9IGN1ci5waWVjZS5jb2xvcjtcbiAgICBjb25zdCBwcm9tb3Rpb25TcXVhcmUgPSBjcmVhdGVFbCgnc2ctcHJvbW90aW9uLXNxdWFyZScpO1xuICAgIGNvbnN0IHByb21vdGlvbkNob2ljZXMgPSBjcmVhdGVFbCgnc2ctcHJvbW90aW9uLWNob2ljZXMnKTtcbiAgICBpZiAocy5vcmllbnRhdGlvbiAhPT0gY29sb3IpIHByb21vdGlvbkNob2ljZXMuY2xhc3NMaXN0LmFkZCgncmV2ZXJzZWQnKTtcbiAgICB0cmFuc2xhdGVSZWwocHJvbW90aW9uU3F1YXJlLCBwb3NUb1RyYW5zbGF0ZVJlbChzLmRpbWVuc2lvbnMpKGluaXRQb3MsIGFzU2VudGUpLCAxKTtcblxuICAgIGZvciAoY29uc3QgcCBvZiBwaWVjZXMpIHtcbiAgICAgIGNvbnN0IHBpZWNlTm9kZSA9IGNyZWF0ZUVsKCdwaWVjZScsIHBpZWNlTmFtZU9mKHApKSBhcyBzZy5QaWVjZU5vZGU7XG4gICAgICBwaWVjZU5vZGUuc2dDb2xvciA9IHAuY29sb3I7XG4gICAgICBwaWVjZU5vZGUuc2dSb2xlID0gcC5yb2xlO1xuICAgICAgcHJvbW90aW9uQ2hvaWNlcy5hcHBlbmRDaGlsZChwaWVjZU5vZGUpO1xuICAgIH1cblxuICAgIHByb21vdGlvbkVsLmlubmVySFRNTCA9ICcnO1xuICAgIHByb21vdGlvblNxdWFyZS5hcHBlbmRDaGlsZChwcm9tb3Rpb25DaG9pY2VzKTtcbiAgICBwcm9tb3Rpb25FbC5hcHBlbmRDaGlsZChwcm9tb3Rpb25TcXVhcmUpO1xuICAgIHNldERpc3BsYXkocHJvbW90aW9uRWwsIHRydWUpO1xuICB9IGVsc2Uge1xuICAgIHNldERpc3BsYXkocHJvbW90aW9uRWwsIGZhbHNlKTtcbiAgfVxufVxuXG5mdW5jdGlvbiBwcm9tb3Rpb25IYXNoKGFjdGl2ZTogYm9vbGVhbiwga2V5OiBzZy5LZXkgfCB1bmRlZmluZWQsIHBpZWNlczogc2cuUGllY2VbXSk6IHN0cmluZyB7XG4gIHJldHVybiBbYWN0aXZlLCBrZXksIHBpZWNlcy5tYXAoKHApID0+IHBpZWNlTmFtZU9mKHApKS5qb2luKCcgJyldLmpvaW4oJyAnKTtcbn1cbiIsICJpbXBvcnQgdHlwZSB7IE5vdGF0aW9uIH0gZnJvbSAnLi90eXBlcy5qcyc7XG5cbmV4cG9ydCBmdW5jdGlvbiBjb29yZHMobm90YXRpb246IE5vdGF0aW9uKTogc3RyaW5nW10ge1xuICBzd2l0Y2ggKG5vdGF0aW9uKSB7XG4gICAgY2FzZSAnZGl6aGknOlxuICAgICAgcmV0dXJuIFtcbiAgICAgICAgJycsXG4gICAgICAgICcnLFxuICAgICAgICAnJyxcbiAgICAgICAgJycsXG4gICAgICAgICfkuqUnLFxuICAgICAgICAn5oiMJyxcbiAgICAgICAgJ+mFiScsXG4gICAgICAgICfnlLMnLFxuICAgICAgICAn5pyqJyxcbiAgICAgICAgJ+WNiCcsXG4gICAgICAgICflt7MnLFxuICAgICAgICAn6L6wJyxcbiAgICAgICAgJ+WNrycsXG4gICAgICAgICflr4UnLFxuICAgICAgICAn5LiRJyxcbiAgICAgICAgJ+WtkCcsXG4gICAgICBdO1xuICAgIGNhc2UgJ2phcGFuZXNlJzpcbiAgICAgIHJldHVybiBbXG4gICAgICAgICfljYHlha0nLFxuICAgICAgICAn5Y2B5LqUJyxcbiAgICAgICAgJ+WNgeWbmycsXG4gICAgICAgICfljYHkuIknLFxuICAgICAgICAn5Y2B5LqMJyxcbiAgICAgICAgJ+WNgeS4gCcsXG4gICAgICAgICfljYEnLFxuICAgICAgICAn5LmdJyxcbiAgICAgICAgJ+WFqycsXG4gICAgICAgICfkuIMnLFxuICAgICAgICAn5YWtJyxcbiAgICAgICAgJ+S6lCcsXG4gICAgICAgICflm5snLFxuICAgICAgICAn5LiJJyxcbiAgICAgICAgJ+S6jCcsXG4gICAgICAgICfkuIAnLFxuICAgICAgXTtcbiAgICBjYXNlICdlbmdpbmUnOlxuICAgICAgcmV0dXJuIFsncCcsICdvJywgJ24nLCAnbScsICdsJywgJ2snLCAnaicsICdpJywgJ2gnLCAnZycsICdmJywgJ2UnLCAnZCcsICdjJywgJ2InLCAnYSddO1xuICAgIGNhc2UgJ2hleCc6XG4gICAgICByZXR1cm4gWycxMCcsICdmJywgJ2UnLCAnZCcsICdjJywgJ2InLCAnYScsICc5JywgJzgnLCAnNycsICc2JywgJzUnLCAnNCcsICczJywgJzInLCAnMSddO1xuICAgIGRlZmF1bHQ6XG4gICAgICByZXR1cm4gW1xuICAgICAgICAnMTYnLFxuICAgICAgICAnMTUnLFxuICAgICAgICAnMTQnLFxuICAgICAgICAnMTMnLFxuICAgICAgICAnMTInLFxuICAgICAgICAnMTEnLFxuICAgICAgICAnMTAnLFxuICAgICAgICAnOScsXG4gICAgICAgICc4JyxcbiAgICAgICAgJzcnLFxuICAgICAgICAnNicsXG4gICAgICAgICc1JyxcbiAgICAgICAgJzQnLFxuICAgICAgICAnMycsXG4gICAgICAgICcyJyxcbiAgICAgICAgJzEnLFxuICAgICAgXTtcbiAgfVxufVxuIiwgImltcG9ydCB7IGNvbG9ycyB9IGZyb20gJy4vY29uc3RhbnRzLmpzJztcbmltcG9ydCB7IGNvb3JkcyB9IGZyb20gJy4vY29vcmRzLmpzJztcbmltcG9ydCB7IGNyZWF0ZVNWR0VsZW1lbnQsIHNldEF0dHJpYnV0ZXMgfSBmcm9tICcuL3NoYXBlcy5qcyc7XG5pbXBvcnQgdHlwZSB7IFN0YXRlIH0gZnJvbSAnLi9zdGF0ZS5qcyc7XG5pbXBvcnQgdHlwZSB7XG4gIEJvYXJkRWxlbWVudHMsXG4gIENvbG9yLFxuICBEaW1lbnNpb25zLFxuICBIYW5kRWxlbWVudHMsXG4gIFBpZWNlTm9kZSxcbiAgUm9sZVN0cmluZyxcbiAgU2hhcGVzRWxlbWVudHMsXG4gIFNxdWFyZU5vZGUsXG59IGZyb20gJy4vdHlwZXMuanMnO1xuaW1wb3J0IHsgY3JlYXRlRWwsIG9wcG9zaXRlLCBwaWVjZU5hbWVPZiwgcG9zMmtleSwgc2V0RGlzcGxheSB9IGZyb20gJy4vdXRpbC5qcyc7XG5cbmV4cG9ydCBmdW5jdGlvbiB3cmFwQm9hcmQoYm9hcmRXcmFwOiBIVE1MRWxlbWVudCwgczogU3RhdGUpOiBCb2FyZEVsZW1lbnRzIHtcbiAgLy8gLnNnLXdyYXAgKGVsZW1lbnQgcGFzc2VkIHRvIFNob2dpZ3JvdW5kKVxuICAvLyAgICAgc2ctaGFuZC13cmFwXG4gIC8vICAgICBzZy1ib2FyZFxuICAvLyAgICAgICBzZy1zcXVhcmVzXG4gIC8vICAgICAgIHNnLXBpZWNlc1xuICAvLyAgICAgICBwaWVjZSBkcmFnZ2luZ1xuICAvLyAgICAgICBzZy1wcm9tb3Rpb25cbiAgLy8gICAgICAgc2ctc3F1YXJlLW92ZXJcbiAgLy8gICAgICAgc3ZnLnNnLXNoYXBlc1xuICAvLyAgICAgICAgIGRlZnNcbiAgLy8gICAgICAgICBnXG4gIC8vICAgICAgIHN2Zy5zZy1jdXN0b20tc3Znc1xuICAvLyAgICAgICAgIGdcbiAgLy8gICAgIHNnLWhhbmQtd3JhcFxuICAvLyAgICAgc2ctZnJlZS1waWVjZXNcbiAgLy8gICAgICAgY29vcmRzLnJhbmtzXG4gIC8vICAgICAgIGNvb3Jkcy5maWxlc1xuXG4gIGNvbnN0IGJvYXJkID0gY3JlYXRlRWwoJ3NnLWJvYXJkJyk7XG5cbiAgY29uc3Qgc3F1YXJlcyA9IHJlbmRlclNxdWFyZXMocy5kaW1lbnNpb25zLCBzLm9yaWVudGF0aW9uKTtcbiAgYm9hcmQuYXBwZW5kQ2hpbGQoc3F1YXJlcyk7XG5cbiAgY29uc3QgcGllY2VzID0gY3JlYXRlRWwoJ3NnLXBpZWNlcycpO1xuICBib2FyZC5hcHBlbmRDaGlsZChwaWVjZXMpO1xuXG4gIGxldCBkcmFnZ2VkOiBQaWVjZU5vZGUgfCB1bmRlZmluZWQ7XG4gIGxldCBwcm9tb3Rpb246IEhUTUxFbGVtZW50IHwgdW5kZWZpbmVkO1xuICBsZXQgc3F1YXJlT3ZlcjogSFRNTEVsZW1lbnQgfCB1bmRlZmluZWQ7XG4gIGlmICghcy52aWV3T25seSkge1xuICAgIGRyYWdnZWQgPSBjcmVhdGVFbCgncGllY2UnKSBhcyBQaWVjZU5vZGU7XG4gICAgc2V0RGlzcGxheShkcmFnZ2VkLCBmYWxzZSk7XG4gICAgYm9hcmQuYXBwZW5kQ2hpbGQoZHJhZ2dlZCk7XG5cbiAgICBwcm9tb3Rpb24gPSBjcmVhdGVFbCgnc2ctcHJvbW90aW9uJyk7XG4gICAgc2V0RGlzcGxheShwcm9tb3Rpb24sIGZhbHNlKTtcbiAgICBib2FyZC5hcHBlbmRDaGlsZChwcm9tb3Rpb24pO1xuXG4gICAgc3F1YXJlT3ZlciA9IGNyZWF0ZUVsKCdzZy1zcXVhcmUtb3ZlcicpO1xuICAgIHNldERpc3BsYXkoc3F1YXJlT3ZlciwgZmFsc2UpO1xuICAgIGJvYXJkLmFwcGVuZENoaWxkKHNxdWFyZU92ZXIpO1xuICB9XG5cbiAgbGV0IHNoYXBlczogU2hhcGVzRWxlbWVudHMgfCB1bmRlZmluZWQ7XG4gIGlmIChzLmRyYXdhYmxlLnZpc2libGUpIHtcbiAgICBjb25zdCBzdmcgPSBzZXRBdHRyaWJ1dGVzKGNyZWF0ZVNWR0VsZW1lbnQoJ3N2ZycpLCB7XG4gICAgICBjbGFzczogJ3NnLXNoYXBlcycsXG4gICAgICB2aWV3Qm94OiBgLSR7cy5zcXVhcmVSYXRpb1swXSAvIDJ9IC0ke3Muc3F1YXJlUmF0aW9bMV0gLyAyfSAke3MuZGltZW5zaW9ucy5maWxlcyAqIHMuc3F1YXJlUmF0aW9bMF19ICR7XG4gICAgICAgIHMuZGltZW5zaW9ucy5yYW5rcyAqIHMuc3F1YXJlUmF0aW9bMV1cbiAgICAgIH1gLFxuICAgIH0pO1xuICAgIHN2Zy5hcHBlbmRDaGlsZChjcmVhdGVTVkdFbGVtZW50KCdkZWZzJykpO1xuICAgIHN2Zy5hcHBlbmRDaGlsZChjcmVhdGVTVkdFbGVtZW50KCdnJykpO1xuXG4gICAgY29uc3QgY3VzdG9tU3ZnID0gc2V0QXR0cmlidXRlcyhjcmVhdGVTVkdFbGVtZW50KCdzdmcnKSwge1xuICAgICAgY2xhc3M6ICdzZy1jdXN0b20tc3ZncycsXG4gICAgICB2aWV3Qm94OiBgMCAwICR7cy5kaW1lbnNpb25zLmZpbGVzICogcy5zcXVhcmVSYXRpb1swXX0gJHtzLmRpbWVuc2lvbnMucmFua3MgKiBzLnNxdWFyZVJhdGlvWzFdfWAsXG4gICAgfSk7XG4gICAgY3VzdG9tU3ZnLmFwcGVuZENoaWxkKGNyZWF0ZVNWR0VsZW1lbnQoJ2cnKSk7XG5cbiAgICBjb25zdCBmcmVlUGllY2VzID0gY3JlYXRlRWwoJ3NnLWZyZWUtcGllY2VzJyk7XG5cbiAgICBib2FyZC5hcHBlbmRDaGlsZChzdmcpO1xuICAgIGJvYXJkLmFwcGVuZENoaWxkKGN1c3RvbVN2Zyk7XG4gICAgYm9hcmQuYXBwZW5kQ2hpbGQoZnJlZVBpZWNlcyk7XG5cbiAgICBzaGFwZXMgPSB7XG4gICAgICBzdmcsXG4gICAgICBmcmVlUGllY2VzLFxuICAgICAgY3VzdG9tU3ZnLFxuICAgIH07XG4gIH1cblxuICBpZiAocy5jb29yZGluYXRlcy5lbmFibGVkKSB7XG4gICAgY29uc3Qgb3JpZW50Q2xhc3MgPSBzLm9yaWVudGF0aW9uID09PSAnZ290ZScgPyAnIGdvdGUnIDogJyc7XG4gICAgY29uc3QgcmFua3MgPSBjb29yZHMocy5jb29yZGluYXRlcy5yYW5rcyk7XG4gICAgY29uc3QgZmlsZXMgPSBjb29yZHMocy5jb29yZGluYXRlcy5maWxlcyk7XG4gICAgYm9hcmQuYXBwZW5kQ2hpbGQocmVuZGVyQ29vcmRzKHJhbmtzLCBgcmFua3Mke29yaWVudENsYXNzfWAsIHMuZGltZW5zaW9ucy5yYW5rcykpO1xuICAgIGJvYXJkLmFwcGVuZENoaWxkKHJlbmRlckNvb3JkcyhmaWxlcywgYGZpbGVzJHtvcmllbnRDbGFzc31gLCBzLmRpbWVuc2lvbnMuZmlsZXMpKTtcbiAgfVxuXG4gIGJvYXJkV3JhcC5pbm5lckhUTUwgPSAnJztcblxuICBjb25zdCBkaW1DbHMgPSBgZC0ke3MuZGltZW5zaW9ucy5maWxlc314JHtzLmRpbWVuc2lvbnMucmFua3N9YDtcblxuICAvLyByZW1vdmUgYWxsIG90aGVyIGRpbWVuc2lvbiBjbGFzc2VzXG4gIGZvciAoY29uc3QgYyBvZiBBcnJheS5mcm9tKGJvYXJkV3JhcC5jbGFzc0xpc3QpKSB7XG4gICAgaWYgKC9eZC1cXGQreFxcZCskLy50ZXN0KGMpICYmIGMgIT09IGRpbUNscykgYm9hcmRXcmFwLmNsYXNzTGlzdC5yZW1vdmUoYyk7XG4gIH1cblxuICAvLyBlbnN1cmUgdGhlIHNnLXdyYXAgY2xhc3MgYW5kIGRpbWVuc2lvbnMgY2xhc3MgaXMgc2V0IGJlZm9yZWhhbmQgdG8gYXZvaWQgcmVjb21wdXRpbmcgc3R5bGVzXG4gIGJvYXJkV3JhcC5jbGFzc0xpc3QuYWRkKCdzZy13cmFwJywgZGltQ2xzKTtcblxuICBmb3IgKGNvbnN0IGMgb2YgY29sb3JzKSBib2FyZFdyYXAuY2xhc3NMaXN0LnRvZ2dsZShgb3JpZW50YXRpb24tJHtjfWAsIHMub3JpZW50YXRpb24gPT09IGMpO1xuICBib2FyZFdyYXAuY2xhc3NMaXN0LnRvZ2dsZSgnbWFuaXB1bGFibGUnLCAhcy52aWV3T25seSk7XG5cbiAgYm9hcmRXcmFwLmFwcGVuZENoaWxkKGJvYXJkKTtcblxuICBsZXQgaGFuZHM6IEhhbmRFbGVtZW50cyB8IHVuZGVmaW5lZDtcbiAgaWYgKHMuaGFuZHMuaW5saW5lZCkge1xuICAgIGNvbnN0IGhhbmRXcmFwVG9wID0gY3JlYXRlRWwoJ3NnLWhhbmQtd3JhcCcsICdpbmxpbmVkJyk7XG4gICAgY29uc3QgaGFuZFdyYXBCb3R0b20gPSBjcmVhdGVFbCgnc2ctaGFuZC13cmFwJywgJ2lubGluZWQnKTtcbiAgICBib2FyZFdyYXAuaW5zZXJ0QmVmb3JlKGhhbmRXcmFwQm90dG9tLCBib2FyZC5uZXh0RWxlbWVudFNpYmxpbmcpO1xuICAgIGJvYXJkV3JhcC5pbnNlcnRCZWZvcmUoaGFuZFdyYXBUb3AsIGJvYXJkKTtcbiAgICBoYW5kcyA9IHtcbiAgICAgIHRvcDogaGFuZFdyYXBUb3AsXG4gICAgICBib3R0b206IGhhbmRXcmFwQm90dG9tLFxuICAgIH07XG4gIH1cblxuICByZXR1cm4ge1xuICAgIGJvYXJkLFxuICAgIHNxdWFyZXMsXG4gICAgcGllY2VzLFxuICAgIHByb21vdGlvbixcbiAgICBzcXVhcmVPdmVyLFxuICAgIGRyYWdnZWQsXG4gICAgc2hhcGVzLFxuICAgIGhhbmRzLFxuICB9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gd3JhcEhhbmQoaGFuZFdyYXA6IEhUTUxFbGVtZW50LCBwb3M6ICd0b3AnIHwgJ2JvdHRvbScsIHM6IFN0YXRlKTogSFRNTEVsZW1lbnQge1xuICBjb25zdCBoYW5kID0gcmVuZGVySGFuZChwb3MgPT09ICd0b3AnID8gb3Bwb3NpdGUocy5vcmllbnRhdGlvbikgOiBzLm9yaWVudGF0aW9uLCBzLmhhbmRzLnJvbGVzKTtcbiAgaGFuZFdyYXAuaW5uZXJIVE1MID0gJyc7XG5cbiAgY29uc3Qgcm9sZUNudENscyA9IGByLSR7cy5oYW5kcy5yb2xlcy5sZW5ndGh9YDtcblxuICAvLyByZW1vdmUgYWxsIG90aGVyIHJvbGUgY291bnQgY2xhc3Nlc1xuICBmb3IgKGNvbnN0IGMgb2YgQXJyYXkuZnJvbShoYW5kV3JhcC5jbGFzc0xpc3QpKSB7XG4gICAgaWYgKC9eci1cXGQrJC8udGVzdChjKSAmJiBjICE9PSByb2xlQ250Q2xzKSBoYW5kV3JhcC5jbGFzc0xpc3QucmVtb3ZlKGMpO1xuICB9XG5cbiAgLy8gZW5zdXJlIHRoZSBzZy1oYW5kLXdyYXAgY2xhc3MsIGhhbmQgcG9zIGNsYXNzIGFuZCByb2xlIG51bWJlciBjbGFzcyBpcyBzZXQgYmVmb3JlaGFuZCB0byBhdm9pZCByZWNvbXB1dGluZyBzdHlsZXNcbiAgaGFuZFdyYXAuY2xhc3NMaXN0LmFkZCgnc2ctaGFuZC13cmFwJywgYGhhbmQtJHtwb3N9YCwgcm9sZUNudENscyk7XG4gIGhhbmRXcmFwLmFwcGVuZENoaWxkKGhhbmQpO1xuXG4gIGZvciAoY29uc3QgYyBvZiBjb2xvcnMpIGhhbmRXcmFwLmNsYXNzTGlzdC50b2dnbGUoYG9yaWVudGF0aW9uLSR7Y31gLCBzLm9yaWVudGF0aW9uID09PSBjKTtcbiAgaGFuZFdyYXAuY2xhc3NMaXN0LnRvZ2dsZSgnbWFuaXB1bGFibGUnLCAhcy52aWV3T25seSk7XG5cbiAgcmV0dXJuIGhhbmQ7XG59XG5cbmZ1bmN0aW9uIHJlbmRlckNvb3JkcyhlbGVtczogcmVhZG9ubHkgc3RyaW5nW10sIGNsYXNzTmFtZTogc3RyaW5nLCB0cmltOiBudW1iZXIpOiBIVE1MRWxlbWVudCB7XG4gIGNvbnN0IGVsID0gY3JlYXRlRWwoJ2Nvb3JkcycsIGNsYXNzTmFtZSk7XG4gIGxldCBmOiBIVE1MRWxlbWVudDtcbiAgZm9yIChjb25zdCBlbGVtIG9mIGVsZW1zLnNsaWNlKC10cmltKSkge1xuICAgIGYgPSBjcmVhdGVFbCgnY29vcmQnKTtcbiAgICBmLnRleHRDb250ZW50ID0gZWxlbTtcbiAgICBlbC5hcHBlbmRDaGlsZChmKTtcbiAgfVxuICByZXR1cm4gZWw7XG59XG5cbmZ1bmN0aW9uIHJlbmRlclNxdWFyZXMoZGltczogRGltZW5zaW9ucywgb3JpZW50YXRpb246IENvbG9yKTogSFRNTEVsZW1lbnQge1xuICBjb25zdCBzcXVhcmVzID0gY3JlYXRlRWwoJ3NnLXNxdWFyZXMnKTtcblxuICBmb3IgKGxldCBpID0gMDsgaSA8IGRpbXMucmFua3MgKiBkaW1zLmZpbGVzOyBpKyspIHtcbiAgICBjb25zdCBzcSA9IGNyZWF0ZUVsKCdzcScpIGFzIFNxdWFyZU5vZGU7XG4gICAgc3Euc2dLZXkgPVxuICAgICAgb3JpZW50YXRpb24gPT09ICdzZW50ZSdcbiAgICAgICAgPyBwb3Mya2V5KFtkaW1zLmZpbGVzIC0gMSAtIChpICUgZGltcy5maWxlcyksIE1hdGguZmxvb3IoaSAvIGRpbXMuZmlsZXMpXSlcbiAgICAgICAgOiBwb3Mya2V5KFtpICUgZGltcy5maWxlcywgZGltcy5yYW5rcyAtIDEgLSBNYXRoLmZsb29yKGkgLyBkaW1zLmZpbGVzKV0pO1xuICAgIHNxdWFyZXMuYXBwZW5kQ2hpbGQoc3EpO1xuICB9XG5cbiAgcmV0dXJuIHNxdWFyZXM7XG59XG5cbmZ1bmN0aW9uIHJlbmRlckhhbmQoY29sb3I6IENvbG9yLCByb2xlczogUm9sZVN0cmluZ1tdKTogSFRNTEVsZW1lbnQge1xuICBjb25zdCBoYW5kID0gY3JlYXRlRWwoJ3NnLWhhbmQnKTtcbiAgZm9yIChjb25zdCByb2xlIG9mIHJvbGVzKSB7XG4gICAgY29uc3QgcGllY2UgPSB7IHJvbGU6IHJvbGUsIGNvbG9yOiBjb2xvciB9O1xuICAgIGNvbnN0IHdyYXBFbCA9IGNyZWF0ZUVsKCdzZy1ocC13cmFwJyk7XG4gICAgY29uc3QgcGllY2VFbCA9IGNyZWF0ZUVsKCdwaWVjZScsIHBpZWNlTmFtZU9mKHBpZWNlKSkgYXMgUGllY2VOb2RlO1xuICAgIHBpZWNlRWwuc2dDb2xvciA9IGNvbG9yO1xuICAgIHBpZWNlRWwuc2dSb2xlID0gcm9sZTtcbiAgICB3cmFwRWwuYXBwZW5kQ2hpbGQocGllY2VFbCk7XG4gICAgaGFuZC5hcHBlbmRDaGlsZCh3cmFwRWwpO1xuICB9XG4gIHJldHVybiBoYW5kO1xufVxuIiwgImltcG9ydCAqIGFzIGV2ZW50cyBmcm9tICcuL2V2ZW50cy5qcyc7XG5pbXBvcnQgeyByZW5kZXJIYW5kIH0gZnJvbSAnLi9oYW5kcy5qcyc7XG5pbXBvcnQgeyByZW5kZXIgfSBmcm9tICcuL3JlbmRlci5qcyc7XG5pbXBvcnQgdHlwZSB7IFN0YXRlIH0gZnJvbSAnLi9zdGF0ZS5qcyc7XG5pbXBvcnQgdHlwZSB7IFdyYXBFbGVtZW50cywgV3JhcEVsZW1lbnRzQm9vbGVhbiB9IGZyb20gJy4vdHlwZXMuanMnO1xuaW1wb3J0IHsgd3JhcEJvYXJkLCB3cmFwSGFuZCB9IGZyb20gJy4vd3JhcC5qcyc7XG5cbmZ1bmN0aW9uIGF0dGFjaEJvYXJkKHN0YXRlOiBTdGF0ZSwgYm9hcmRXcmFwOiBIVE1MRWxlbWVudCk6IHZvaWQge1xuICBjb25zdCByZXN0b3JlRm9jdXMgPVxuICAgIHN0YXRlLmtleWJvYXJkLmVuYWJsZWQgJiZcbiAgICAhc3RhdGUudmlld09ubHkgJiZcbiAgICBzdGF0ZS5kb20uZWxlbWVudHMuYm9hcmQ/LmJvYXJkID09PSBkb2N1bWVudC5hY3RpdmVFbGVtZW50O1xuICBkZXRhY2hFbGVtZW50cyh7IGJvYXJkOiB0cnVlIH0sIHN0YXRlLCB0cnVlKTtcbiAgY29uc3QgZWxlbWVudHMgPSB3cmFwQm9hcmQoYm9hcmRXcmFwLCBzdGF0ZSk7XG5cbiAgLy8gaW4gY2FzZSBvZiBpbmxpbmVkIGhhbmRzXG4gIGlmIChlbGVtZW50cy5oYW5kcykgYXR0YWNoSGFuZHMoc3RhdGUsIGVsZW1lbnRzLmhhbmRzLnRvcCwgZWxlbWVudHMuaGFuZHMuYm90dG9tKTtcblxuICBzdGF0ZS5kb20ud3JhcEVsZW1lbnRzLmJvYXJkID0gYm9hcmRXcmFwO1xuICBzdGF0ZS5kb20uZWxlbWVudHMuYm9hcmQgPSBlbGVtZW50cztcbiAgc3RhdGUuZG9tLmJvdW5kcy5ib2FyZC5ib3VuZHMuY2xlYXIoKTtcblxuICBzdGF0ZS5kb20uZWxlbWVudFVuYmluZHMuc2V0KGVsZW1lbnRzLmJvYXJkLCBldmVudHMuYmluZEJvYXJkKHN0YXRlLCBlbGVtZW50cykpO1xuXG4gIHN0YXRlLmRyYXdhYmxlLnByZXZTdmdIYXNoID0gJyc7XG4gIHN0YXRlLnByb21vdGlvbi5wcmV2UHJvbW90aW9uSGFzaCA9ICcnO1xuXG4gIHJlbmRlcihzdGF0ZSwgZWxlbWVudHMpO1xuICBpZiAocmVzdG9yZUZvY3VzKSBlbGVtZW50cy5ib2FyZC5mb2N1cyh7IHByZXZlbnRTY3JvbGw6IHRydWUgfSk7XG59XG5cbmZ1bmN0aW9uIGF0dGFjaEhhbmRzKHN0YXRlOiBTdGF0ZSwgaGFuZFRvcFdyYXA/OiBIVE1MRWxlbWVudCwgaGFuZEJvdHRvbVdyYXA/OiBIVE1MRWxlbWVudCk6IHZvaWQge1xuICBpZiAoaGFuZFRvcFdyYXApIHN0YXRlLmRvbS5lbGVtZW50cy5oYW5kcz8udG9wPy5yZW1vdmUoKTtcbiAgaWYgKGhhbmRCb3R0b21XcmFwKSBzdGF0ZS5kb20uZWxlbWVudHMuaGFuZHM/LmJvdHRvbT8ucmVtb3ZlKCk7XG4gIGRldGFjaEVsZW1lbnRzKHsgaGFuZHM6IHsgdG9wOiAhIWhhbmRUb3BXcmFwLCBib3R0b206ICEhaGFuZEJvdHRvbVdyYXAgfSB9LCBzdGF0ZSwgdHJ1ZSk7XG4gIGlmICghc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzKSBzdGF0ZS5kb20uZWxlbWVudHMuaGFuZHMgPSB7fTtcblxuICBpZiAoaGFuZFRvcFdyYXApIHtcbiAgICBjb25zdCBoYW5kVG9wID0gd3JhcEhhbmQoaGFuZFRvcFdyYXAsICd0b3AnLCBzdGF0ZSk7XG4gICAgc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzLnRvcCA9IGhhbmRUb3A7XG4gICAgc3RhdGUuZG9tLmVsZW1lbnRVbmJpbmRzLnNldChoYW5kVG9wLCBldmVudHMuYmluZEhhbmQoc3RhdGUsIGhhbmRUb3ApKTtcbiAgICByZW5kZXJIYW5kKHN0YXRlLCBoYW5kVG9wKTtcbiAgfVxuICBpZiAoaGFuZEJvdHRvbVdyYXApIHtcbiAgICBjb25zdCBoYW5kQm90dG9tID0gd3JhcEhhbmQoaGFuZEJvdHRvbVdyYXAsICdib3R0b20nLCBzdGF0ZSk7XG4gICAgc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzLmJvdHRvbSA9IGhhbmRCb3R0b207XG4gICAgc3RhdGUuZG9tLmVsZW1lbnRVbmJpbmRzLnNldChoYW5kQm90dG9tLCBldmVudHMuYmluZEhhbmQoc3RhdGUsIGhhbmRCb3R0b20pKTtcbiAgICByZW5kZXJIYW5kKHN0YXRlLCBoYW5kQm90dG9tKTtcbiAgfVxuXG4gIGlmIChoYW5kVG9wV3JhcCB8fCBoYW5kQm90dG9tV3JhcCkge1xuICAgIHN0YXRlLmRvbS5ib3VuZHMuaGFuZHMuYm91bmRzLmNsZWFyKCk7XG4gICAgc3RhdGUuZG9tLmJvdW5kcy5oYW5kcy5waWVjZUJvdW5kcy5jbGVhcigpO1xuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWRyYXdBbGwod3JhcEVsZW1lbnRzOiBXcmFwRWxlbWVudHMsIHN0YXRlOiBTdGF0ZSk6IHZvaWQge1xuICBpZiAoc3RhdGUuZG9tLmRlc3Ryb3llZCkgcmV0dXJuO1xuICBpZiAod3JhcEVsZW1lbnRzLmhhbmRzKSB7XG4gICAgaWYgKCFzdGF0ZS5kb20ud3JhcEVsZW1lbnRzLmhhbmRzKSBzdGF0ZS5kb20ud3JhcEVsZW1lbnRzLmhhbmRzID0ge307XG4gICAgaWYgKHdyYXBFbGVtZW50cy5oYW5kcy50b3ApIHN0YXRlLmRvbS53cmFwRWxlbWVudHMuaGFuZHMudG9wID0gd3JhcEVsZW1lbnRzLmhhbmRzLnRvcDtcbiAgICBpZiAod3JhcEVsZW1lbnRzLmhhbmRzLmJvdHRvbSkgc3RhdGUuZG9tLndyYXBFbGVtZW50cy5oYW5kcy5ib3R0b20gPSB3cmFwRWxlbWVudHMuaGFuZHMuYm90dG9tO1xuICB9XG4gIGlmICh3cmFwRWxlbWVudHMuYm9hcmQpIGF0dGFjaEJvYXJkKHN0YXRlLCB3cmFwRWxlbWVudHMuYm9hcmQpO1xuICBpZiAod3JhcEVsZW1lbnRzLmhhbmRzICYmICFzdGF0ZS5oYW5kcy5pbmxpbmVkKVxuICAgIGF0dGFjaEhhbmRzKHN0YXRlLCB3cmFwRWxlbWVudHMuaGFuZHMudG9wLCB3cmFwRWxlbWVudHMuaGFuZHMuYm90dG9tKTtcbiAgZWxzZSBpZiAoc3RhdGUuaGFuZHMuaW5saW5lZCAmJiAhc3RhdGUuZG9tLmVsZW1lbnRzLmJvYXJkKSB7XG4gICAgc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzPy50b3A/LnJlbW92ZSgpO1xuICAgIHN0YXRlLmRvbS5lbGVtZW50cy5oYW5kcz8uYm90dG9tPy5yZW1vdmUoKTtcbiAgICBkZXRhY2hFbGVtZW50cyh7IGhhbmRzOiB7IHRvcDogdHJ1ZSwgYm90dG9tOiB0cnVlIH0gfSwgc3RhdGUsIHRydWUpO1xuICB9XG5cbiAgLy8gc2hhcGVzIG1pZ2h0IGRlcGVuZCBib3RoIG9uIGJvYXJkIGFuZCBoYW5kcyAtIHJlZHJhdyBvbmx5IGFmdGVyIGJvdGggYXJlIGRvbmVcbiAgc3RhdGUuZG9tLnJlZHJhd1NoYXBlcygpO1xuXG4gIGNvbnN0IGhhbmRzID1cbiAgICBzdGF0ZS5oYW5kcy5pbmxpbmVkICYmIHdyYXBFbGVtZW50cy5ib2FyZFxuICAgICAgPyBzdGF0ZS5kb20uZWxlbWVudHMuYm9hcmQ/LmhhbmRzXG4gICAgICA6IHdyYXBFbGVtZW50cy5oYW5kcztcbiAgaWYgKHN0YXRlLmV2ZW50cy5pbnNlcnQpXG4gICAgc3RhdGUuZXZlbnRzLmluc2VydCh3cmFwRWxlbWVudHMuYm9hcmQgJiYgc3RhdGUuZG9tLmVsZW1lbnRzLmJvYXJkLCB7XG4gICAgICB0b3A6IGhhbmRzPy50b3AgJiYgc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzPy50b3AsXG4gICAgICBib3R0b206IGhhbmRzPy5ib3R0b20gJiYgc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzPy5ib3R0b20sXG4gICAgfSk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBkZXRhY2hFbGVtZW50cyhcbiAgd2ViOiBXcmFwRWxlbWVudHNCb29sZWFuLFxuICBzdGF0ZTogU3RhdGUsXG4gIGtlZXBXcmFwRWxlbWVudHMgPSBmYWxzZSxcbik6IHZvaWQge1xuICBjb25zdCBpbmxpbmVIYW5kcyA9IHdlYi5ib2FyZCA/IHN0YXRlLmRvbS5lbGVtZW50cy5ib2FyZD8uaGFuZHMgOiB1bmRlZmluZWQ7XG4gIGNvbnN0IGRldGFjaFRvcCA9XG4gICAgd2ViLmhhbmRzPy50b3AgfHxcbiAgICAoISFpbmxpbmVIYW5kcz8udG9wICYmIGlubGluZUhhbmRzLnRvcC5maXJzdEVsZW1lbnRDaGlsZCA9PT0gc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzPy50b3ApO1xuICBjb25zdCBkZXRhY2hCb3R0b20gPVxuICAgIHdlYi5oYW5kcz8uYm90dG9tIHx8XG4gICAgKCEhaW5saW5lSGFuZHM/LmJvdHRvbSAmJlxuICAgICAgaW5saW5lSGFuZHMuYm90dG9tLmZpcnN0RWxlbWVudENoaWxkID09PSBzdGF0ZS5kb20uZWxlbWVudHMuaGFuZHM/LmJvdHRvbSk7XG4gIGlmICgha2VlcFdyYXBFbGVtZW50cykge1xuICAgIGlmICh3ZWIuYm9hcmQpIHN0YXRlLmRvbS53cmFwRWxlbWVudHMuYm9hcmQgPSB1bmRlZmluZWQ7XG4gICAgaWYgKHdlYi5oYW5kcz8udG9wICYmIHN0YXRlLmRvbS53cmFwRWxlbWVudHMuaGFuZHMpXG4gICAgICBzdGF0ZS5kb20ud3JhcEVsZW1lbnRzLmhhbmRzLnRvcCA9IHVuZGVmaW5lZDtcbiAgICBpZiAod2ViLmhhbmRzPy5ib3R0b20gJiYgc3RhdGUuZG9tLndyYXBFbGVtZW50cy5oYW5kcylcbiAgICAgIHN0YXRlLmRvbS53cmFwRWxlbWVudHMuaGFuZHMuYm90dG9tID0gdW5kZWZpbmVkO1xuICB9XG4gIGlmICh3ZWIuYm9hcmQpIHtcbiAgICBpZiAoc3RhdGUuZG9tLmVsZW1lbnRzLmJvYXJkKSB1bmJpbmRFbGVtZW50KHN0YXRlLCBzdGF0ZS5kb20uZWxlbWVudHMuYm9hcmQuYm9hcmQpO1xuICAgIHN0YXRlLmRvbS5lbGVtZW50cy5ib2FyZCA9IHVuZGVmaW5lZDtcbiAgICBzdGF0ZS5kb20uYm91bmRzLmJvYXJkLmJvdW5kcy5jbGVhcigpO1xuICB9XG4gIGlmIChzdGF0ZS5kb20uZWxlbWVudHMuaGFuZHMpIHtcbiAgICBpZiAoZGV0YWNoVG9wKSB7XG4gICAgICBpZiAoc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzLnRvcCkgdW5iaW5kRWxlbWVudChzdGF0ZSwgc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzLnRvcCk7XG4gICAgICBzdGF0ZS5kb20uZWxlbWVudHMuaGFuZHMudG9wID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBpZiAoZGV0YWNoQm90dG9tKSB7XG4gICAgICBpZiAoc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzLmJvdHRvbSkgdW5iaW5kRWxlbWVudChzdGF0ZSwgc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzLmJvdHRvbSk7XG4gICAgICBzdGF0ZS5kb20uZWxlbWVudHMuaGFuZHMuYm90dG9tID0gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBpZiAoZGV0YWNoVG9wIHx8IGRldGFjaEJvdHRvbSkge1xuICAgICAgc3RhdGUuZG9tLmJvdW5kcy5oYW5kcy5ib3VuZHMuY2xlYXIoKTtcbiAgICAgIHN0YXRlLmRvbS5ib3VuZHMuaGFuZHMucGllY2VCb3VuZHMuY2xlYXIoKTtcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gdW5iaW5kRWxlbWVudChzdGF0ZTogU3RhdGUsIGVsOiBIVE1MRWxlbWVudCk6IHZvaWQge1xuICBzdGF0ZS5kb20uZWxlbWVudFVuYmluZHMuZ2V0KGVsKT8uKCk7XG4gIHN0YXRlLmRvbS5lbGVtZW50VW5iaW5kcy5kZWxldGUoZWwpO1xuICBzdGF0ZS5kb20ucmVzaXplT2JzZXJ2ZXI/LnVub2JzZXJ2ZShlbCk7XG59XG4iLCAiaW1wb3J0IHsgYW5pbSwgcmVuZGVyIH0gZnJvbSAnLi9hbmltLmpzJztcbmltcG9ydCAqIGFzIGJvYXJkIGZyb20gJy4vYm9hcmQuanMnO1xuaW1wb3J0IHR5cGUgeyBDb25maWcgfSBmcm9tICcuL2NvbmZpZy5qcyc7XG5pbXBvcnQgeyBhcHBseUFuaW1hdGlvbiwgY29uZmlndXJlIH0gZnJvbSAnLi9jb25maWcuanMnO1xuaW1wb3J0IHsgZGV0YWNoRWxlbWVudHMsIHJlZHJhd0FsbCB9IGZyb20gJy4vZG9tLmpzJztcbmltcG9ydCB7IGNhbmNlbCBhcyBkcmFnQ2FuY2VsLCBkcmFnTmV3UGllY2UgfSBmcm9tICcuL2RyYWcuanMnO1xuaW1wb3J0IHR5cGUgeyBEcmF3U2hhcGUsIFNxdWFyZUhpZ2hsaWdodCB9IGZyb20gJy4vZHJhdy5qcyc7XG5pbXBvcnQgeyBiaW5kRG9jdW1lbnQsIGNsZWFyQm91bmRzLCByZWZyZXNoQm91bmRzIH0gZnJvbSAnLi9ldmVudHMuanMnO1xuaW1wb3J0IHsgYWRkVG9IYW5kLCByZW1vdmVGcm9tSGFuZCB9IGZyb20gJy4vaGFuZHMuanMnO1xuaW1wb3J0IHsgYm9hcmRUb1NmZW4sIGhhbmRzVG9TZmVuLCBpbmZlckRpbWVuc2lvbnMgfSBmcm9tICcuL3NmZW4uanMnO1xuaW1wb3J0IHR5cGUgeyBTdGF0ZSB9IGZyb20gJy4vc3RhdGUuanMnO1xuaW1wb3J0IHR5cGUgKiBhcyBzZyBmcm9tICcuL3R5cGVzLmpzJztcblxuZXhwb3J0IGludGVyZmFjZSBBcGkge1xuICAvLyBhdHRhY2ggZWxlbWVudHMgdG8gY3VycmVudCBzZyBpbnN0YW5jZVxuICBhdHRhY2god3JhcEVsZW1lbnRzOiBzZy5XcmFwRWxlbWVudHMpOiB2b2lkO1xuXG4gIC8vIGRldGFjaCBlbGVtZW50cyBmcm9tIGN1cnJlbnQgc2cgaW5zdGFuY2VcbiAgZGV0YWNoKHdyYXBFbGVtZW50c0Jvb2xlYW46IHNnLldyYXBFbGVtZW50c0Jvb2xlYW4pOiB2b2lkO1xuXG4gIC8vIHJlY29uZmlndXJlIHRoZSBpbnN0YW5jZS4gQWNjZXB0cyBhbGwgY29uZmlnIG9wdGlvbnNcbiAgLy8gYm9hcmQgd2lsbCBiZSBhbmltYXRlZCBhY2NvcmRpbmdseSwgaWYgYW5pbWF0aW9ucyBhcmUgZW5hYmxlZFxuICBzZXQoY29uZmlnOiBDb25maWcsIHNraXBBbmltYXRpb24/OiBib29sZWFuKTogdm9pZDtcblxuICAvLyByZWFkIHNob2dpZ3JvdW5kIHN0YXRlOyB3cml0ZSBhdCB5b3VyIG93biByaXNrc1xuICBzdGF0ZTogU3RhdGU7XG5cbiAgLy8gZ2V0IHRoZSBwb3NpdGlvbiBvbiB0aGUgYm9hcmQgaW4gRm9yc3l0aCBub3RhdGlvblxuICBnZXRCb2FyZFNmZW4oKTogc2cuQm9hcmRTZmVuO1xuXG4gIC8vIGdldCB0aGUgcGllY2VzIGluIGhhbmQgaW4gRm9yc3l0aCBub3RhdGlvblxuICBnZXRIYW5kc1NmZW4oKTogc2cuSGFuZHNTZmVuO1xuXG4gIC8vIGNoYW5nZSB0aGUgdmlldyBhbmdsZVxuICB0b2dnbGVPcmllbnRhdGlvbigpOiB2b2lkO1xuXG4gIC8vIHBlcmZvcm0gYSBtb3ZlIHByb2dyYW1tYXRpY2FsbHlcbiAgbW92ZShvcmlnOiBzZy5LZXksIGRlc3Q6IHNnLktleSwgcHJvbT86IGJvb2xlYW4pOiB2b2lkO1xuXG4gIC8vIHBlcmZvcm0gYSBkcm9wIHByb2dyYW1tYXRpY2FsbHksIGJ5IGRlZmF1bHQgcGllY2UgaXMgdGFrZW4gZnJvbSBoYW5kXG4gIGRyb3AocGllY2U6IHNnLlBpZWNlLCBrZXk6IHNnLktleSwgcHJvbT86IGJvb2xlYW4sIHNwYXJlPzogYm9vbGVhbik6IHZvaWQ7XG5cbiAgLy8gYWRkIGFuZC9vciByZW1vdmUgYXJiaXRyYXJ5IHBpZWNlcyBvbiB0aGUgYm9hcmRcbiAgc2V0UGllY2VzKHBpZWNlczogc2cuUGllY2VzRGlmZik6IHZvaWQ7XG5cbiAgLy8gYWRkIHBpZWNlLnJvbGUgdG8gaGFuZCBvZiBwaWVjZS5jb2xvclxuICBhZGRUb0hhbmQocGllY2U6IHNnLlBpZWNlLCBjb3VudD86IG51bWJlcik6IHZvaWQ7XG5cbiAgLy8gcmVtb3ZlIHBpZWNlLnJvbGUgZnJvbSBoYW5kIG9mIHBpZWNlLmNvbG9yXG4gIHJlbW92ZUZyb21IYW5kKHBpZWNlOiBzZy5QaWVjZSwgY291bnQ/OiBudW1iZXIpOiB2b2lkO1xuXG4gIC8vIGNsaWNrIGEgc3F1YXJlIHByb2dyYW1tYXRpY2FsbHlcbiAgc2VsZWN0U3F1YXJlKGtleTogc2cuS2V5IHwgbnVsbCwgcHJvbT86IGJvb2xlYW4sIGZvcmNlPzogYm9vbGVhbik6IHZvaWQ7XG5cbiAgLy8gc2VsZWN0IGEgcGllY2UgZnJvbSBoYW5kIHRvIGRyb3AgcHJvZ3JhbWF0aWNhbGx5LCBieSBkZWZhdWx0IHBpZWNlIGluIGhhbmQgaXMgc2VsZWN0ZWRcbiAgc2VsZWN0UGllY2UocGllY2U6IHNnLlBpZWNlIHwgbnVsbCwgc3BhcmU/OiBib29sZWFuLCBmb3JjZT86IGJvb2xlYW4pOiB2b2lkO1xuXG4gIC8vIHBsYXkgdGhlIGN1cnJlbnQgcHJlbW92ZSwgaWYgYW55OyByZXR1cm5zIHRydWUgaWYgcHJlbW92ZSB3YXMgcGxheWVkXG4gIHBsYXlQcmVtb3ZlKCk6IGJvb2xlYW47XG5cbiAgLy8gY2FuY2VsIHRoZSBjdXJyZW50IHByZW1vdmUsIGlmIGFueVxuICBjYW5jZWxQcmVtb3ZlKCk6IHZvaWQ7XG5cbiAgLy8gcGxheSB0aGUgY3VycmVudCBwcmVkcm9wLCBpZiBhbnk7IHJldHVybnMgdHJ1ZSBpZiBwcmVtb3ZlIHdhcyBwbGF5ZWRcbiAgcGxheVByZWRyb3AoKTogYm9vbGVhbjtcblxuICAvLyBjYW5jZWwgdGhlIGN1cnJlbnQgcHJlZHJvcCwgaWYgYW55XG4gIGNhbmNlbFByZWRyb3AoKTogdm9pZDtcblxuICAvLyBjYW5jZWwgdGhlIGN1cnJlbnQgbW92ZSBvciBkcm9wIGJlaW5nIG1hZGUsIHByZW1vdmVzIGFuZCBwcmVkcm9wc1xuICBjYW5jZWxNb3ZlT3JEcm9wKCk6IHZvaWQ7XG5cbiAgLy8gY2FuY2VsIGN1cnJlbnQgbW92ZSBvciBkcm9wIGFuZCBwcmV2ZW50IGZ1cnRoZXIgb25lc1xuICBzdG9wKCk6IHZvaWQ7XG5cbiAgLy8gcHJvZ3JhbW1hdGljYWxseSBkcmF3IHVzZXIgc2hhcGVzXG4gIHNldFNoYXBlcyhzaGFwZXM6IERyYXdTaGFwZVtdKTogdm9pZDtcblxuICAvLyBwcm9ncmFtbWF0aWNhbGx5IGRyYXcgYXV0byBzaGFwZXNcbiAgc2V0QXV0b1NoYXBlcyhzaGFwZXM6IERyYXdTaGFwZVtdKTogdm9pZDtcblxuICAvLyBwcm9ncmFtbWF0aWNhbGx5IGhpZ2hsaWdodCBzcXVhcmVzXG4gIHNldFNxdWFyZUhpZ2hsaWdodHMoc3F1YXJlczogU3F1YXJlSGlnaGxpZ2h0W10pOiB2b2lkO1xuXG4gIC8vIGZvciBwaWVjZSBkcm9wcGluZyBhbmQgYm9hcmQgZWRpdG9yc1xuICBkcmFnTmV3UGllY2UocGllY2U6IHNnLlBpZWNlLCBldmVudDogc2cuTW91Y2hFdmVudCwgc3BhcmU/OiBib29sZWFuKTogdm9pZDtcblxuICAvLyByZW1lYXN1cmUgdGhlIGJvYXJkIGFuZCBoYW5kcyBhZnRlciB0aGUgcGFnZSBsYXlvdXQgbW92ZWQgdGhlbVxuICByZWZyZXNoQm91bmRzKCk6IHZvaWQ7XG5cbiAgLy8gdW5iaW5kcyBhbGwgZXZlbnRzXG4gIC8vIChpbXBvcnRhbnQgZm9yIGRvY3VtZW50LXdpZGUgZXZlbnRzIGxpa2Ugc2Nyb2xsIGFuZCBtb3VzZW1vdmUpXG4gIGRlc3Ryb3k6IHNnLlVuYmluZDtcbn1cblxuLy8gc2VlIEFQSSB0eXBlcyBhbmQgZG9jdW1lbnRhdGlvbnMgaW4gYXBpLmQudHNcbmV4cG9ydCBmdW5jdGlvbiBzdGFydChzdGF0ZTogU3RhdGUpOiBBcGkge1xuICByZXR1cm4ge1xuICAgIGF0dGFjaCh3cmFwRWxlbWVudHM6IHNnLldyYXBFbGVtZW50cyk6IHZvaWQge1xuICAgICAgcmVkcmF3QWxsKHdyYXBFbGVtZW50cywgc3RhdGUpO1xuICAgIH0sXG5cbiAgICBkZXRhY2god3JhcEVsZW1lbnRzQm9vbGVhbjogc2cuV3JhcEVsZW1lbnRzQm9vbGVhbik6IHZvaWQge1xuICAgICAgZGV0YWNoRWxlbWVudHMod3JhcEVsZW1lbnRzQm9vbGVhbiwgc3RhdGUpO1xuICAgIH0sXG5cbiAgICBzZXQodXBkYXRlOiBDb25maWcsIHNraXBBbmltYXRpb24/OiBib29sZWFuKTogdm9pZCB7XG4gICAgICBpZiAoc3RhdGUuZG9tLmRlc3Ryb3llZCkgcmV0dXJuO1xuICAgICAgY29uc3QgY29uZmlnID0geyAuLi51cGRhdGUsIHZpZXdPbmx5OiB1cGRhdGUudmlld09ubHkgPz8gc3RhdGUudmlld09ubHkgfTtcbiAgICAgIGNvbnN0IGNoYW5nZWQgPSA8VD4odmFsdWU6IFQgfCB1bmRlZmluZWQsIGN1cnJlbnQ6IFQpOiBib29sZWFuID0+XG4gICAgICAgIHZhbHVlICE9PSB1bmRlZmluZWQgJiYgdmFsdWUgIT09IGN1cnJlbnQ7XG4gICAgICBjb25zdCB2aWV3T25seUNoYW5nZWQgPSBjaGFuZ2VkKGNvbmZpZy52aWV3T25seSwgc3RhdGUudmlld09ubHkpO1xuICAgICAgY29uc3QgbmV3RGltcyA9IGNvbmZpZy5zZmVuPy5ib2FyZCAmJiBpbmZlckRpbWVuc2lvbnMoY29uZmlnLnNmZW4uYm9hcmQpO1xuICAgICAgY29uc3QgdG9SZWRyYXcgPVxuICAgICAgICB2aWV3T25seUNoYW5nZWQgfHxcbiAgICAgICAgY2hhbmdlZChjb25maWcub3JpZW50YXRpb24sIHN0YXRlLm9yaWVudGF0aW9uKSB8fFxuICAgICAgICBjaGFuZ2VkKGNvbmZpZy5jb29yZGluYXRlcz8uZW5hYmxlZCwgc3RhdGUuY29vcmRpbmF0ZXMuZW5hYmxlZCkgfHxcbiAgICAgICAgY2hhbmdlZChjb25maWcuY29vcmRpbmF0ZXM/LmZpbGVzLCBzdGF0ZS5jb29yZGluYXRlcy5maWxlcykgfHxcbiAgICAgICAgY2hhbmdlZChjb25maWcuY29vcmRpbmF0ZXM/LnJhbmtzLCBzdGF0ZS5jb29yZGluYXRlcy5yYW5rcykgfHxcbiAgICAgICAgY2hhbmdlZChjb25maWcuZHJhd2FibGU/LnZpc2libGUsIHN0YXRlLmRyYXdhYmxlLnZpc2libGUpIHx8XG4gICAgICAgIGNoYW5nZWQoY29uZmlnLmhhbmRzPy5pbmxpbmVkLCBzdGF0ZS5oYW5kcy5pbmxpbmVkKSB8fFxuICAgICAgICAhIWNvbmZpZy5zcXVhcmVSYXRpbz8uc29tZSgodmFsdWUsIGkpID0+IHZhbHVlICE9PSBzdGF0ZS5zcXVhcmVSYXRpb1tpXSkgfHxcbiAgICAgICAgISEoXG4gICAgICAgICAgbmV3RGltcyAmJlxuICAgICAgICAgIChuZXdEaW1zLmZpbGVzICE9PSBzdGF0ZS5kaW1lbnNpb25zLmZpbGVzIHx8IG5ld0RpbXMucmFua3MgIT09IHN0YXRlLmRpbWVuc2lvbnMucmFua3MpXG4gICAgICAgICkgfHxcbiAgICAgICAgISEoXG4gICAgICAgICAgY29uZmlnLmhhbmRzPy5yb2xlcyAmJlxuICAgICAgICAgIChjb25maWcuaGFuZHMucm9sZXMubGVuZ3RoICE9PSBzdGF0ZS5oYW5kcy5yb2xlcy5sZW5ndGggfHxcbiAgICAgICAgICAgIGNvbmZpZy5oYW5kcy5yb2xlcy5zb21lKChyLCBpKSA9PiByICE9PSBzdGF0ZS5oYW5kcy5yb2xlc1tpXSkpXG4gICAgICAgICk7XG5cbiAgICAgIGlmICh0b1JlZHJhdyB8fCBjb25maWcuZHJhd2FibGU/LmVuYWJsZWQgPT09IGZhbHNlKSBzdGF0ZS5kcmF3YWJsZS5jdXJyZW50ID0gdW5kZWZpbmVkO1xuICAgICAgaWYgKHRvUmVkcmF3KSB7XG4gICAgICAgIGJvYXJkLnJlc2V0KHN0YXRlKTtcbiAgICAgICAgY29uZmlndXJlKHN0YXRlLCBjb25maWcpO1xuICAgICAgICBpZiAodmlld09ubHlDaGFuZ2VkKSB7XG4gICAgICAgICAgc3RhdGUuZG9tLnVuYmluZCgpO1xuICAgICAgICAgIHN0YXRlLmRvbS51bmJpbmQgPSBiaW5kRG9jdW1lbnQoc3RhdGUpO1xuICAgICAgICB9XG4gICAgICAgIHJlZHJhd0FsbChzdGF0ZS5kb20ud3JhcEVsZW1lbnRzLCBzdGF0ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBhcHBseUFuaW1hdGlvbihzdGF0ZSwgY29uZmlnKTtcbiAgICAgICAgaWYgKHNraXBBbmltYXRpb24pIHN0YXRlLmFuaW1hdGlvbi5jdXJyZW50ID0gdW5kZWZpbmVkO1xuICAgICAgICAoY29uZmlnLnNmZW4/LmJvYXJkICYmICFza2lwQW5pbWF0aW9uID8gYW5pbSA6IHJlbmRlcikoXG4gICAgICAgICAgKHN0YXRlKSA9PiBjb25maWd1cmUoc3RhdGUsIGNvbmZpZyksXG4gICAgICAgICAgc3RhdGUsXG4gICAgICAgICk7XG4gICAgICB9XG4gICAgfSxcblxuICAgIHN0YXRlLFxuXG4gICAgZ2V0Qm9hcmRTZmVuOiAoKSA9PiBib2FyZFRvU2ZlbihzdGF0ZS5waWVjZXMsIHN0YXRlLmRpbWVuc2lvbnMsIHN0YXRlLmZvcnN5dGgudG9Gb3JzeXRoKSxcblxuICAgIGdldEhhbmRzU2ZlbjogKCkgPT5cbiAgICAgIGhhbmRzVG9TZmVuKHN0YXRlLmhhbmRzLmhhbmRNYXAsIHN0YXRlLmhhbmRzLnJvbGVzLCBzdGF0ZS5mb3JzeXRoLnRvRm9yc3l0aCksXG5cbiAgICB0b2dnbGVPcmllbnRhdGlvbigpOiB2b2lkIHtcbiAgICAgIGJvYXJkLnRvZ2dsZU9yaWVudGF0aW9uKHN0YXRlKTtcbiAgICAgIHJlZHJhd0FsbChzdGF0ZS5kb20ud3JhcEVsZW1lbnRzLCBzdGF0ZSk7XG4gICAgfSxcblxuICAgIG1vdmUob3JpZywgZGVzdCwgcHJvbSk6IHZvaWQge1xuICAgICAgYW5pbShcbiAgICAgICAgKHN0YXRlKSA9PlxuICAgICAgICAgIGJvYXJkLmJhc2VNb3ZlKHN0YXRlLCBvcmlnLCBkZXN0LCBwcm9tIHx8IHN0YXRlLnByb21vdGlvbi5mb3JjZU1vdmVQcm9tb3Rpb24ob3JpZywgZGVzdCkpLFxuICAgICAgICBzdGF0ZSxcbiAgICAgICk7XG4gICAgfSxcblxuICAgIGRyb3AocGllY2UsIGtleSwgcHJvbSwgc3BhcmUpOiB2b2lkIHtcbiAgICAgIGFuaW0oXG4gICAgICAgIChzdGF0ZSkgPT5cbiAgICAgICAgICBib2FyZC5iYXNlRHJvcChcbiAgICAgICAgICAgIHN0YXRlLFxuICAgICAgICAgICAgcGllY2UsXG4gICAgICAgICAgICBrZXksXG4gICAgICAgICAgICBwcm9tIHx8IHN0YXRlLnByb21vdGlvbi5mb3JjZURyb3BQcm9tb3Rpb24ocGllY2UsIGtleSksXG4gICAgICAgICAgICAhIXNwYXJlLFxuICAgICAgICAgICksXG4gICAgICAgIHN0YXRlLFxuICAgICAgKTtcbiAgICB9LFxuXG4gICAgc2V0UGllY2VzKHBpZWNlcyk6IHZvaWQge1xuICAgICAgYW5pbSgoc3RhdGUpID0+IGJvYXJkLnNldFBpZWNlcyhzdGF0ZSwgcGllY2VzKSwgc3RhdGUpO1xuICAgIH0sXG5cbiAgICBhZGRUb0hhbmQocGllY2U6IHNnLlBpZWNlLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgICByZW5kZXIoKHN0YXRlKSA9PiBhZGRUb0hhbmQoc3RhdGUsIHBpZWNlLCBjb3VudCksIHN0YXRlKTtcbiAgICB9LFxuXG4gICAgcmVtb3ZlRnJvbUhhbmQocGllY2U6IHNnLlBpZWNlLCBjb3VudDogbnVtYmVyKTogdm9pZCB7XG4gICAgICByZW5kZXIoKHN0YXRlKSA9PiB7XG4gICAgICAgIHJlbW92ZUZyb21IYW5kKHN0YXRlLCBwaWVjZSwgY291bnQpO1xuICAgICAgICBib2FyZC51bnNlbGVjdE1pc3NpbmdQaWVjZShzdGF0ZSk7XG4gICAgICB9LCBzdGF0ZSk7XG4gICAgfSxcblxuICAgIHNlbGVjdFNxdWFyZShrZXksIHByb20sIGZvcmNlKTogdm9pZCB7XG4gICAgICBpZiAoa2V5KSBhbmltKChzdGF0ZSkgPT4gYm9hcmQuc2VsZWN0U3F1YXJlKHN0YXRlLCBrZXksIHByb20sIGZvcmNlKSwgc3RhdGUpO1xuICAgICAgZWxzZSBpZiAoc3RhdGUuc2VsZWN0ZWQpIHtcbiAgICAgICAgYm9hcmQudW5zZWxlY3Qoc3RhdGUpO1xuICAgICAgICBzdGF0ZS5kb20ucmVkcmF3KCk7XG4gICAgICB9XG4gICAgfSxcblxuICAgIHNlbGVjdFBpZWNlKHBpZWNlLCBzcGFyZSwgZm9yY2UpOiB2b2lkIHtcbiAgICAgIGlmIChwaWVjZSkgcmVuZGVyKChzdGF0ZSkgPT4gYm9hcmQuc2VsZWN0UGllY2Uoc3RhdGUsIHBpZWNlLCBzcGFyZSwgZm9yY2UsIHRydWUpLCBzdGF0ZSk7XG4gICAgICBlbHNlIGlmIChzdGF0ZS5zZWxlY3RlZFBpZWNlKSB7XG4gICAgICAgIGJvYXJkLnVuc2VsZWN0KHN0YXRlKTtcbiAgICAgICAgc3RhdGUuZG9tLnJlZHJhdygpO1xuICAgICAgfVxuICAgIH0sXG5cbiAgICBwbGF5UHJlbW92ZSgpOiBib29sZWFuIHtcbiAgICAgIGlmIChzdGF0ZS5wcmVtb3ZhYmxlLmN1cnJlbnQpIHtcbiAgICAgICAgaWYgKGFuaW0oYm9hcmQucGxheVByZW1vdmUsIHN0YXRlKSkgcmV0dXJuIHRydWU7XG4gICAgICAgIC8vIGlmIHRoZSBwcmVtb3ZlIGNvdWxkbid0IGJlIHBsYXllZCwgcmVkcmF3IHRvIGNsZWFyIGl0IHVwXG4gICAgICAgIHN0YXRlLmRvbS5yZWRyYXcoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9LFxuXG4gICAgcGxheVByZWRyb3AoKTogYm9vbGVhbiB7XG4gICAgICBpZiAoc3RhdGUucHJlZHJvcHBhYmxlLmN1cnJlbnQpIHtcbiAgICAgICAgaWYgKGFuaW0oYm9hcmQucGxheVByZWRyb3AsIHN0YXRlKSkgcmV0dXJuIHRydWU7XG4gICAgICAgIC8vIGlmIHRoZSBwcmVkcm9wIGNvdWxkbid0IGJlIHBsYXllZCwgcmVkcmF3IHRvIGNsZWFyIGl0IHVwXG4gICAgICAgIHN0YXRlLmRvbS5yZWRyYXcoKTtcbiAgICAgIH1cbiAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9LFxuXG4gICAgY2FuY2VsUHJlbW92ZSgpOiB2b2lkIHtcbiAgICAgIHJlbmRlcihib2FyZC51bnNldFByZW1vdmUsIHN0YXRlKTtcbiAgICB9LFxuXG4gICAgY2FuY2VsUHJlZHJvcCgpOiB2b2lkIHtcbiAgICAgIHJlbmRlcihib2FyZC51bnNldFByZWRyb3AsIHN0YXRlKTtcbiAgICB9LFxuXG4gICAgY2FuY2VsTW92ZU9yRHJvcCgpOiB2b2lkIHtcbiAgICAgIHJlbmRlcigoc3RhdGUpID0+IHtcbiAgICAgICAgYm9hcmQuY2FuY2VsTW92ZU9yRHJvcChzdGF0ZSk7XG4gICAgICAgIGRyYWdDYW5jZWwoc3RhdGUpO1xuICAgICAgfSwgc3RhdGUpO1xuICAgIH0sXG5cbiAgICBzdG9wKCk6IHZvaWQge1xuICAgICAgcmVuZGVyKChzdGF0ZSkgPT4ge1xuICAgICAgICBib2FyZC5zdG9wKHN0YXRlKTtcbiAgICAgIH0sIHN0YXRlKTtcbiAgICB9LFxuXG4gICAgc2V0QXV0b1NoYXBlcyhzaGFwZXM6IERyYXdTaGFwZVtdKTogdm9pZCB7XG4gICAgICByZW5kZXIoKHN0YXRlKSA9PiB7XG4gICAgICAgIHN0YXRlLmRyYXdhYmxlLmF1dG9TaGFwZXMgPSBzaGFwZXMuc2xpY2UoKTtcbiAgICAgIH0sIHN0YXRlKTtcbiAgICB9LFxuXG4gICAgc2V0U2hhcGVzKHNoYXBlczogRHJhd1NoYXBlW10pOiB2b2lkIHtcbiAgICAgIHJlbmRlcigoc3RhdGUpID0+IHtcbiAgICAgICAgc3RhdGUuZHJhd2FibGUuc2hhcGVzID0gc2hhcGVzLnNsaWNlKCk7XG4gICAgICB9LCBzdGF0ZSk7XG4gICAgfSxcblxuICAgIHNldFNxdWFyZUhpZ2hsaWdodHMoc3F1YXJlczogU3F1YXJlSGlnaGxpZ2h0W10pOiB2b2lkIHtcbiAgICAgIHJlbmRlcigoc3RhdGUpID0+IHtcbiAgICAgICAgc3RhdGUuZHJhd2FibGUuc3F1YXJlcyA9IHNxdWFyZXM7XG4gICAgICB9LCBzdGF0ZSk7XG4gICAgfSxcblxuICAgIGRyYWdOZXdQaWVjZShwaWVjZSwgZXZlbnQsIHNwYXJlKTogdm9pZCB7XG4gICAgICBjbGVhckJvdW5kcyhzdGF0ZSk7XG4gICAgICBkcmFnTmV3UGllY2Uoc3RhdGUsIHBpZWNlLCBldmVudCwgc3BhcmUpO1xuICAgIH0sXG5cbiAgICByZWZyZXNoQm91bmRzKCk6IHZvaWQge1xuICAgICAgcmVmcmVzaEJvdW5kcyhzdGF0ZSk7XG4gICAgfSxcblxuICAgIGRlc3Ryb3koKTogdm9pZCB7XG4gICAgICBib2FyZC5zdG9wKHN0YXRlKTtcbiAgICAgIHN0YXRlLmRyYXdhYmxlLmN1cnJlbnQgPSB1bmRlZmluZWQ7XG4gICAgICBzdGF0ZS5kb20uZWxlbWVudFVuYmluZHMuZm9yRWFjaCgodW5iaW5kKSA9PiB7XG4gICAgICAgIHVuYmluZCgpO1xuICAgICAgfSk7XG4gICAgICBzdGF0ZS5kb20uZWxlbWVudFVuYmluZHMuY2xlYXIoKTtcbiAgICAgIHN0YXRlLmRvbS51bmJpbmQoKTtcbiAgICAgIHN0YXRlLmRvbS5kZXN0cm95ZWQgPSB0cnVlO1xuICAgIH0sXG4gIH07XG59XG4iLCAiaW1wb3J0IHsgcmVuZGVySGFuZCB9IGZyb20gJy4vaGFuZHMuanMnO1xuaW1wb3J0IHsgcmVuZGVyIH0gZnJvbSAnLi9yZW5kZXIuanMnO1xuaW1wb3J0IHsgcmVuZGVyU2hhcGVzIH0gZnJvbSAnLi9zaGFwZXMuanMnO1xuaW1wb3J0IHR5cGUgeyBTdGF0ZSB9IGZyb20gJy4vc3RhdGUuanMnO1xuXG5leHBvcnQgZnVuY3Rpb24gcmVkcmF3U2hhcGVzTm93KHN0YXRlOiBTdGF0ZSk6IHZvaWQge1xuICBpZiAoc3RhdGUuZG9tLmVsZW1lbnRzLmJvYXJkPy5zaGFwZXMpXG4gICAgcmVuZGVyU2hhcGVzKFxuICAgICAgc3RhdGUsXG4gICAgICBzdGF0ZS5kb20uZWxlbWVudHMuYm9hcmQuc2hhcGVzLnN2ZyxcbiAgICAgIHN0YXRlLmRvbS5lbGVtZW50cy5ib2FyZC5zaGFwZXMuY3VzdG9tU3ZnLFxuICAgICAgc3RhdGUuZG9tLmVsZW1lbnRzLmJvYXJkLnNoYXBlcy5mcmVlUGllY2VzLFxuICAgICk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWRyYXdOb3coc3RhdGU6IFN0YXRlLCBza2lwU2hhcGVzPzogYm9vbGVhbik6IHZvaWQge1xuICBjb25zdCBib2FyZEVscyA9IHN0YXRlLmRvbS5lbGVtZW50cy5ib2FyZDtcbiAgaWYgKGJvYXJkRWxzKSB7XG4gICAgcmVuZGVyKHN0YXRlLCBib2FyZEVscyk7XG4gICAgaWYgKCFza2lwU2hhcGVzKSByZWRyYXdTaGFwZXNOb3coc3RhdGUpO1xuICB9XG5cbiAgY29uc3QgaGFuZEVscyA9IHN0YXRlLmRvbS5lbGVtZW50cy5oYW5kcztcbiAgaWYgKGhhbmRFbHMpIHtcbiAgICBpZiAoaGFuZEVscy50b3ApIHJlbmRlckhhbmQoc3RhdGUsIGhhbmRFbHMudG9wKTtcbiAgICBpZiAoaGFuZEVscy5ib3R0b20pIHJlbmRlckhhbmQoc3RhdGUsIGhhbmRFbHMuYm90dG9tKTtcbiAgfVxufVxuIiwgImltcG9ydCB0eXBlIHsgQW5pbUN1cnJlbnQgfSBmcm9tICcuL2FuaW0uanMnO1xuaW1wb3J0IHR5cGUgeyBEcmFnQ3VycmVudCB9IGZyb20gJy4vZHJhZy5qcyc7XG5pbXBvcnQgdHlwZSB7IERyYXdhYmxlIH0gZnJvbSAnLi9kcmF3LmpzJztcbmltcG9ydCB0eXBlICogYXMgc2cgZnJvbSAnLi90eXBlcy5qcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgSGVhZGxlc3NTdGF0ZSB7XG4gIHBpZWNlczogc2cuUGllY2VzO1xuICBvcmllbnRhdGlvbjogc2cuQ29sb3I7IC8vIGJvYXJkIG9yaWVudGF0aW9uLiBzZW50ZSB8IGdvdGVcbiAgZGltZW5zaW9uczogc2cuRGltZW5zaW9uczsgLy8gYm9hcmQgZGltZW5zaW9ucyAtIG1heCAxNngxNlxuICB0dXJuQ29sb3I6IHNnLkNvbG9yOyAvLyB0dXJuIHRvIHBsYXkuIHNlbnRlIHwgZ290ZVxuICBhY3RpdmVDb2xvcj86IHNnLkNvbG9yIHwgJ2JvdGgnOyAvLyBjb2xvciB0aGF0IGNhbiBtb3ZlIG9yIGRyb3AuIHNlbnRlIHwgZ290ZSB8IGJvdGggfCB1bmRlZmluZWRcbiAgY2hlY2tzPzogc2cuS2V5W107IC8vIHNxdWFyZXMgY3VycmVudGx5IGluIGNoZWNrIFtcIjVhXCJdXG4gIGxhc3REZXN0cz86IHNnLktleVtdOyAvLyBzcXVhcmVzIHBhcnQgb2YgdGhlIGxhc3QgbW92ZSBvciBkcm9wIFtcIjJiXCI7IFwiOGhcIl1cbiAgbGFzdFBpZWNlPzogc2cuUGllY2U7IC8vIHBpZWNlIHBhcnQgb2YgdGhlIGxhc3QgZHJvcFxuICBzZWxlY3RlZD86IHNnLktleTsgLy8gc3F1YXJlIGN1cnJlbnRseSBzZWxlY3RlZCBcIjFhXCJcbiAgc2VsZWN0ZWRQaWVjZT86IHNnLlBpZWNlOyAvLyBwaWVjZSBpbiBoYW5kIGN1cnJlbnRseSBzZWxlY3RlZFxuICBob3ZlcmVkPzogc2cuS2V5OyAvLyBzcXVhcmUgY3VycmVudGx5IGJlaW5nIGhvdmVyZWRcbiAgdmlld09ubHk6IGJvb2xlYW47IC8vIGRvbid0IGJpbmQgaW50ZXJhY3Rpb24gZXZlbnRzXG4gIHNxdWFyZVJhdGlvOiBzZy5OdW1iZXJQYWlyOyAvLyByYXRpbyBvZiB0aGUgYm9hcmQgW3dpZHRoLCBoZWlnaHRdXG4gIGRpc2FibGVDb250ZXh0TWVudTogYm9vbGVhbjsgLy8gYmVjYXVzZSB3aG8gbmVlZHMgYSBjb250ZXh0IG1lbnUgb24gYSBzaG9naSBib2FyZFxuICBibG9ja1RvdWNoU2Nyb2xsOiBib29sZWFuOyAvLyBibG9jayBzY3JvbGxpbmcgdmlhIHRvdWNoIGRyYWdnaW5nIG9uIHRoZSBib2FyZCwgZS5nLiBmb3IgY29vcmRpbmF0ZSB0cmFpbmluZ1xuICBzY2FsZURvd25QaWVjZXM6IGJvb2xlYW47XG4gIGNvb3JkaW5hdGVzOiB7XG4gICAgZW5hYmxlZDogYm9vbGVhbjsgLy8gaW5jbHVkZSBjb29yZHMgYXR0cmlidXRlc1xuICAgIGZpbGVzOiBzZy5Ob3RhdGlvbjtcbiAgICByYW5rczogc2cuTm90YXRpb247XG4gIH07XG4gIGhpZ2hsaWdodDoge1xuICAgIGxhc3REZXN0czogYm9vbGVhbjsgLy8gYWRkIGxhc3QtZGVzdCBjbGFzcyB0byBzcXVhcmVzIGFuZCBwaWVjZXNcbiAgICBjaGVjazogYm9vbGVhbjsgLy8gYWRkIGNoZWNrIGNsYXNzIHRvIHNxdWFyZXNcbiAgICBjaGVja1JvbGVzOiBzZy5Sb2xlU3RyaW5nW107IC8vIHJvbGVzIHRvIGJlIGhpZ2hsaWdodGVkIHdoZW4gY2hlY2sgaXMgYm9vbGVhbiBpcyBwYXNzZWQgZnJvbSBjb25maWdcbiAgICBob3ZlcmVkOiBib29sZWFuOyAvLyBhZGQgaG92ZXIgY2xhc3MgdG8gaG92ZXJlZCBzcXVhcmVzXG4gIH07XG4gIGFuaW1hdGlvbjogeyBlbmFibGVkOiBib29sZWFuOyBoYW5kczogYm9vbGVhbjsgZHVyYXRpb246IG51bWJlcjsgY3VycmVudD86IEFuaW1DdXJyZW50IH07XG4gIGhhbmRzOiB7XG4gICAgaW5saW5lZDogYm9vbGVhbjsgLy8gYXR0YWNoZXMgc2ctaGFuZHMgZGlyZWN0bHkgdG8gc2ctd3JhcCwgaWdub3JlcyBIVE1MRWxlbWVudHMgcGFzc2VkIHRvIFNob2dpZ3JvdW5kXG4gICAgaGFuZE1hcDogc2cuSGFuZHM7XG4gICAgcm9sZXM6IHNnLlJvbGVTdHJpbmdbXTsgLy8gcm9sZXMgdG8gcmVuZGVyIGluIHNnLWhhbmRcbiAgfTtcbiAgbW92YWJsZToge1xuICAgIGZyZWU6IGJvb2xlYW47IC8vIGFsbCBtb3ZlcyBhcmUgdmFsaWQgLSBib2FyZCBlZGl0b3JcbiAgICBkZXN0cz86IHNnLk1vdmVEZXN0czsgLy8gdmFsaWQgbW92ZXMuIHtcIjdnXCIgW1wiN2ZcIl0gXCI1aVwiIFtcIjRoXCIgXCI1aFwiIFwiNmhcIl19XG4gICAgc2hvd0Rlc3RzOiBib29sZWFuOyAvLyB3aGV0aGVyIHRvIGFkZCB0aGUgZGVzdCBjbGFzcyBvbiBzcXVhcmVzXG4gICAgZXZlbnRzOiB7XG4gICAgICBhZnRlcj86IChvcmlnOiBzZy5LZXksIGRlc3Q6IHNnLktleSwgcHJvbTogYm9vbGVhbiwgbWV0YWRhdGE6IHNnLk1vdmVNZXRhZGF0YSkgPT4gdm9pZDsgLy8gY2FsbGVkIGFmdGVyIHRoZSBtb3ZlIGhhcyBiZWVuIHBsYXllZFxuICAgIH07XG4gIH07XG4gIGRyb3BwYWJsZToge1xuICAgIGZyZWU6IGJvb2xlYW47IC8vIGFsbCBkcm9wcyBhcmUgdmFsaWQgLSBib2FyZCBlZGl0b3JcbiAgICBkZXN0cz86IHNnLkRyb3BEZXN0czsgLy8gdmFsaWQgZHJvcHMuIHtcInNlbnRlIHBhd25cIiBbXCIzYVwiIFwiNGFcIl0gXCJzZW50ZSBsYW5jZVwiIFtcIjNhXCIgXCIzY1wiXX1cbiAgICBzaG93RGVzdHM6IGJvb2xlYW47IC8vIHdoZXRoZXIgdG8gYWRkIHRoZSBkZXN0IGNsYXNzIG9uIHNxdWFyZXNcbiAgICBzcGFyZTogYm9vbGVhbjsgLy8gd2hldGhlciB0byByZW1vdmUgZHJvcHBlZCBwaWVjZSBmcm9tIGhhbmQgYWZ0ZXIgZHJvcCAtIGJvYXJkIGVkaXRvclxuICAgIGV2ZW50czoge1xuICAgICAgYWZ0ZXI/OiAocGllY2U6IHNnLlBpZWNlLCBrZXk6IHNnLktleSwgcHJvbTogYm9vbGVhbiwgbWV0YWRhdGE6IHNnLk1vdmVNZXRhZGF0YSkgPT4gdm9pZDsgLy8gY2FsbGVkIGFmdGVyIHRoZSBkcm9wIGhhcyBiZWVuIHBsYXllZFxuICAgIH07XG4gIH07XG4gIHByZW1vdmFibGU6IHtcbiAgICBlbmFibGVkOiBib29sZWFuOyAvLyBhbGxvdyBwcmVtb3ZlcyBmb3IgY29sb3IgdGhhdCBjYW4gbm90IG1vdmVcbiAgICBzaG93RGVzdHM6IGJvb2xlYW47IC8vIHdoZXRoZXIgdG8gYWRkIHRoZSBwcmUtZGVzdCBjbGFzcyBvbiBzcXVhcmVzXG4gICAgZGVzdHM/OiBzZy5Nb3ZlRGVzdHM7IC8vIGdlbmVyYXRlZCBwcmVtb3ZlIGRlc3RpbmF0aW9ucyBieSBvcmlnaW4sIGNsZWFyZWQgb24gYm9hcmQgY2hhbmdlc1xuICAgIGN1cnJlbnQ/OiB7IHBpZWNlOiBzZy5QaWVjZTsgb3JpZzogc2cuS2V5OyBkZXN0OiBzZy5LZXk7IHByb206IGJvb2xlYW4gfTtcbiAgICBnZW5lcmF0ZT86IChrZXk6IHNnLktleSwgcGllY2VzOiBzZy5QaWVjZXMpID0+IHNnLktleVtdO1xuICAgIGV2ZW50czoge1xuICAgICAgc2V0PzogKG9yaWc6IHNnLktleSwgZGVzdDogc2cuS2V5LCBwcm9tOiBib29sZWFuKSA9PiB2b2lkOyAvLyBjYWxsZWQgYWZ0ZXIgdGhlIHByZW1vdmUgaGFzIGJlZW4gc2V0XG4gICAgICB1bnNldD86ICgpID0+IHZvaWQ7IC8vIGNhbGxlZCBhZnRlciB0aGUgcHJlbW92ZSBoYXMgYmVlbiB1bnNldFxuICAgIH07XG4gIH07XG4gIHByZWRyb3BwYWJsZToge1xuICAgIGVuYWJsZWQ6IGJvb2xlYW47IC8vIGFsbG93IHByZWRyb3BzIGZvciBjb2xvciB0aGF0IGNhbiBub3QgbW92ZVxuICAgIHNob3dEZXN0czogYm9vbGVhbjsgLy8gd2hldGhlciB0byBhZGQgdGhlIHByZS1kZXN0IGNsYXNzIG9uIHNxdWFyZXNcbiAgICBkZXN0cz86IHNnLkRyb3BEZXN0czsgLy8gZ2VuZXJhdGVkIHByZWRyb3AgZGVzdGluYXRpb25zIGJ5IHBpZWNlLCBjbGVhcmVkIG9uIGJvYXJkIGNoYW5nZXNcbiAgICBjdXJyZW50PzogeyBwaWVjZTogc2cuUGllY2U7IGtleTogc2cuS2V5OyBwcm9tOiBib29sZWFuIH07XG4gICAgZ2VuZXJhdGU/OiAocGllY2U6IHNnLlBpZWNlLCBwaWVjZXM6IHNnLlBpZWNlcykgPT4gc2cuS2V5W107XG4gICAgZXZlbnRzOiB7XG4gICAgICBzZXQ/OiAocGllY2U6IHNnLlBpZWNlLCBrZXk6IHNnLktleSwgcHJvbTogYm9vbGVhbikgPT4gdm9pZDsgLy8gY2FsbGVkIGFmdGVyIHRoZSBwcmVkcm9wIGhhcyBiZWVuIHNldFxuICAgICAgdW5zZXQ/OiAoKSA9PiB2b2lkOyAvLyBjYWxsZWQgYWZ0ZXIgdGhlIHByZWRyb3AgaGFzIGJlZW4gdW5zZXRcbiAgICB9O1xuICB9O1xuICBkcmFnZ2FibGU6IHtcbiAgICBlbmFibGVkOiBib29sZWFuOyAvLyBhbGxvdyBtb3ZlcyAmIHByZW1vdmVzIHRvIHVzZSBkcmFnJ24gZHJvcFxuICAgIGRpc3RhbmNlOiBudW1iZXI7IC8vIG1pbmltdW0gZGlzdGFuY2UgdG8gaW5pdGlhdGUgYSBkcmFnOyBpbiBwaXhlbHNcbiAgICBhdXRvRGlzdGFuY2U6IGJvb2xlYW47IC8vIGxldHMgc2hvZ2lncm91bmQgc2V0IGRpc3RhbmNlIHRvIHplcm8gd2hlbiB1c2VyIGRyYWdzIHBpZWNlc1xuICAgIHNob3dHaG9zdDogYm9vbGVhbjsgLy8gc2hvdyBnaG9zdCBvZiBwaWVjZSBiZWluZyBkcmFnZ2VkXG4gICAgc2hvd1RvdWNoU3F1YXJlT3ZlcmxheTogYm9vbGVhbjsgLy8gc2hvdyBzcXVhcmUgb3ZlcmxheSBvbiB0aGUgc3F1YXJlIHRoYXQgaXMgY3VycmVudGx5IGJlaW5nIGhvdmVyZWQsIHRvdWNoIG9ubHlcbiAgICBkZWxldGVPbkRyb3BPZmY6IGJvb2xlYW47IC8vIGRlbGV0ZSBhIHBpZWNlIHdoZW4gaXQgaXMgZHJvcHBlZCBvZmYgdGhlIGJvYXJkIC0gYm9hcmQgZWRpdG9yXG4gICAgYWRkVG9IYW5kT25Ecm9wT2ZmOiBib29sZWFuOyAvLyBhZGQgYSBwaWVjZSB0byBoYW5kIHdoZW4gaXQgaXMgZHJvcHBlZCBvbiBpdCwgcmVxdWlyZXMgZGVsZXRlT25Ecm9wT2ZmIC0gYm9hcmQgZWRpdG9yXG4gICAgY3VycmVudD86IERyYWdDdXJyZW50O1xuICB9O1xuICBzZWxlY3RhYmxlOiB7XG4gICAgZW5hYmxlZDogYm9vbGVhbjsgLy8gZGlzYWJsZSB0byBlbmZvcmNlIGRyYWdnaW5nIG92ZXIgY2xpY2stY2xpY2sgbW92ZVxuICAgIGZvcmNlU3BhcmVzOiBib29sZWFuOyAvLyBhbGxvdyBkcm9wcGluZyBzcGFyZSBwaWVjZXMgZXZlbiB3aXRoIHNlbGVjdGFibGUgZGlzYWJsZWRcbiAgICBkZWxldGVPblRvdWNoOiBib29sZWFuOyAvLyBzZWxlY3RpbmcgYSBwaWVjZSBvbiB0aGUgYm9hcmQgb3IgaW4gaGFuZCB3aWxsIHJlbW92ZSBpdCAtIGJvYXJkIGVkaXRvclxuICAgIGFkZFNwYXJlc1RvSGFuZDogYm9vbGVhbjsgLy8gYWRkIHNlbGVjdGVkIHNwYXJlIHBpZWNlIHRvIGhhbmQgLSBib2FyZCBlZGl0b3JcbiAgfTtcbiAga2V5Ym9hcmQ6IHtcbiAgICBlbmFibGVkOiBib29sZWFuOyAvLyBhcnJvdyBrZXlzLCBFbnRlciBhbmQgRXNjYXBlIG9uIHRoZSBmb2N1c2VkIGJvYXJkXG4gICAgYXJpYUxhYmVsPzogc3RyaW5nOyAvLyBhY2Nlc3NpYmxlIGxhYmVsIGZvciB0aGUga2V5Ym9hcmQtZW5hYmxlZCBib2FyZFxuICAgIGN1cnJlbnQ/OiBzZy5LZXkgfCBzZy5QaWVjZTsgLy8gY3Vyc29yLCBpbmRlcGVuZGVudCBvZiB0aGUgc2VsZWN0ZWQgcGllY2VcbiAgICBmb2N1c2VkOiBib29sZWFuO1xuICB9O1xuICBwcm9tb3Rpb246IHtcbiAgICBwcm9tb3Rlc1RvOiAocm9sZTogc2cuUm9sZVN0cmluZykgPT4gc2cuUm9sZVN0cmluZyB8IHVuZGVmaW5lZDtcbiAgICB1bnByb21vdGVzVG86IChyb2xlOiBzZy5Sb2xlU3RyaW5nKSA9PiBzZy5Sb2xlU3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIG1vdmVQcm9tb3Rpb25EaWFsb2c6IChvcmlnOiBzZy5LZXksIGRlc3Q6IHNnLktleSkgPT4gYm9vbGVhbjtcbiAgICBmb3JjZU1vdmVQcm9tb3Rpb246IChvcmlnOiBzZy5LZXksIGRlc3Q6IHNnLktleSkgPT4gYm9vbGVhbjtcbiAgICBkcm9wUHJvbW90aW9uRGlhbG9nOiAocGllY2U6IHNnLlBpZWNlLCBrZXk6IHNnLktleSkgPT4gYm9vbGVhbjtcbiAgICBmb3JjZURyb3BQcm9tb3Rpb246IChwaWVjZTogc2cuUGllY2UsIGtleTogc2cuS2V5KSA9PiBib29sZWFuO1xuICAgIGN1cnJlbnQ/OiB7XG4gICAgICBwaWVjZTogc2cuUGllY2U7XG4gICAgICBwcm9tb3RlZFBpZWNlOiBzZy5QaWVjZTtcbiAgICAgIGtleTogc2cuS2V5O1xuICAgICAgZHJhZ2dlZDogYm9vbGVhbjsgLy8gbm8gYW5pbWF0aW9ucyB3aXRoIGRyYWdcbiAgICAgIGtleWJvYXJkQ2hvaWNlPzogYm9vbGVhbjsgLy8gdW5kZWZpbmVkIGRlZmF1bHRzIHRvIHRoZSBwcm9tb3RlZCBvcHRpb25cbiAgICB9O1xuICAgIGV2ZW50czoge1xuICAgICAgaW5pdGlhdGVkPzogKCkgPT4gdm9pZDsgLy8gY2FsbGVkIHdoZW4gcHJvbW90aW9uIGRpYWxvZyBpcyBzdGFydGVkXG4gICAgICBhZnRlcj86IChwaWVjZTogc2cuUGllY2UpID0+IHZvaWQ7IC8vIGNhbGxlZCBhZnRlciB1c2VyIHNlbGVjdHMgYSBwaWVjZVxuICAgICAgY2FuY2VsPzogKCkgPT4gdm9pZDsgLy8gY2FsbGVkIHdoZW4gYW4gb3BlbiBkaWFsb2cgaXMgZGlzbWlzc2VkIHdpdGhvdXQgYSBjaG9pY2VcbiAgICB9O1xuICAgIHByZXZQcm9tb3Rpb25IYXNoOiBzdHJpbmc7XG4gIH07XG4gIGZvcnN5dGg6IHtcbiAgICB0b0ZvcnN5dGg/OiAocm9sZTogc2cuUm9sZVN0cmluZykgPT4gc3RyaW5nIHwgdW5kZWZpbmVkO1xuICAgIGZyb21Gb3JzeXRoPzogKHN0cjogc3RyaW5nKSA9PiBzZy5Sb2xlU3RyaW5nIHwgdW5kZWZpbmVkO1xuICB9O1xuICBldmVudHM6IHtcbiAgICBjaGFuZ2U/OiAoKSA9PiB2b2lkOyAvLyBjYWxsZWQgYWZ0ZXIgdGhlIHNpdHVhdGlvbiBjaGFuZ2VzIG9uIHRoZSBib2FyZFxuICAgIG1vdmU/OiAob3JpZzogc2cuS2V5LCBkZXN0OiBzZy5LZXksIHByb206IGJvb2xlYW4sIGNhcHR1cmVkUGllY2U/OiBzZy5QaWVjZSkgPT4gdm9pZDtcbiAgICBkcm9wPzogKHBpZWNlOiBzZy5QaWVjZSwga2V5OiBzZy5LZXksIHByb206IGJvb2xlYW4pID0+IHZvaWQ7XG4gICAgc2VsZWN0PzogKGtleTogc2cuS2V5KSA9PiB2b2lkOyAvLyBjYWxsZWQgd2hlbiBhIHNxdWFyZSBpcyBzZWxlY3RlZFxuICAgIHVuc2VsZWN0PzogKGtleTogc2cuS2V5KSA9PiB2b2lkOyAvLyBjYWxsZWQgd2hlbiBhIHNlbGVjdGVkIHNxdWFyZSBpcyBkaXJlY3RseSB1bnNlbGVjdGVkIC0gZHJvcHBlZCBiYWNrIG9yIGNsaWNrZWQgb24gdGhlIG9yaWdpbmFsIHNxdWFyZVxuICAgIHBpZWNlU2VsZWN0PzogKHBpZWNlOiBzZy5QaWVjZSkgPT4gdm9pZDsgLy8gY2FsbGVkIHdoZW4gYSBwaWVjZSBpbiBoYW5kIGlzIHNlbGVjdGVkXG4gICAgcGllY2VVbnNlbGVjdD86IChwaWVjZTogc2cuUGllY2UpID0+IHZvaWQ7IC8vIGNhbGxlZCB3aGVuIGEgc2VsZWN0ZWQgcGllY2UgaXMgZGlyZWN0bHkgdW5zZWxlY3RlZCAtIGRyb3BwZWQgYmFjayBvciBjbGlja2VkIG9uIHRoZSBzYW1lIHBpZWNlXG4gICAgaW5zZXJ0PzogKGJvYXJkRWxlbWVudHM/OiBzZy5Cb2FyZEVsZW1lbnRzLCBoYW5kRWxlbWVudHM/OiBzZy5IYW5kRWxlbWVudHMpID0+IHZvaWQ7IC8vIHdoZW4gdGhlIGJvYXJkIG9yIGhhbmRzIERPTSBoYXMgYmVlbiAocmUpaW5zZXJ0ZWRcbiAgfTtcbiAgZHJhd2FibGU6IERyYXdhYmxlO1xufVxuZXhwb3J0IGludGVyZmFjZSBTdGF0ZSBleHRlbmRzIEhlYWRsZXNzU3RhdGUge1xuICBkb206IHNnLkRvbTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGRlZmF1bHRzKCk6IEhlYWRsZXNzU3RhdGUge1xuICByZXR1cm4ge1xuICAgIHBpZWNlczogbmV3IE1hcCgpLFxuICAgIGRpbWVuc2lvbnM6IHsgZmlsZXM6IDksIHJhbmtzOiA5IH0sXG4gICAgb3JpZW50YXRpb246ICdzZW50ZScsXG4gICAgdHVybkNvbG9yOiAnc2VudGUnLFxuICAgIGFjdGl2ZUNvbG9yOiAnYm90aCcsXG4gICAgdmlld09ubHk6IGZhbHNlLFxuICAgIHNxdWFyZVJhdGlvOiBbMTEsIDEyXSxcbiAgICBkaXNhYmxlQ29udGV4dE1lbnU6IHRydWUsXG4gICAgYmxvY2tUb3VjaFNjcm9sbDogZmFsc2UsXG4gICAgc2NhbGVEb3duUGllY2VzOiB0cnVlLFxuICAgIGNvb3JkaW5hdGVzOiB7IGVuYWJsZWQ6IHRydWUsIGZpbGVzOiAnbnVtZXJpYycsIHJhbmtzOiAnbnVtZXJpYycgfSxcbiAgICBoaWdobGlnaHQ6IHsgbGFzdERlc3RzOiB0cnVlLCBjaGVjazogdHJ1ZSwgY2hlY2tSb2xlczogWydraW5nJ10sIGhvdmVyZWQ6IGZhbHNlIH0sXG4gICAgYW5pbWF0aW9uOiB7IGVuYWJsZWQ6IHRydWUsIGhhbmRzOiB0cnVlLCBkdXJhdGlvbjogMjUwIH0sXG4gICAgaGFuZHM6IHtcbiAgICAgIGlubGluZWQ6IGZhbHNlLFxuICAgICAgaGFuZE1hcDogbmV3IE1hcDxzZy5Db2xvciwgc2cuSGFuZD4oW1xuICAgICAgICBbJ3NlbnRlJywgbmV3IE1hcCgpXSxcbiAgICAgICAgWydnb3RlJywgbmV3IE1hcCgpXSxcbiAgICAgIF0pLFxuICAgICAgcm9sZXM6IFsncm9vaycsICdiaXNob3AnLCAnZ29sZCcsICdzaWx2ZXInLCAna25pZ2h0JywgJ2xhbmNlJywgJ3Bhd24nXSxcbiAgICB9LFxuICAgIG1vdmFibGU6IHsgZnJlZTogdHJ1ZSwgc2hvd0Rlc3RzOiB0cnVlLCBldmVudHM6IHt9IH0sXG4gICAgZHJvcHBhYmxlOiB7IGZyZWU6IHRydWUsIHNob3dEZXN0czogdHJ1ZSwgc3BhcmU6IGZhbHNlLCBldmVudHM6IHt9IH0sXG4gICAgcHJlbW92YWJsZTogeyBlbmFibGVkOiB0cnVlLCBzaG93RGVzdHM6IHRydWUsIGV2ZW50czoge30gfSxcbiAgICBwcmVkcm9wcGFibGU6IHsgZW5hYmxlZDogdHJ1ZSwgc2hvd0Rlc3RzOiB0cnVlLCBldmVudHM6IHt9IH0sXG4gICAgZHJhZ2dhYmxlOiB7XG4gICAgICBlbmFibGVkOiB0cnVlLFxuICAgICAgZGlzdGFuY2U6IDMsXG4gICAgICBhdXRvRGlzdGFuY2U6IHRydWUsXG4gICAgICBzaG93R2hvc3Q6IHRydWUsXG4gICAgICBzaG93VG91Y2hTcXVhcmVPdmVybGF5OiB0cnVlLFxuICAgICAgZGVsZXRlT25Ecm9wT2ZmOiBmYWxzZSxcbiAgICAgIGFkZFRvSGFuZE9uRHJvcE9mZjogZmFsc2UsXG4gICAgfSxcbiAgICBzZWxlY3RhYmxlOiB7IGVuYWJsZWQ6IHRydWUsIGZvcmNlU3BhcmVzOiBmYWxzZSwgZGVsZXRlT25Ub3VjaDogZmFsc2UsIGFkZFNwYXJlc1RvSGFuZDogZmFsc2UgfSxcbiAgICBrZXlib2FyZDogeyBlbmFibGVkOiBmYWxzZSwgZm9jdXNlZDogZmFsc2UgfSxcbiAgICBwcm9tb3Rpb246IHtcbiAgICAgIG1vdmVQcm9tb3Rpb25EaWFsb2c6ICgpID0+IGZhbHNlLFxuICAgICAgZm9yY2VNb3ZlUHJvbW90aW9uOiAoKSA9PiBmYWxzZSxcbiAgICAgIGRyb3BQcm9tb3Rpb25EaWFsb2c6ICgpID0+IGZhbHNlLFxuICAgICAgZm9yY2VEcm9wUHJvbW90aW9uOiAoKSA9PiBmYWxzZSxcbiAgICAgIHByb21vdGVzVG86ICgpID0+IHVuZGVmaW5lZCxcbiAgICAgIHVucHJvbW90ZXNUbzogKCkgPT4gdW5kZWZpbmVkLFxuICAgICAgZXZlbnRzOiB7fSxcbiAgICAgIHByZXZQcm9tb3Rpb25IYXNoOiAnJyxcbiAgICB9LFxuICAgIGZvcnN5dGg6IHt9LFxuICAgIGV2ZW50czoge30sXG4gICAgZHJhd2FibGU6IHtcbiAgICAgIGVuYWJsZWQ6IHRydWUsIC8vIGNhbiBkcmF3XG4gICAgICB2aXNpYmxlOiB0cnVlLCAvLyBjYW4gdmlld1xuICAgICAgZm9yY2VkOiBmYWxzZSwgLy8gY2FuIG9ubHkgZHJhd1xuICAgICAgZXJhc2VPbkNsaWNrOiB0cnVlLFxuICAgICAgc2hhcGVzOiBbXSxcbiAgICAgIGF1dG9TaGFwZXM6IFtdLFxuICAgICAgc3F1YXJlczogW10sXG4gICAgICBwcmV2U3ZnSGFzaDogJycsXG4gICAgfSxcbiAgfTtcbn1cbiIsICJpbXBvcnQgdHlwZSB7IEFwaSB9IGZyb20gJy4vYXBpLmpzJztcbmltcG9ydCB7IHN0YXJ0IH0gZnJvbSAnLi9hcGkuanMnO1xuaW1wb3J0IHR5cGUgeyBDb25maWcgfSBmcm9tICcuL2NvbmZpZy5qcyc7XG5pbXBvcnQgeyBjb25maWd1cmUgfSBmcm9tICcuL2NvbmZpZy5qcyc7XG5pbXBvcnQgeyByZWRyYXdBbGwgfSBmcm9tICcuL2RvbS5qcyc7XG5pbXBvcnQgeyBiaW5kRG9jdW1lbnQgfSBmcm9tICcuL2V2ZW50cy5qcyc7XG5pbXBvcnQgeyByZWRyYXdOb3csIHJlZHJhd1NoYXBlc05vdyB9IGZyb20gJy4vcmVkcmF3LmpzJztcbmltcG9ydCB0eXBlIHsgU3RhdGUgfSBmcm9tICcuL3N0YXRlLmpzJztcbmltcG9ydCB7IGRlZmF1bHRzIH0gZnJvbSAnLi9zdGF0ZS5qcyc7XG5pbXBvcnQgdHlwZSB7IERPTVJlY3RNYXAsIFBpZWNlTmFtZSwgUGllY2VOb2RlLCBXcmFwRWxlbWVudHMgfSBmcm9tICcuL3R5cGVzLmpzJztcbmltcG9ydCAqIGFzIHV0aWwgZnJvbSAnLi91dGlsLmpzJztcblxuZXhwb3J0IGZ1bmN0aW9uIFNob2dpZ3JvdW5kKGNvbmZpZz86IENvbmZpZywgd3JhcEVsZW1lbnRzPzogV3JhcEVsZW1lbnRzKTogQXBpIHtcbiAgY29uc3Qgc3RhdGUgPSBkZWZhdWx0cygpIGFzIFN0YXRlO1xuICBjb25maWd1cmUoc3RhdGUsIGNvbmZpZyB8fCB7fSk7XG5cbiAgY29uc3QgcmVkcmF3U3RhdGVOb3cgPSAoc2tpcFNoYXBlcz86IGJvb2xlYW4pID0+IHtcbiAgICByZWRyYXdOb3coc3RhdGUsIHNraXBTaGFwZXMpO1xuICB9O1xuXG4gIHN0YXRlLmRvbSA9IHtcbiAgICB3cmFwRWxlbWVudHM6IHt9LFxuICAgIGVsZW1lbnRzOiB7fSxcbiAgICBib3VuZHM6IHtcbiAgICAgIGJvYXJkOiB7XG4gICAgICAgIGJvdW5kczogdXRpbC5tZW1vKCgpID0+IHN0YXRlLmRvbS5lbGVtZW50cy5ib2FyZD8ucGllY2VzLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpKSxcbiAgICAgIH0sXG4gICAgICBoYW5kczoge1xuICAgICAgICBib3VuZHM6IHV0aWwubWVtbygoKSA9PiB7XG4gICAgICAgICAgY29uc3QgaGFuZHNSZWN0czogRE9NUmVjdE1hcDwndG9wJyB8ICdib3R0b20nPiA9IG5ldyBNYXAoKTtcbiAgICAgICAgICBjb25zdCBoYW5kRWxzID0gc3RhdGUuZG9tLmVsZW1lbnRzLmhhbmRzO1xuICAgICAgICAgIGlmIChoYW5kRWxzPy50b3ApIGhhbmRzUmVjdHMuc2V0KCd0b3AnLCBoYW5kRWxzLnRvcC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKSk7XG4gICAgICAgICAgaWYgKGhhbmRFbHM/LmJvdHRvbSkgaGFuZHNSZWN0cy5zZXQoJ2JvdHRvbScsIGhhbmRFbHMuYm90dG9tLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpKTtcbiAgICAgICAgICByZXR1cm4gaGFuZHNSZWN0cztcbiAgICAgICAgfSksXG4gICAgICAgIHBpZWNlQm91bmRzOiB1dGlsLm1lbW8oKCkgPT4ge1xuICAgICAgICAgIGNvbnN0IGhhbmRQaWVjZXNSZWN0czogRE9NUmVjdE1hcDxQaWVjZU5hbWU+ID0gbmV3IE1hcCgpO1xuICAgICAgICAgIGNvbnN0IGhhbmRFbHMgPSBzdGF0ZS5kb20uZWxlbWVudHMuaGFuZHM7XG5cbiAgICAgICAgICBpZiAoaGFuZEVscz8udG9wKSB7XG4gICAgICAgICAgICBsZXQgd3JhcEVsID0gaGFuZEVscy50b3AuZmlyc3RFbGVtZW50Q2hpbGQgYXMgSFRNTEVsZW1lbnQgfCB1bmRlZmluZWQ7XG4gICAgICAgICAgICB3aGlsZSAod3JhcEVsKSB7XG4gICAgICAgICAgICAgIGNvbnN0IHBpZWNlRWwgPSB3cmFwRWwuZmlyc3RFbGVtZW50Q2hpbGQgYXMgUGllY2VOb2RlO1xuICAgICAgICAgICAgICBjb25zdCBwaWVjZSA9IHsgcm9sZTogcGllY2VFbC5zZ1JvbGUsIGNvbG9yOiBwaWVjZUVsLnNnQ29sb3IgfTtcbiAgICAgICAgICAgICAgaGFuZFBpZWNlc1JlY3RzLnNldCh1dGlsLnBpZWNlTmFtZU9mKHBpZWNlKSwgcGllY2VFbC5nZXRCb3VuZGluZ0NsaWVudFJlY3QoKSk7XG4gICAgICAgICAgICAgIHdyYXBFbCA9IHdyYXBFbC5uZXh0RWxlbWVudFNpYmxpbmcgYXMgSFRNTEVsZW1lbnQgfCB1bmRlZmluZWQ7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfVxuICAgICAgICAgIGlmIChoYW5kRWxzPy5ib3R0b20pIHtcbiAgICAgICAgICAgIGxldCB3cmFwRWwgPSBoYW5kRWxzLmJvdHRvbS5maXJzdEVsZW1lbnRDaGlsZCBhcyBIVE1MRWxlbWVudCB8IHVuZGVmaW5lZDtcbiAgICAgICAgICAgIHdoaWxlICh3cmFwRWwpIHtcbiAgICAgICAgICAgICAgY29uc3QgcGllY2VFbCA9IHdyYXBFbC5maXJzdEVsZW1lbnRDaGlsZCBhcyBQaWVjZU5vZGU7XG4gICAgICAgICAgICAgIGNvbnN0IHBpZWNlID0geyByb2xlOiBwaWVjZUVsLnNnUm9sZSwgY29sb3I6IHBpZWNlRWwuc2dDb2xvciB9O1xuICAgICAgICAgICAgICBoYW5kUGllY2VzUmVjdHMuc2V0KHV0aWwucGllY2VOYW1lT2YocGllY2UpLCBwaWVjZUVsLmdldEJvdW5kaW5nQ2xpZW50UmVjdCgpKTtcbiAgICAgICAgICAgICAgd3JhcEVsID0gd3JhcEVsLm5leHRFbGVtZW50U2libGluZyBhcyBIVE1MRWxlbWVudCB8IHVuZGVmaW5lZDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG4gICAgICAgICAgcmV0dXJuIGhhbmRQaWVjZXNSZWN0cztcbiAgICAgICAgfSksXG4gICAgICB9LFxuICAgIH0sXG4gICAgcmVkcmF3Tm93OiByZWRyYXdTdGF0ZU5vdyxcbiAgICByZWRyYXc6IGRlYm91bmNlUmVkcmF3KHJlZHJhd1N0YXRlTm93KSxcbiAgICByZWRyYXdTaGFwZXM6IGRlYm91bmNlUmVkcmF3KCgpID0+IHJlZHJhd1NoYXBlc05vdyhzdGF0ZSkpLFxuICAgIHVuYmluZDogYmluZERvY3VtZW50KHN0YXRlKSxcbiAgICBlbGVtZW50VW5iaW5kczogbmV3IE1hcCgpLFxuICAgIGRlc3Ryb3llZDogZmFsc2UsXG4gIH07XG5cbiAgaWYgKHdyYXBFbGVtZW50cykgcmVkcmF3QWxsKHdyYXBFbGVtZW50cywgc3RhdGUpO1xuXG4gIHJldHVybiBzdGFydChzdGF0ZSk7XG59XG5cbmZ1bmN0aW9uIGRlYm91bmNlUmVkcmF3KGY6ICguLi5hcmdzOiBhbnlbXSkgPT4gdm9pZCk6ICguLi5hcmdzOiBhbnlbXSkgPT4gdm9pZCB7XG4gIGxldCByZWRyYXdpbmcgPSBmYWxzZTtcbiAgcmV0dXJuICguLi5hcmdzOiBhbnlbXSkgPT4ge1xuICAgIGlmIChyZWRyYXdpbmcpIHJldHVybjtcbiAgICByZWRyYXdpbmcgPSB0cnVlO1xuICAgIHJlcXVlc3RBbmltYXRpb25GcmFtZSgoKSA9PiB7XG4gICAgICB0cnkge1xuICAgICAgICBmKC4uLmFyZ3MpO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcmVkcmF3aW5nID0gZmFsc2U7XG4gICAgICB9XG4gICAgfSk7XG4gIH07XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQUFBO0FBQUE7QUFBQTtBQUFBOzs7QUNFTyxNQUFNLFNBQVMsQ0FBQyxTQUFTLE1BQU07QUFFL0IsTUFBTSxRQUFRO0FBQUEsSUFDbkI7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNGO0FBQ08sTUFBTSxRQUFRO0FBQUEsSUFDbkI7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxJQUNBO0FBQUEsSUFDQTtBQUFBLElBQ0E7QUFBQSxFQUNGO0FBRU8sTUFBTSxVQUEwQixNQUFNLFVBQVU7QUFBQSxJQUNyRCxHQUFHLE1BQU0sSUFBSSxDQUFDLE1BQU0sTUFBTSxJQUFJLENBQUMsTUFBTSxJQUFJLENBQUMsQ0FBQztBQUFBLEVBQzdDOzs7QUN4Q08sTUFBTSxVQUFVLENBQUMsUUFBd0IsUUFBUSxJQUFJLENBQUMsSUFBSSxLQUFLLElBQUksQ0FBQyxDQUFDO0FBRXJFLE1BQU0sVUFBVSxDQUFDLE1BQXNCO0FBQzVDLFFBQUksRUFBRSxTQUFTLEVBQUcsUUFBTyxDQUFDLEVBQUUsV0FBVyxDQUFDLElBQUksSUFBSSxFQUFFLFdBQVcsQ0FBQyxJQUFJLEVBQUU7QUFBQSxRQUMvRCxRQUFPLENBQUMsRUFBRSxXQUFXLENBQUMsSUFBSSxJQUFJLEVBQUUsV0FBVyxDQUFDLElBQUksRUFBRTtBQUFBLEVBQ3pEO0FBRU8sV0FBUyxLQUFRLEdBQXdCO0FBQzlDLFFBQUk7QUFDSixVQUFNLE1BQU0sTUFBUztBQUNuQixVQUFJLE1BQU0sT0FBVyxLQUFJLEVBQUU7QUFDM0IsYUFBTztBQUFBLElBQ1Q7QUFDQSxRQUFJLFFBQVEsTUFBTTtBQUNoQixVQUFJO0FBQUEsSUFDTjtBQUNBLFdBQU87QUFBQSxFQUNUO0FBRU8sV0FBUyxpQkFDZCxNQUNHLE1BQ0c7QUFDTixRQUFJLEVBQUcsWUFBVyxNQUFNLEVBQUUsR0FBRyxJQUFJLEdBQUcsQ0FBQztBQUFBLEVBQ3ZDO0FBRU8sTUFBTSxXQUFXLENBQUMsTUFBMkIsTUFBTSxVQUFVLFNBQVM7QUFFdEUsTUFBTSxXQUFXLENBQUMsTUFBeUIsTUFBTTtBQUVqRCxNQUFNLGFBQWEsQ0FBQyxNQUFjLFNBQXlCO0FBQ2hFLFVBQU0sS0FBSyxLQUFLLENBQUMsSUFBSSxLQUFLLENBQUM7QUFDM0IsVUFBTSxLQUFLLEtBQUssQ0FBQyxJQUFJLEtBQUssQ0FBQztBQUMzQixXQUFPLEtBQUssS0FBSyxLQUFLO0FBQUEsRUFDeEI7QUFFTyxXQUFTLE1BQU0sT0FBdUQ7QUFDM0UsV0FBTyxPQUFPLFVBQVU7QUFBQSxFQUMxQjtBQUVPLE1BQU0sWUFBWSxDQUFDLElBQWMsT0FDdEMsR0FBRyxTQUFTLEdBQUcsUUFBUSxHQUFHLFVBQVUsR0FBRztBQUV6QyxNQUFNLHFCQUFxQixDQUN6QixLQUNBLE1BQ0EsU0FDQSxTQUNBLFlBQ2tCO0FBQUEsS0FDakIsVUFBVSxLQUFLLFFBQVEsSUFBSSxJQUFJLENBQUMsSUFBSSxJQUFJLENBQUMsS0FBSztBQUFBLEtBQzlDLFVBQVUsSUFBSSxDQUFDLElBQUksS0FBSyxRQUFRLElBQUksSUFBSSxDQUFDLEtBQUs7QUFBQSxFQUNqRDtBQUVPLE1BQU0sb0JBQW9CLENBQy9CLE1BQ0EsV0FDdUQ7QUFDdkQsVUFBTSxVQUFVLE9BQU8sUUFBUSxLQUFLO0FBQ3BDLFVBQU0sVUFBVSxPQUFPLFNBQVMsS0FBSztBQUNyQyxXQUFPLENBQUMsS0FBSyxZQUFZLG1CQUFtQixLQUFLLE1BQU0sU0FBUyxTQUFTLE9BQU87QUFBQSxFQUNsRjtBQUVPLE1BQU0sb0JBQ1gsQ0FBQyxTQUNELENBQUMsS0FBSyxZQUNKLG1CQUFtQixLQUFLLE1BQU0sU0FBUyxLQUFLLEdBQUc7QUFFNUMsTUFBTSxlQUFlLENBQUMsSUFBaUIsS0FBb0IsVUFBd0I7QUFDeEYsT0FBRyxNQUFNLFlBQVksYUFBYSxJQUFJLENBQUMsQ0FBQyxNQUFNLElBQUksQ0FBQyxDQUFDLGFBQWEsS0FBSztBQUFBLEVBQ3hFO0FBRU8sTUFBTSxlQUFlLENBQzFCLElBQ0EsVUFDQSxhQUNBLFVBQ1M7QUFDVCxPQUFHLE1BQU0sWUFBWSxhQUFhLFNBQVMsQ0FBQyxJQUFJLFdBQVcsS0FBSyxTQUFTLENBQUMsSUFBSSxXQUFXLFlBQ3ZGLFNBQVMsV0FDWDtBQUFBLEVBQ0Y7QUFFTyxNQUFNLGFBQWEsQ0FBQyxJQUFpQixNQUFxQjtBQUMvRCxPQUFHLE1BQU0sVUFBVSxJQUFJLEtBQUs7QUFBQSxFQUM5QjtBQUVBLE1BQU0sZUFBZSxDQUFDLE1BQThDO0FBQ2xFLFdBQU8sQ0FBQyxDQUFDLEVBQUUsV0FBVyxFQUFFLFlBQVk7QUFBQSxFQUN0QztBQUVPLE1BQU0sZ0JBQWdCLENBQUMsTUFBZ0Q7QUE5RjlFO0FBK0ZFLFFBQUksYUFBYSxDQUFDLEVBQUcsUUFBTyxDQUFDLEVBQUUsU0FBUyxFQUFFLE9BQU87QUFDakQsU0FBSSxPQUFFLGtCQUFGLG1CQUFrQixHQUFJLFFBQU8sQ0FBQyxFQUFFLGNBQWMsQ0FBQyxFQUFFLFNBQVMsRUFBRSxjQUFjLENBQUMsRUFBRSxPQUFPO0FBQ3hGO0FBQUEsRUFDRjtBQUVPLE1BQU0sZ0JBQWdCLENBQUMsTUFBOEIsRUFBRSxZQUFZLEtBQUssRUFBRSxXQUFXO0FBRXJGLE1BQU0saUJBQWlCLENBQUMsTUFBOEIsRUFBRSxZQUFZLEtBQUssRUFBRSxXQUFXO0FBRXRGLE1BQU0sV0FBVyxDQUFDLFNBQWlCLGNBQW9DO0FBQzVFLFVBQU0sS0FBSyxTQUFTLGNBQWMsT0FBTztBQUN6QyxRQUFJLFVBQVcsSUFBRyxZQUFZO0FBQzlCLFdBQU87QUFBQSxFQUNUO0FBRU8sV0FBUyxZQUFZLE9BQStCO0FBQ3pELFdBQU8sR0FBRyxNQUFNLEtBQUssSUFBSSxNQUFNLElBQUk7QUFBQSxFQUNyQztBQUVPLFdBQVMsZUFBZSxXQUFtQztBQUNoRSxVQUFNLFdBQVcsVUFBVSxNQUFNLEtBQUssQ0FBQztBQUN2QyxXQUFPLEVBQUUsT0FBTyxTQUFTLENBQUMsR0FBZSxNQUFNLFNBQVMsQ0FBQyxFQUFFO0FBQUEsRUFDN0Q7QUFFTyxXQUFTLFlBQVksSUFBcUM7QUFDL0QsV0FBTyxHQUFHLFlBQVk7QUFBQSxFQUN4QjtBQUNPLFdBQVMsYUFBYSxJQUFzQztBQUNqRSxXQUFPLEdBQUcsWUFBWTtBQUFBLEVBQ3hCO0FBRU8sV0FBUyxvQkFDZCxLQUNBLFNBQ0EsTUFDQSxRQUNlO0FBQ2YsVUFBTSxNQUFNLFFBQVEsR0FBRztBQUN2QixRQUFJLFNBQVM7QUFDWCxVQUFJLENBQUMsSUFBSSxLQUFLLFFBQVEsSUFBSSxJQUFJLENBQUM7QUFDL0IsVUFBSSxDQUFDLElBQUksS0FBSyxRQUFRLElBQUksSUFBSSxDQUFDO0FBQUEsSUFDakM7QUFDQSxXQUFPO0FBQUEsTUFDTCxPQUFPLE9BQVEsT0FBTyxRQUFRLElBQUksQ0FBQyxJQUFLLEtBQUssUUFBUSxPQUFPLFNBQVMsS0FBSyxRQUFRO0FBQUEsTUFDbEYsT0FBTyxNQUNKLE9BQU8sVUFBVSxLQUFLLFFBQVEsSUFBSSxJQUFJLENBQUMsS0FBTSxLQUFLLFFBQ25ELE9BQU8sVUFBVSxLQUFLLFFBQVE7QUFBQSxJQUNsQztBQUFBLEVBQ0Y7QUFFTyxXQUFTLG9CQUFvQixLQUFhLFNBQWtCLE1BQTZCO0FBQzlGLFVBQU0sTUFBTSxRQUFRLEdBQUc7QUFDdkIsUUFBSSxRQUFRLEtBQUssUUFBUSxJQUFJLElBQUksQ0FBQyxJQUFJLElBQUksQ0FBQyxJQUFJLEtBQUs7QUFDcEQsUUFBSSxDQUFDLFFBQVMsU0FBUSxLQUFLLFFBQVEsS0FBSyxRQUFRLElBQUk7QUFFcEQsV0FBTztBQUFBLEVBQ1Q7QUFFTyxXQUFTLGFBQWEsTUFBZSxLQUE2QjtBQUN2RSxXQUNFLEtBQUssUUFBUSxJQUFJLENBQUMsS0FDbEIsS0FBSyxPQUFPLElBQUksQ0FBQyxLQUNqQixLQUFLLE9BQU8sS0FBSyxRQUFRLElBQUksQ0FBQyxLQUM5QixLQUFLLE1BQU0sS0FBSyxTQUFTLElBQUksQ0FBQztBQUFBLEVBRWxDO0FBRU8sV0FBUyxXQUFXLE1BQWUsS0FBb0IsR0FBb0I7QUFDaEYsVUFBTSxDQUFDLEdBQUcsQ0FBQyxJQUFJO0FBRWYsVUFBTSxXQUFXLEtBQUssSUFBSSxLQUFLLE1BQU0sS0FBSyxJQUFJLEdBQUcsS0FBSyxLQUFLLENBQUM7QUFDNUQsVUFBTSxXQUFXLEtBQUssSUFBSSxLQUFLLEtBQUssS0FBSyxJQUFJLEdBQUcsS0FBSyxNQUFNLENBQUM7QUFFNUQsVUFBTSxLQUFLLElBQUk7QUFDZixVQUFNLEtBQUssSUFBSTtBQUVmLFdBQU8sS0FBSyxLQUFLLEtBQUssTUFBTSxJQUFJO0FBQUEsRUFDbEM7QUFFTyxXQUFTLGVBQ2QsS0FDQSxTQUNBLE1BQ0EsUUFDb0I7QUFDcEIsUUFBSSxPQUFPLEtBQUssTUFBTyxLQUFLLFNBQVMsSUFBSSxDQUFDLElBQUksT0FBTyxRQUFTLE9BQU8sS0FBSztBQUMxRSxRQUFJLFFBQVMsUUFBTyxLQUFLLFFBQVEsSUFBSTtBQUNyQyxRQUFJLE9BQU8sS0FBSyxNQUFPLEtBQUssU0FBUyxJQUFJLENBQUMsSUFBSSxPQUFPLE9BQVEsT0FBTyxNQUFNO0FBQzFFLFFBQUksQ0FBQyxRQUFTLFFBQU8sS0FBSyxRQUFRLElBQUk7QUFDdEMsV0FBTyxRQUFRLEtBQUssT0FBTyxLQUFLLFNBQVMsUUFBUSxLQUFLLE9BQU8sS0FBSyxRQUM5RCxRQUFRLENBQUMsTUFBTSxJQUFJLENBQUMsSUFDcEI7QUFBQSxFQUNOO0FBRU8sV0FBUyxxQkFDZCxLQUNBLE9BQ0EsUUFDc0I7QUFDdEIsZUFBVyxTQUFTLFFBQVE7QUFDMUIsaUJBQVcsUUFBUSxPQUFPO0FBQ3hCLGNBQU0sUUFBUSxFQUFFLE9BQU8sS0FBSztBQUM1QixjQUFNLFlBQVksT0FBTyxJQUFJLFlBQVksS0FBSyxDQUFDO0FBQy9DLFlBQUksYUFBYSxhQUFhLFdBQVcsR0FBRyxFQUFHLFFBQU87QUFBQSxNQUN4RDtBQUFBLElBQ0Y7QUFDQTtBQUFBLEVBQ0Y7QUFFTyxXQUFTLGVBQ2QsTUFDQSxLQUNBLFNBQ0EsTUFDQSxhQUNvQjtBQUNwQixVQUFNLE1BQU0sWUFBWSxRQUFRLEtBQUs7QUFDckMsVUFBTSxNQUFNLFlBQVksU0FBUyxLQUFLO0FBQ3RDLFFBQUksQ0FBQyxPQUFPLENBQUMsSUFBSztBQUNsQixRQUFJLFFBQVEsT0FBTyxZQUFZLFFBQVE7QUFDdkMsUUFBSSxRQUFTLFFBQU8sS0FBSyxRQUFRLElBQUk7QUFDckMsUUFBSSxRQUFRLE1BQU0sWUFBWSxPQUFPO0FBQ3JDLFFBQUksQ0FBQyxRQUFTLFFBQU8sS0FBSyxRQUFRLElBQUk7QUFDdEMsV0FBTyxDQUFDLE1BQU0sSUFBSTtBQUFBLEVBQ3BCOzs7QUM5TE8sV0FBUyxjQUFjLEVBQUUsU0FBUyxTQUFTLEdBQXdDO0FBQ3hGLFdBQU8sV0FBVyxZQUFZO0FBQUEsRUFDaEM7QUFFTyxXQUFTLEtBQVEsVUFBdUIsT0FBaUI7QUFDOUQsV0FBTyxjQUFjLE1BQU0sU0FBUyxJQUFJLFFBQVEsVUFBVSxLQUFLLElBQUksT0FBTyxVQUFVLEtBQUs7QUFBQSxFQUMzRjtBQUVPLFdBQVMsT0FBVSxVQUF1QixPQUFpQjtBQUNoRSxVQUFNLFNBQVMsU0FBUyxLQUFLO0FBQzdCLFVBQU0sSUFBSSxPQUFPO0FBQ2pCLFdBQU87QUFBQSxFQUNUO0FBVUEsV0FBUyxVQUFVLEtBQWEsT0FBK0I7QUFDN0QsV0FBTztBQUFBLE1BQ0w7QUFBQSxNQUNBLEtBQVUsUUFBUSxHQUFHO0FBQUEsTUFDckI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFdBQVMsT0FBTyxPQUFrQixRQUE0QztBQUM1RSxXQUFPLE9BQU8sS0FBSyxDQUFDLElBQUksT0FBTztBQUM3QixhQUFZLFdBQVcsTUFBTSxLQUFLLEdBQUcsR0FBRyxJQUFTLFdBQVcsTUFBTSxLQUFLLEdBQUcsR0FBRztBQUFBLElBQy9FLENBQUMsRUFBRSxDQUFDO0FBQUEsRUFDTjtBQUVBLFdBQVMsWUFBWSxZQUF1QixXQUFxQixTQUEwQjtBQUN6RixVQUFNLFFBQXFCLG9CQUFJLElBQUk7QUFDbkMsVUFBTSxVQUF1QixvQkFBSSxJQUFJO0FBQ3JDLFVBQU0sYUFBNkIsb0JBQUksSUFBSTtBQUMzQyxVQUFNLFdBQXdCLENBQUM7QUFDL0IsVUFBTSxPQUF1QixDQUFDO0FBQzlCLFVBQU0sWUFBWSxvQkFBSSxJQUF1QjtBQUU3QyxlQUFXLENBQUMsR0FBRyxDQUFDLEtBQUssWUFBWTtBQUMvQixnQkFBVSxJQUFJLEdBQUcsVUFBVSxHQUFHLENBQUMsQ0FBQztBQUFBLElBQ2xDO0FBQ0EsZUFBVyxPQUFPLFNBQVM7QUFDekIsWUFBTSxPQUFPLFFBQVEsT0FBTyxJQUFJLEdBQUc7QUFDbkMsWUFBTSxPQUFPLFVBQVUsSUFBSSxHQUFHO0FBQzlCLFVBQUksTUFBTTtBQUNSLFlBQUksTUFBTTtBQUNSLGNBQUksQ0FBTSxVQUFVLE1BQU0sS0FBSyxLQUFLLEdBQUc7QUFDckMscUJBQVMsS0FBSyxJQUFJO0FBQ2xCLGlCQUFLLEtBQUssVUFBVSxLQUFLLElBQUksQ0FBQztBQUFBLFVBQ2hDO0FBQUEsUUFDRixNQUFPLE1BQUssS0FBSyxVQUFVLEtBQUssSUFBSSxDQUFDO0FBQUEsTUFDdkMsV0FBVyxLQUFNLFVBQVMsS0FBSyxJQUFJO0FBQUEsSUFDckM7QUFDQSxRQUFJLFFBQVEsVUFBVSxPQUFPO0FBQzNCLGlCQUFXLFNBQVMsUUFBUTtBQUMxQixjQUFNLE9BQU8sUUFBUSxNQUFNLFFBQVEsSUFBSSxLQUFLO0FBQzVDLGNBQU0sT0FBTyxVQUFVLElBQUksS0FBSztBQUNoQyxZQUFJLFFBQVEsTUFBTTtBQUNoQixxQkFBVyxDQUFDLE1BQU0sQ0FBQyxLQUFLLE1BQU07QUFDNUIsa0JBQU0sUUFBa0IsRUFBRSxNQUFNLE1BQU07QUFDdEMsa0JBQU0sT0FBTyxLQUFLLElBQUksSUFBSSxLQUFLO0FBQy9CLGdCQUFJLE9BQU8sR0FBRztBQUNaLG9CQUFNLGtCQUFrQixRQUFRLElBQUksT0FBTyxNQUN4QyxZQUFZLEVBQ1osSUFBUyxZQUFZLEtBQUssQ0FBQztBQUM5QixvQkFBTSxTQUFTLFFBQVEsSUFBSSxPQUFPLE1BQU0sT0FBTztBQUMvQyxvQkFBTSxTQUNKLG1CQUFtQixTQUNWO0FBQUEsZ0JBQ0gsZ0JBQWdCO0FBQUEsZ0JBQ2hCLGdCQUFnQjtBQUFBLGdCQUNYLFNBQVMsUUFBUSxXQUFXO0FBQUEsZ0JBQ2pDLFFBQVE7QUFBQSxnQkFDUjtBQUFBLGNBQ0YsSUFDQTtBQUNOLGtCQUFJLFFBQVE7QUFFVix5QkFBUyxJQUFJLEdBQUcsSUFBSSxLQUFLLElBQUksSUFBSSxNQUFNLEtBQUssTUFBTSxHQUFHO0FBQ25ELDJCQUFTLEtBQUssRUFBRSxLQUFLLFFBQVEsTUFBTSxDQUFDO0FBQUEsY0FDeEM7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUNBLGVBQVcsUUFBUSxNQUFNO0FBQ3ZCLFlBQU0sT0FBTztBQUFBLFFBQ1g7QUFBQSxRQUNBLFNBQVMsT0FBTyxDQUFDLE1BQU07QUFDckIsY0FBUyxVQUFVLEtBQUssT0FBTyxFQUFFLEtBQUssRUFBRyxRQUFPO0FBRWhELGdCQUFNLFFBQVEsUUFBUSxVQUFVLFdBQVcsRUFBRSxNQUFNLElBQUk7QUFDdkQsZ0JBQU0sU0FBUyxTQUFTLEVBQUUsT0FBTyxFQUFFLE1BQU0sT0FBTyxNQUFNLE1BQU07QUFDNUQsZ0JBQU0sUUFBUSxRQUFRLFVBQVUsV0FBVyxLQUFLLE1BQU0sSUFBSTtBQUMxRCxnQkFBTSxTQUFTLFNBQVMsRUFBRSxPQUFPLEtBQUssTUFBTSxPQUFPLE1BQU0sTUFBTTtBQUMvRCxpQkFDRyxDQUFDLENBQUMsVUFBZSxVQUFVLEtBQUssT0FBTyxNQUFNLEtBQzdDLENBQUMsQ0FBQyxVQUFlLFVBQVUsUUFBUSxFQUFFLEtBQUs7QUFBQSxRQUUvQyxDQUFDO0FBQUEsTUFDSDtBQUNBLFVBQUksTUFBTTtBQUNSLGNBQU0sU0FBUyxDQUFDLEtBQUssSUFBSSxDQUFDLElBQUksS0FBSyxJQUFJLENBQUMsR0FBRyxLQUFLLElBQUksQ0FBQyxJQUFJLEtBQUssSUFBSSxDQUFDLENBQUM7QUFDcEUsY0FBTSxJQUFJLEtBQUssS0FBSyxPQUFPLE9BQU8sTUFBTSxDQUFlO0FBQ3ZELGlCQUFTLE9BQU8sU0FBUyxRQUFRLElBQUksR0FBRyxDQUFDO0FBQ3pDLFlBQUksQ0FBTSxVQUFVLEtBQUssT0FBTyxLQUFLLEtBQUssS0FBSyxLQUFLLElBQUssWUFBVyxJQUFJLEtBQUssS0FBSyxLQUFLLEtBQUs7QUFBQSxNQUM5RjtBQUFBLElBQ0Y7QUFDQSxlQUFXLEtBQUssVUFBVTtBQUN4QixVQUFJLEVBQUUsSUFBSyxTQUFRLElBQUksRUFBRSxLQUFLLEVBQUUsS0FBSztBQUFBLElBQ3ZDO0FBRUEsV0FBTztBQUFBLE1BQ0w7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLElBQ0Y7QUFBQSxFQUNGO0FBRUEsV0FBUyxLQUFLLE9BQWMsS0FBZ0M7QUFDMUQsVUFBTSxNQUFNLE1BQU0sVUFBVTtBQUM1QixRQUFJLFFBQVEsUUFBVztBQUVyQixVQUFJLENBQUMsTUFBTSxJQUFJLFVBQVcsT0FBTSxJQUFJLFVBQVU7QUFDOUM7QUFBQSxJQUNGO0FBQ0EsVUFBTSxPQUFPLEtBQUssTUFBTSxJQUFJLFNBQVMsSUFBSTtBQUN6QyxRQUFJLFFBQVEsR0FBRztBQUNiLFlBQU0sVUFBVSxVQUFVO0FBQzFCLFlBQU0sSUFBSSxVQUFVO0FBQUEsSUFDdEIsT0FBTztBQUNMLFlBQU0sT0FBTyxPQUFPLElBQUk7QUFDeEIsaUJBQVcsT0FBTyxJQUFJLEtBQUssTUFBTSxPQUFPLEdBQUc7QUFDekMsWUFBSSxDQUFDLElBQUksSUFBSSxDQUFDLElBQUk7QUFDbEIsWUFBSSxDQUFDLElBQUksSUFBSSxDQUFDLElBQUk7QUFBQSxNQUNwQjtBQUNBLFlBQU0sSUFBSSxVQUFVLElBQUk7QUFDeEIsNEJBQXNCLENBQUNBLE9BQU0sWUFBWSxJQUFJLE1BQU0sS0FBSyxPQUFPQSxJQUFHLENBQUM7QUFBQSxJQUNyRTtBQUFBLEVBQ0Y7QUFFQSxXQUFTLFFBQVcsVUFBdUIsT0FBaUI7QUFqTDVEO0FBbUxFLFVBQU0sYUFBd0IsSUFBSSxJQUFJLE1BQU0sTUFBTTtBQUNsRCxVQUFNLFlBQXNCLG9CQUFJLElBQUk7QUFBQSxNQUNsQyxDQUFDLFNBQVMsSUFBSSxJQUFJLE1BQU0sTUFBTSxRQUFRLElBQUksT0FBTyxDQUFDLENBQUM7QUFBQSxNQUNuRCxDQUFDLFFBQVEsSUFBSSxJQUFJLE1BQU0sTUFBTSxRQUFRLElBQUksTUFBTSxDQUFDLENBQUM7QUFBQSxJQUNuRCxDQUFDO0FBRUQsVUFBTSxTQUFTLFNBQVMsS0FBSztBQUM3QixVQUFNLE9BQU8sWUFBWSxZQUFZLFdBQVcsS0FBSztBQUNyRCxRQUFJLEtBQUssTUFBTSxRQUFRLEtBQUssUUFBUSxNQUFNO0FBQ3hDLFlBQU0sbUJBQWlCLFdBQU0sVUFBVSxZQUFoQixtQkFBeUIsV0FBVTtBQUMxRCxZQUFNLFVBQVUsVUFBVTtBQUFBLFFBQ3hCLE9BQU8sWUFBWSxJQUFJO0FBQUEsUUFDdkIsV0FBVyxJQUFJLEtBQUssSUFBSSxNQUFNLFVBQVUsVUFBVSxDQUFDO0FBQUEsUUFDbkQ7QUFBQSxNQUNGO0FBQ0EsVUFBSSxDQUFDLGVBQWdCLE1BQUssT0FBTyxZQUFZLElBQUksQ0FBQztBQUFBLElBQ3BELE9BQU87QUFFTCxZQUFNLElBQUksT0FBTztBQUFBLElBQ25CO0FBQ0EsV0FBTztBQUFBLEVBQ1Q7QUFHQSxXQUFTLE9BQU8sR0FBbUI7QUFDakMsV0FBTyxJQUFJLE1BQU0sSUFBSSxJQUFJLElBQUksS0FBSyxJQUFJLE1BQU0sSUFBSSxJQUFJLE1BQU0sSUFBSSxJQUFJLEtBQUs7QUFBQSxFQUN6RTs7O0FDek1PLFdBQVMsYUFBYSxHQUFrQixPQUF5QjtBQUp4RTtBQUtFLGFBQU8sT0FBRSxNQUFNLFFBQVEsSUFBSSxNQUFNLEtBQUssTUFBL0IsbUJBQWtDLElBQUksTUFBTSxVQUFTO0FBQUEsRUFDOUQ7QUFFTyxXQUFTLFVBQVUsR0FBa0IsT0FBaUIsTUFBTSxHQUFTO0FBQzFFLFVBQU0sT0FBTyxFQUFFLE1BQU0sUUFBUSxJQUFJLE1BQU0sS0FBSztBQUM1QyxVQUFNLFFBQ0gsRUFBRSxNQUFNLE1BQU0sU0FBUyxNQUFNLElBQUksSUFBSSxNQUFNLE9BQU8sRUFBRSxVQUFVLGFBQWEsTUFBTSxJQUFJLE1BQ3RGLE1BQU07QUFDUixRQUFJLFFBQVEsRUFBRSxNQUFNLE1BQU0sU0FBUyxJQUFJLEVBQUcsTUFBSyxJQUFJLE9BQU8sS0FBSyxJQUFJLElBQUksS0FBSyxLQUFLLEdBQUc7QUFBQSxFQUN0RjtBQUVPLFdBQVMsZUFBZSxHQUFrQixPQUFpQixNQUFNLEdBQVM7QUFDL0UsVUFBTSxPQUFPLEVBQUUsTUFBTSxRQUFRLElBQUksTUFBTSxLQUFLO0FBQzVDLFVBQU0sUUFDSCxFQUFFLE1BQU0sTUFBTSxTQUFTLE1BQU0sSUFBSSxJQUFJLE1BQU0sT0FBTyxFQUFFLFVBQVUsYUFBYSxNQUFNLElBQUksTUFDdEYsTUFBTTtBQUNSLFVBQU0sTUFBTSw2QkFBTSxJQUFJO0FBQ3RCLFFBQUksUUFBUSxJQUFLLE1BQUssSUFBSSxNQUFNLEtBQUssSUFBSSxNQUFNLEtBQUssQ0FBQyxDQUFDO0FBQUEsRUFDeEQ7QUFFTyxXQUFTLFdBQVcsR0FBa0IsUUFBMkI7QUFDdEUsV0FBTyxVQUFVLE9BQU8sYUFBYSxDQUFDLENBQUMsRUFBRSxVQUFVLE9BQU87QUFDMUQsUUFBSSxTQUFTLE9BQU87QUFDcEIsV0FBTyxRQUFRO0FBQ2IsWUFBTSxVQUFVLE9BQU87QUFDdkIsWUFBTSxRQUFRLEVBQUUsTUFBTSxRQUFRLFFBQVEsT0FBTyxRQUFRLFFBQVE7QUFFN0QsWUFBTSxTQUFTLEVBQUUsU0FBUztBQUMxQixhQUFPLFVBQVU7QUFBQSxRQUNmO0FBQUEsUUFDQSxFQUFFLFNBQVMsV0FDVCxDQUFDLEVBQUUsWUFDSCxDQUFDLEVBQUUsVUFBVSxXQUNiLENBQUMsQ0FBQyxVQUNGLENBQUMsTUFBTSxNQUFNLEtBQ2IsVUFBVSxRQUFRLEtBQUs7QUFBQSxNQUMzQjtBQUNBLGFBQU8sVUFBVSxPQUFPLG9CQUFvQixFQUFFLFNBQVMsT0FBTztBQUU5RCxZQUFNLE1BQU0sYUFBYSxHQUFHLEtBQUs7QUFDakMsWUFBTSxhQUFhLENBQUMsQ0FBQyxFQUFFLGlCQUFpQixVQUFVLE9BQU8sRUFBRSxhQUFhLEtBQUssQ0FBQyxFQUFFLFVBQVU7QUFFMUYsYUFBTyxVQUFVO0FBQUEsUUFDZjtBQUFBLFNBQ0MsRUFBRSxnQkFBZ0IsVUFBVSxFQUFFLGdCQUFnQixFQUFFLGNBQWM7QUFBQSxNQUNqRTtBQUNBLGFBQU8sVUFBVTtBQUFBLFFBQ2Y7QUFBQSxRQUNBLEVBQUUsZ0JBQWdCLFVBQVUsRUFBRSxnQkFBZ0IsRUFBRSxhQUFhO0FBQUEsTUFDL0Q7QUFDQSxhQUFPLFVBQVU7QUFBQSxRQUNmO0FBQUEsUUFDQSxFQUFFLFVBQVUsYUFBYSxDQUFDLENBQUMsRUFBRSxhQUFhLFVBQVUsT0FBTyxFQUFFLFNBQVM7QUFBQSxNQUN4RTtBQUNBLGFBQU8sVUFBVSxPQUFPLFdBQVcsQ0FBQyxDQUFDLEVBQUUsU0FBUyxTQUFTLFVBQVUsRUFBRSxTQUFTLE9BQU8sS0FBSyxDQUFDO0FBQzNGLGFBQU8sVUFBVTtBQUFBLFFBQ2Y7QUFBQSxRQUNBLENBQUMsQ0FBQyxFQUFFLGFBQWEsV0FBVyxVQUFVLEVBQUUsYUFBYSxRQUFRLE9BQU8sS0FBSztBQUFBLE1BQzNFO0FBQ0EsYUFBTyxRQUFRLEtBQUssSUFBSSxTQUFTO0FBQ2pDLGVBQVMsT0FBTztBQUFBLElBQ2xCO0FBQUEsRUFDRjs7O0FDOURPLFdBQVMsa0JBQWtCLE9BQTRCO0FBQzVELFVBQU0sY0FBYyxTQUFTLE1BQU0sV0FBVztBQUM5QyxhQUFTLEtBQUs7QUFDZCxVQUFNLFVBQVUsVUFBVSxNQUFNLFVBQVUsVUFBVSxNQUFNLFVBQVU7QUFBQSxFQUN0RTtBQUVPLFdBQVMsTUFBTSxPQUE0QjtBQUNoRCxhQUFTLEtBQUs7QUFDZCxpQkFBYSxLQUFLO0FBQ2xCLGlCQUFhLEtBQUs7QUFDbEIsVUFBTSxVQUFVLFVBQVUsTUFBTSxVQUFVLFVBQVUsTUFBTSxVQUFVO0FBQUEsRUFDdEU7QUFFTyxXQUFTLFVBQVUsT0FBc0IsUUFBNkI7QUFDM0UsZUFBVyxDQUFDLEtBQUssS0FBSyxLQUFLLFFBQVE7QUFDakMsVUFBSSxNQUFPLE9BQU0sT0FBTyxJQUFJLEtBQUssS0FBSztBQUFBLFVBQ2pDLE9BQU0sT0FBTyxPQUFPLEdBQUc7QUFBQSxJQUM5QjtBQUNBLHlCQUFxQixLQUFLO0FBQzFCLGtCQUFjLEtBQUs7QUFBQSxFQUNyQjtBQUVPLFdBQVMsVUFBVSxPQUFzQixhQUFrRDtBQUNoRyxRQUFJLE1BQU0sUUFBUSxXQUFXLEdBQUc7QUFDOUIsWUFBTSxTQUFTO0FBQUEsSUFDakIsT0FBTztBQUNMLFVBQUksZ0JBQWdCLEtBQU0sZUFBYyxNQUFNO0FBQzlDLFVBQUksYUFBYTtBQUNmLGNBQU0sU0FBbUIsQ0FBQztBQUMxQixtQkFBVyxDQUFDLEdBQUcsQ0FBQyxLQUFLLE1BQU0sUUFBUTtBQUNqQyxjQUFJLE1BQU0sVUFBVSxXQUFXLFNBQVMsRUFBRSxJQUFJLEtBQUssRUFBRSxVQUFVLFlBQWEsUUFBTyxLQUFLLENBQUM7QUFBQSxRQUMzRjtBQUNBLGNBQU0sU0FBUztBQUFBLE1BQ2pCLE1BQU8sT0FBTSxTQUFTO0FBQUEsSUFDeEI7QUFBQSxFQUNGO0FBRUEsV0FBUyxXQUFXLE9BQXNCLE1BQWMsTUFBYyxNQUFxQjtBQUN6RixVQUFNLFFBQVEsTUFBTSxPQUFPLElBQUksSUFBSTtBQUNuQyxRQUFJLENBQUMsTUFBTztBQUNaLGlCQUFhLEtBQUs7QUFDbEIsVUFBTSxXQUFXLFVBQVUsRUFBRSxPQUFPLG1CQUFLLFFBQVMsTUFBTSxNQUFNLEtBQUs7QUFDbkUscUJBQWlCLE1BQU0sV0FBVyxPQUFPLEtBQUssTUFBTSxNQUFNLElBQUk7QUFBQSxFQUNoRTtBQUVPLFdBQVMsYUFBYSxPQUE0QjtBQUN2RCxRQUFJLE1BQU0sV0FBVyxTQUFTO0FBQzVCLFlBQU0sV0FBVyxVQUFVO0FBQzNCLHVCQUFpQixNQUFNLFdBQVcsT0FBTyxLQUFLO0FBQUEsSUFDaEQ7QUFBQSxFQUNGO0FBRUEsV0FBUyxXQUFXLE9BQXNCLE9BQWlCLEtBQWEsTUFBcUI7QUFDM0YsaUJBQWEsS0FBSztBQUNsQixVQUFNLGFBQWEsVUFBVSxFQUFFLE9BQU8sS0FBSyxLQUFLO0FBQ2hELHFCQUFpQixNQUFNLGFBQWEsT0FBTyxLQUFLLE9BQU8sS0FBSyxJQUFJO0FBQUEsRUFDbEU7QUFFTyxXQUFTLGFBQWEsT0FBNEI7QUFDdkQsUUFBSSxNQUFNLGFBQWEsU0FBUztBQUM5QixZQUFNLGFBQWEsVUFBVTtBQUM3Qix1QkFBaUIsTUFBTSxhQUFhLE9BQU8sS0FBSztBQUFBLElBQ2xEO0FBQUEsRUFDRjtBQUVPLFdBQVMsU0FDZCxPQUNBLE1BQ0EsTUFDQSxNQUNvQjtBQUNwQixVQUFNLFlBQVksTUFBTSxPQUFPLElBQUksSUFBSTtBQUN2QyxVQUFNLFlBQVksTUFBTSxPQUFPLElBQUksSUFBSTtBQUN2QyxRQUFJLFNBQVMsUUFBUSxDQUFDLFVBQVcsUUFBTztBQUN4QyxVQUFNLFdBQVcsYUFBYSxVQUFVLFVBQVUsVUFBVSxRQUFRLFlBQVk7QUFDaEYsVUFBTSxZQUFZLFFBQVEsYUFBYSxPQUFPLFNBQVM7QUFDdkQsUUFBSSxTQUFTLE1BQU0sWUFBWSxTQUFTLE1BQU0sU0FBVSxVQUFTLEtBQUs7QUFDdEUsVUFBTSxPQUFPLElBQUksTUFBTSxhQUFhLFNBQVM7QUFDN0MsVUFBTSxPQUFPLE9BQU8sSUFBSTtBQUN4QixrQkFBYyxLQUFLO0FBQ25CLFVBQU0sWUFBWSxDQUFDLE1BQU0sSUFBSTtBQUM3QixVQUFNLFlBQVk7QUFDbEIsVUFBTSxTQUFTO0FBQ2YscUJBQWlCLE1BQU0sT0FBTyxNQUFNLE1BQU0sTUFBTSxNQUFNLFFBQVE7QUFDOUQscUJBQWlCLE1BQU0sT0FBTyxNQUFNO0FBQ3BDLFdBQU8sWUFBWTtBQUFBLEVBQ3JCO0FBRU8sV0FBUyxTQUNkLE9BQ0EsT0FDQSxLQUNBLE1BQ0EsUUFBaUIsTUFBTSxVQUFVLE9BQ3hCO0FBQ1QsVUFBTSxhQUFhLGFBQWEsT0FBTyxLQUFLO0FBQzVDLFFBQUksQ0FBQyxjQUFjLENBQUMsTUFBTyxRQUFPO0FBQ2xDLFVBQU0sWUFBWSxRQUFRLGFBQWEsT0FBTyxLQUFLO0FBQ25ELFFBQ0UsUUFBUSxNQUFNLFlBQ2IsQ0FBQyxTQUFTLGVBQWUsS0FBSyxNQUFNLGlCQUFpQixVQUFVLE1BQU0sZUFBZSxLQUFLO0FBRTFGLGVBQVMsS0FBSztBQUNoQixVQUFNLE9BQU8sSUFBSSxLQUFLLGFBQWEsS0FBSztBQUN4QyxrQkFBYyxLQUFLO0FBQ25CLFVBQU0sWUFBWSxDQUFDLEdBQUc7QUFDdEIsVUFBTSxZQUFZO0FBQ2xCLFVBQU0sU0FBUztBQUNmLFFBQUksQ0FBQyxNQUFPLGdCQUFlLE9BQU8sS0FBSztBQUN2QyxxQkFBaUIsTUFBTSxPQUFPLE1BQU0sT0FBTyxLQUFLLElBQUk7QUFDcEQscUJBQWlCLE1BQU0sT0FBTyxNQUFNO0FBQ3BDLFdBQU87QUFBQSxFQUNUO0FBRUEsV0FBUyxhQUNQLE9BQ0EsTUFDQSxNQUNBLE1BQ29CO0FBQ3BCLFVBQU0sU0FBUyxTQUFTLE9BQU8sTUFBTSxNQUFNLElBQUk7QUFDL0MsUUFBSSxRQUFRO0FBQ1YsWUFBTSxRQUFRLFFBQVE7QUFDdEIsWUFBTSxVQUFVLFFBQVE7QUFDeEIsWUFBTSxZQUFZLFNBQVMsTUFBTSxTQUFTO0FBQzFDLFlBQU0sVUFBVSxVQUFVO0FBQUEsSUFDNUI7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVBLFdBQVMsYUFDUCxPQUNBLE9BQ0EsS0FDQSxNQUNBLE9BQ1M7QUFDVCxVQUFNLFNBQVMsU0FBUyxPQUFPLE9BQU8sS0FBSyxNQUFNLEtBQUs7QUFDdEQsUUFBSSxRQUFRO0FBQ1YsWUFBTSxRQUFRLFFBQVE7QUFDdEIsWUFBTSxVQUFVLFFBQVE7QUFDeEIsWUFBTSxZQUFZLFNBQVMsTUFBTSxTQUFTO0FBQzFDLFlBQU0sVUFBVSxVQUFVO0FBQUEsSUFDNUI7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMsU0FDZCxPQUNBLE9BQ0EsS0FDQSxNQUNTO0FBQ1QsVUFBTSxXQUFXLFFBQVEsTUFBTSxVQUFVLG1CQUFtQixPQUFPLEdBQUc7QUFDdEUsUUFBSSxRQUFRLE9BQU8sT0FBTyxHQUFHLEdBQUc7QUFDOUIsWUFBTSxTQUFTLGFBQWEsT0FBTyxPQUFPLEtBQUssVUFBVSxNQUFNLFVBQVUsS0FBSztBQUM5RSxVQUFJLFFBQVE7QUFDVixpQkFBUyxLQUFLO0FBQ2QseUJBQWlCLE1BQU0sVUFBVSxPQUFPLE9BQU8sT0FBTyxLQUFLLFVBQVUsRUFBRSxTQUFTLE1BQU0sQ0FBQztBQUN2RixlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0YsV0FBVyxXQUFXLE9BQU8sT0FBTyxHQUFHLEdBQUc7QUFDeEMsaUJBQVcsT0FBTyxPQUFPLEtBQUssUUFBUTtBQUN0QyxlQUFTLEtBQUs7QUFDZCxhQUFPO0FBQUEsSUFDVDtBQUNBLGFBQVMsS0FBSztBQUNkLFdBQU87QUFBQSxFQUNUO0FBRU8sV0FBUyxTQUNkLE9BQ0EsTUFDQSxNQUNBLE1BQ1M7QUFDVCxVQUFNLFdBQVcsUUFBUSxNQUFNLFVBQVUsbUJBQW1CLE1BQU0sSUFBSTtBQUN0RSxRQUFJLFFBQVEsT0FBTyxNQUFNLElBQUksR0FBRztBQUM5QixZQUFNLFNBQVMsYUFBYSxPQUFPLE1BQU0sTUFBTSxRQUFRO0FBQ3ZELFVBQUksUUFBUTtBQUNWLGlCQUFTLEtBQUs7QUFDZCxjQUFNLFdBQTRCLEVBQUUsU0FBUyxNQUFNO0FBQ25ELFlBQUksV0FBVyxLQUFNLFVBQVMsV0FBVztBQUN6Qyx5QkFBaUIsTUFBTSxRQUFRLE9BQU8sT0FBTyxNQUFNLE1BQU0sVUFBVSxRQUFRO0FBQzNFLGVBQU87QUFBQSxNQUNUO0FBQUEsSUFDRixXQUFXLFdBQVcsT0FBTyxNQUFNLElBQUksR0FBRztBQUN4QyxpQkFBVyxPQUFPLE1BQU0sTUFBTSxRQUFRO0FBQ3RDLGVBQVMsS0FBSztBQUNkLGFBQU87QUFBQSxJQUNUO0FBQ0EsYUFBUyxLQUFLO0FBQ2QsV0FBTztBQUFBLEVBQ1Q7QUFFTyxXQUFTLG9CQUFvQixPQUFzQixPQUFpQixLQUFzQjtBQUMvRixVQUFNLGdCQUFnQixhQUFhLE9BQU8sS0FBSztBQUMvQyxRQUFJLE1BQU0sWUFBWSxNQUFNLFVBQVUsV0FBVyxDQUFDLGNBQWUsUUFBTztBQUV4RSxVQUFNLFVBQVUsVUFBVSxFQUFFLE9BQU8sZUFBZSxLQUFLLFNBQVMsQ0FBQyxDQUFDLE1BQU0sVUFBVSxRQUFRO0FBQzFGLFVBQU0sVUFBVTtBQUVoQixXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMsb0JBQW9CLE9BQXNCLE9BQWlCLEtBQXNCO0FBQy9GLFFBQ0UsZUFBZSxPQUFPLE9BQU8sR0FBRyxNQUMvQixRQUFRLE9BQU8sT0FBTyxHQUFHLEtBQUssV0FBVyxPQUFPLE9BQU8sR0FBRyxJQUMzRDtBQUNBLFVBQUksb0JBQW9CLE9BQU8sT0FBTyxHQUFHLEdBQUc7QUFDMUMseUJBQWlCLE1BQU0sVUFBVSxPQUFPLFNBQVM7QUFDakQsZUFBTztBQUFBLE1BQ1Q7QUFBQSxJQUNGO0FBQ0EsV0FBTztBQUFBLEVBQ1Q7QUFFTyxXQUFTLG9CQUFvQixPQUFzQixNQUFjLE1BQXVCO0FBQzdGLFFBQ0UsZUFBZSxPQUFPLE1BQU0sSUFBSSxNQUMvQixRQUFRLE9BQU8sTUFBTSxJQUFJLEtBQUssV0FBVyxPQUFPLE1BQU0sSUFBSSxJQUMzRDtBQUNBLFlBQU0sUUFBUSxNQUFNLE9BQU8sSUFBSSxJQUFJO0FBQ25DLFVBQUksU0FBUyxvQkFBb0IsT0FBTyxPQUFPLElBQUksR0FBRztBQUNwRCx5QkFBaUIsTUFBTSxVQUFVLE9BQU8sU0FBUztBQUNqRCxlQUFPO0FBQUEsTUFDVDtBQUFBLElBQ0Y7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVBLFdBQVMsYUFBYSxHQUFrQixPQUF1QztBQUM3RSxVQUFNLFdBQVcsRUFBRSxVQUFVLFdBQVcsTUFBTSxJQUFJO0FBQ2xELFdBQU8sYUFBYSxTQUFZLEVBQUUsT0FBTyxNQUFNLE9BQU8sTUFBTSxTQUFTLElBQUk7QUFBQSxFQUMzRTtBQUVPLFdBQVMsWUFBWSxPQUFzQixLQUFtQjtBQUNuRSxRQUFJLE1BQU0sT0FBTyxPQUFPLEdBQUcsR0FBRztBQUM1QixvQkFBYyxLQUFLO0FBQ25CLHVCQUFpQixNQUFNLE9BQU8sTUFBTTtBQUFBLElBQ3RDO0FBQUEsRUFDRjtBQUVPLFdBQVMsYUFDZCxPQUNBLEtBQ0EsTUFDQSxPQUNNO0FBQ04scUJBQWlCLE1BQU0sT0FBTyxRQUFRLEdBQUc7QUFHekMsUUFBSSxDQUFDLE1BQU0sVUFBVSxXQUFXLE1BQU0sYUFBYSxLQUFLO0FBQ3RELHVCQUFpQixNQUFNLE9BQU8sVUFBVSxHQUFHO0FBQzNDLGVBQVMsS0FBSztBQUNkO0FBQUEsSUFDRjtBQUdBLFFBQ0UsTUFBTSxXQUFXLFdBQ2pCLFNBQ0MsTUFBTSxXQUFXLGVBQWUsTUFBTSxpQkFBaUIsTUFBTSxVQUFVLE9BQ3hFO0FBQ0EsVUFBSSxNQUFNLGlCQUFpQixTQUFTLE9BQU8sTUFBTSxlQUFlLEtBQUssSUFBSSxFQUFHO0FBQUEsZUFDbkUsTUFBTSxZQUFZLFNBQVMsT0FBTyxNQUFNLFVBQVUsS0FBSyxJQUFJLEVBQUc7QUFBQSxJQUN6RTtBQUVBLFNBQ0csTUFBTSxXQUFXLFdBQVcsTUFBTSxVQUFVLFdBQVcsV0FDdkQsVUFBVSxPQUFPLEdBQUcsS0FBSyxhQUFhLE9BQU8sR0FBRyxJQUNqRDtBQUNBLGtCQUFZLE9BQU8sR0FBRztBQUFBLElBQ3hCO0FBQUEsRUFDRjtBQUVPLFdBQVMsWUFDZCxPQUNBLE9BQ0EsT0FDQSxPQUNBLEtBQ007QUFDTixxQkFBaUIsTUFBTSxPQUFPLGFBQWEsS0FBSztBQUVoRCxRQUFJLE1BQU0sV0FBVyxtQkFBbUIsTUFBTSxVQUFVLFNBQVMsTUFBTSxlQUFlO0FBQ3BGLGdCQUFVLE9BQU8sRUFBRSxNQUFNLE1BQU0sY0FBYyxNQUFNLE9BQU8sTUFBTSxNQUFNLENBQUM7QUFDdkUsdUJBQWlCLE1BQU0sT0FBTyxNQUFNO0FBQ3BDLGVBQVMsS0FBSztBQUFBLElBQ2hCLFdBQ0UsQ0FBQyxPQUNELENBQUMsTUFBTSxVQUFVLFdBQ2pCLE1BQU0saUJBQ04sVUFBVSxNQUFNLGVBQWUsS0FBSyxHQUNwQztBQUNBLHVCQUFpQixNQUFNLE9BQU8sZUFBZSxLQUFLO0FBQ2xELGVBQVMsS0FBSztBQUFBLElBQ2hCLFlBQ0csTUFBTSxXQUFXLFdBQVcsTUFBTSxVQUFVLFdBQVcsV0FDdkQsWUFBWSxPQUFPLE9BQU8sQ0FBQyxDQUFDLEtBQUssS0FBSyxlQUFlLE9BQU8sS0FBSyxJQUNsRTtBQUNBLHVCQUFpQixPQUFPLEtBQUs7QUFDN0IsWUFBTSxVQUFVLFFBQVEsQ0FBQyxDQUFDO0FBQUEsSUFDNUIsT0FBTztBQUNMLGVBQVMsS0FBSztBQUFBLElBQ2hCO0FBQUEsRUFDRjtBQUVPLFdBQVMsWUFBWSxPQUFzQixLQUFtQjtBQUNuRSxhQUFTLEtBQUs7QUFDZCxVQUFNLFdBQVc7QUFBQSxFQUNuQjtBQUVPLFdBQVMsaUJBQWlCLE9BQXNCLE9BQXVCO0FBQzVFLGFBQVMsS0FBSztBQUNkLFVBQU0sZ0JBQWdCO0FBQUEsRUFDeEI7QUFFTyxXQUFTLGNBQWMsT0FBNEI7QUFDeEQsVUFBTSxXQUFXLFFBQVEsTUFBTSxhQUFhLFFBQVE7QUFBQSxFQUN0RDtBQUVPLFdBQVMsU0FBUyxPQUE0QjtBQUNuRCxVQUFNLFdBQVcsTUFBTSxnQkFBZ0I7QUFDdkMsVUFBTSxVQUFVLFFBQVE7QUFDeEIsUUFBSSxNQUFNLFVBQVUsU0FBUztBQUMzQixZQUFNLFVBQVUsVUFBVSxNQUFNLFVBQVU7QUFDMUMsdUJBQWlCLE1BQU0sVUFBVSxPQUFPLE1BQU07QUFBQSxJQUNoRDtBQUFBLEVBQ0Y7QUFFTyxXQUFTLHFCQUFxQixPQUE0QjtBQUMvRCxVQUFNLFFBQVEsTUFBTSxXQUFXLE1BQU0sT0FBTyxJQUFJLE1BQU0sUUFBUSxJQUFJLE1BQU07QUFDeEUsUUFDRyxNQUFNLFVBQVUsWUFBWSxDQUFDLFNBQVMsQ0FBQyxVQUFVLE9BQU8sTUFBTSxVQUFVLFFBQVEsS0FBSyxNQUNyRixNQUFNLFlBQVksQ0FBQyxTQUNuQixNQUFNLGlCQUFpQixDQUFDLE1BQU0sVUFBVSxTQUFTLGFBQWEsT0FBTyxNQUFNLGFBQWEsS0FBSztBQUU5RixlQUFTLEtBQUs7QUFBQSxFQUNsQjtBQUVBLFdBQVMsVUFBVSxPQUFzQixNQUF1QjtBQUM5RCxVQUFNLFFBQVEsTUFBTSxPQUFPLElBQUksSUFBSTtBQUNuQyxXQUNFLENBQUMsQ0FBQyxVQUNELE1BQU0sZ0JBQWdCLFVBQ3BCLE1BQU0sZ0JBQWdCLE1BQU0sU0FBUyxNQUFNLGNBQWMsTUFBTTtBQUFBLEVBRXRFO0FBRUEsV0FBUyxZQUFZLE9BQXNCLE9BQWlCLE9BQXlCO0FBQ25GLFlBQ0csU0FBUyxhQUFhLE9BQU8sS0FBSyxJQUFJLE9BQ3RDLE1BQU0sZ0JBQWdCLFVBQ3BCLE1BQU0sZ0JBQWdCLE1BQU0sU0FBUyxNQUFNLGNBQWMsTUFBTTtBQUFBLEVBRXRFO0FBRU8sV0FBUyxRQUFRLE9BQXNCLE1BQWMsTUFBdUI7QUE1V25GO0FBNldFLFdBQ0UsU0FBUyxRQUNULFVBQVUsT0FBTyxJQUFJLE1BQ3BCLE1BQU0sUUFBUSxRQUFRLENBQUMsR0FBQyxpQkFBTSxRQUFRLFVBQWQsbUJBQXFCLElBQUksVUFBekIsbUJBQWdDLFNBQVM7QUFBQSxFQUV0RTtBQUVPLFdBQVMsUUFDZCxPQUNBLE9BQ0EsTUFDQSxRQUFpQixNQUFNLFVBQVUsT0FDeEI7QUF6WFg7QUEwWEUsV0FDRSxZQUFZLE9BQU8sT0FBTyxLQUFLLE1BQzlCLE1BQU0sVUFBVSxRQUNmLFNBQ0EsQ0FBQyxHQUFDLGlCQUFNLFVBQVUsVUFBaEIsbUJBQXVCLElBQUksWUFBWSxLQUFLLE9BQTVDLG1CQUFnRCxTQUFTO0FBQUEsRUFFakU7QUFFQSxXQUFTLGVBQWUsT0FBc0IsTUFBYyxNQUF1QjtBQUNqRixVQUFNLFFBQVEsTUFBTSxPQUFPLElBQUksSUFBSTtBQUNuQyxXQUFPLENBQUMsQ0FBQyxTQUFTLE1BQU0sVUFBVSxvQkFBb0IsTUFBTSxJQUFJO0FBQUEsRUFDbEU7QUFFQSxXQUFTLGVBQWUsT0FBc0IsT0FBaUIsS0FBc0I7QUFDbkYsV0FBTyxDQUFDLE1BQU0sVUFBVSxTQUFTLE1BQU0sVUFBVSxvQkFBb0IsT0FBTyxHQUFHO0FBQUEsRUFDakY7QUFFQSxXQUFTLGFBQWEsT0FBc0IsTUFBdUI7QUFDakUsVUFBTSxRQUFRLE1BQU0sT0FBTyxJQUFJLElBQUk7QUFDbkMsV0FDRSxDQUFDLENBQUMsU0FDRixNQUFNLFdBQVcsV0FDakIsTUFBTSxnQkFBZ0IsTUFBTSxTQUM1QixNQUFNLGNBQWMsTUFBTTtBQUFBLEVBRTlCO0FBRUEsV0FBUyxlQUFlLE9BQXNCLE9BQTBCO0FBQ3RFLFdBQ0UsYUFBYSxPQUFPLEtBQUssSUFBSSxLQUM3QixNQUFNLGFBQWEsV0FDbkIsTUFBTSxnQkFBZ0IsTUFBTSxTQUM1QixNQUFNLGNBQWMsTUFBTTtBQUFBLEVBRTlCO0FBRU8sV0FBUyxhQUFhLE9BQXNCLE1BQXdCO0FBQ3pFLFFBQUksQ0FBQyxhQUFhLE9BQU8sSUFBSSxLQUFLLENBQUMsTUFBTSxXQUFXLFNBQVUsUUFBTyxDQUFDO0FBQ3RFLFFBQUksQ0FBQyxNQUFNLFdBQVcsTUFBTyxPQUFNLFdBQVcsUUFBUSxvQkFBSSxJQUFJO0FBQzlELFFBQUksUUFBUSxNQUFNLFdBQVcsTUFBTSxJQUFJLElBQUk7QUFDM0MsUUFBSSxDQUFDLE9BQU87QUFDVixjQUFRLE1BQU0sV0FBVyxTQUFTLE1BQU0sTUFBTSxNQUFNO0FBQ3BELFlBQU0sV0FBVyxNQUFNLElBQUksTUFBTSxLQUFLO0FBQUEsSUFDeEM7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMsYUFBYSxPQUFzQixPQUEyQjtBQUM1RSxRQUFJLENBQUMsZUFBZSxPQUFPLEtBQUssS0FBSyxDQUFDLE1BQU0sYUFBYSxTQUFVLFFBQU8sQ0FBQztBQUMzRSxRQUFJLENBQUMsTUFBTSxhQUFhLE1BQU8sT0FBTSxhQUFhLFFBQVEsb0JBQUksSUFBSTtBQUNsRSxVQUFNLE9BQU8sWUFBWSxLQUFLO0FBQzlCLFFBQUksUUFBUSxNQUFNLGFBQWEsTUFBTSxJQUFJLElBQUk7QUFDN0MsUUFBSSxDQUFDLE9BQU87QUFDVixjQUFRLE1BQU0sYUFBYSxTQUFTLE9BQU8sTUFBTSxNQUFNO0FBQ3ZELFlBQU0sYUFBYSxNQUFNLElBQUksTUFBTSxLQUFLO0FBQUEsSUFDMUM7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMsV0FBVyxPQUFzQixNQUFjLE1BQXVCO0FBQ3BGLFdBQU8sU0FBUyxRQUFRLGFBQWEsT0FBTyxJQUFJLEVBQUUsU0FBUyxJQUFJO0FBQUEsRUFDakU7QUFFTyxXQUFTLFdBQVcsT0FBc0IsT0FBaUIsTUFBdUI7QUFDdkYsVUFBTSxZQUFZLE1BQU0sT0FBTyxJQUFJLElBQUk7QUFDdkMsWUFDRyxDQUFDLGFBQWEsVUFBVSxVQUFVLE1BQU0sZ0JBQ3pDLGFBQWEsT0FBTyxLQUFLLEVBQUUsU0FBUyxJQUFJO0FBQUEsRUFFNUM7QUFFTyxXQUFTLFlBQVksT0FBc0IsT0FBaUIsV0FBVyxPQUFnQjtBQUM1RixXQUNFLE1BQU0sVUFBVSxZQUNmLE1BQU0sZ0JBQWdCLFVBQ3BCLE1BQU0sZ0JBQWdCLE1BQU0sVUFDMUIsTUFBTSxjQUFjLE1BQU0sVUFDeEIsV0FBVyxNQUFNLGFBQWEsVUFBVSxNQUFNLFdBQVc7QUFBQSxFQUVwRTtBQUVPLFdBQVMsWUFBWSxPQUErQjtBQUN6RCxVQUFNQyxRQUFPLE1BQU0sV0FBVztBQUM5QixRQUFJLENBQUNBLE1BQU0sUUFBTztBQUNsQixVQUFNLE9BQU9BLE1BQUs7QUFDbEIsVUFBTSxPQUFPQSxNQUFLO0FBQ2xCLFVBQU0sT0FBT0EsTUFBSztBQUNsQixRQUFJLFVBQVU7QUFDZCxVQUFNLFFBQVEsTUFBTSxPQUFPLElBQUksSUFBSTtBQUNuQyxRQUFJLFNBQVMsVUFBVSxPQUFPQSxNQUFLLEtBQUssS0FBSyxRQUFRLE9BQU8sTUFBTSxJQUFJLEdBQUc7QUFDdkUsWUFBTSxTQUFTLGFBQWEsT0FBTyxNQUFNLE1BQU0sSUFBSTtBQUNuRCxVQUFJLFFBQVE7QUFDVixjQUFNLFdBQTRCLEVBQUUsU0FBUyxLQUFLO0FBQ2xELFlBQUksV0FBVyxLQUFNLFVBQVMsV0FBVztBQUN6Qyx5QkFBaUIsTUFBTSxRQUFRLE9BQU8sT0FBTyxNQUFNLE1BQU0sTUFBTSxRQUFRO0FBQ3ZFLGtCQUFVO0FBQUEsTUFDWjtBQUFBLElBQ0Y7QUFDQSxpQkFBYSxLQUFLO0FBQ2xCLFdBQU87QUFBQSxFQUNUO0FBRU8sV0FBUyxZQUFZLE9BQStCO0FBQ3pELFVBQU0sT0FBTyxNQUFNLGFBQWE7QUFDaEMsUUFBSSxDQUFDLEtBQU0sUUFBTztBQUNsQixVQUFNLFFBQVEsS0FBSztBQUNuQixVQUFNLE1BQU0sS0FBSztBQUNqQixVQUFNLE9BQU8sS0FBSztBQUNsQixRQUFJLFVBQVU7QUFFZCxRQUFJLFFBQVEsT0FBTyxPQUFPLEtBQUssS0FBSyxHQUFHO0FBQ3JDLFVBQUksYUFBYSxPQUFPLE9BQU8sS0FBSyxNQUFNLEtBQUssR0FBRztBQUNoRCx5QkFBaUIsTUFBTSxVQUFVLE9BQU8sT0FBTyxPQUFPLEtBQUssTUFBTSxFQUFFLFNBQVMsS0FBSyxDQUFDO0FBQ2xGLGtCQUFVO0FBQUEsTUFDWjtBQUFBLElBQ0Y7QUFDQSxpQkFBYSxLQUFLO0FBQ2xCLFdBQU87QUFBQSxFQUNUO0FBRU8sV0FBUyxpQkFBaUIsT0FBNEI7QUFDM0QsaUJBQWEsS0FBSztBQUNsQixpQkFBYSxLQUFLO0FBQ2xCLGFBQVMsS0FBSztBQUFBLEVBQ2hCO0FBRU8sV0FBUyxLQUFLLE9BQTRCO0FBQy9DLFVBQU0sY0FDSixNQUFNLFFBQVEsUUFDZCxNQUFNLFVBQVUsUUFDaEIsTUFBTSxVQUFVLFVBQ2hCLE1BQU0sVUFBVSxVQUNoQixNQUFNLFVBQ0o7QUFDSixxQkFBaUIsS0FBSztBQUFBLEVBQ3hCOzs7QUM3Zk8sV0FBUyxnQkFBZ0IsV0FBd0M7QUFDdEUsVUFBTUMsU0FBUSxVQUFVLE1BQU0sUUFBUSxDQUFDLEVBQUUsQ0FBQyxFQUFFLE1BQU0sR0FBRztBQUNyRCxVQUFNLFlBQVlBLE9BQU0sQ0FBQyxFQUFFLE1BQU0sRUFBRTtBQUNuQyxRQUFJLFdBQVc7QUFDZixRQUFJLE1BQU07QUFDVixlQUFXLEtBQUssV0FBVztBQUN6QixZQUFNLEtBQUssRUFBRSxXQUFXLENBQUM7QUFDekIsVUFBSSxLQUFLLE1BQU0sS0FBSyxHQUFJLE9BQU0sTUFBTSxLQUFLLEtBQUs7QUFBQSxlQUNyQyxNQUFNLEtBQUs7QUFDbEIsb0JBQVksTUFBTTtBQUNsQixjQUFNO0FBQUEsTUFDUjtBQUFBLElBQ0Y7QUFDQSxnQkFBWTtBQUNaLFdBQU8sRUFBRSxPQUFPLFVBQVUsT0FBT0EsT0FBTSxPQUFPO0FBQUEsRUFDaEQ7QUFFTyxXQUFTLFlBQ2QsTUFDQSxNQUNBLGFBQ1c7QUFDWCxVQUFNLGFBQWEsZUFBZTtBQUNsQyxVQUFNLFNBQW9CLG9CQUFJLElBQUk7QUFDbEMsUUFBSSxJQUFJLEtBQUssUUFBUTtBQUNyQixRQUFJLElBQUk7QUFDUixhQUFTLElBQUksR0FBRyxJQUFJLEtBQUssUUFBUSxLQUFLO0FBQ3BDLGNBQVEsS0FBSyxDQUFDLEdBQUc7QUFBQSxRQUNmLEtBQUs7QUFBQSxRQUNMLEtBQUs7QUFDSCxpQkFBTztBQUFBLFFBQ1QsS0FBSztBQUNILFlBQUU7QUFDRixjQUFJLElBQUksS0FBSyxRQUFRLEVBQUcsUUFBTztBQUMvQixjQUFJLEtBQUssUUFBUTtBQUNqQjtBQUFBLFFBQ0YsU0FBUztBQUNQLGdCQUFNLE1BQU0sS0FBSyxDQUFDLEVBQUUsV0FBVyxDQUFDO0FBQ2hDLGdCQUFNLE1BQU0sS0FBSyxJQUFJLENBQUMsS0FBSyxLQUFLLElBQUksQ0FBQyxFQUFFLFdBQVcsQ0FBQztBQUNuRCxjQUFJLE1BQU0sTUFBTSxNQUFNLElBQUk7QUFDeEIsZ0JBQUksT0FBTyxNQUFNLE1BQU0sTUFBTSxJQUFJO0FBQy9CLG9CQUFNLE1BQU0sTUFBTSxNQUFNLE1BQU07QUFDOUI7QUFBQSxZQUNGLE1BQU8sTUFBSyxNQUFNO0FBQUEsVUFDcEIsT0FBTztBQUNMLGtCQUFNLFVBQVUsS0FBSyxDQUFDLE1BQU0sT0FBTyxLQUFLLFNBQVMsSUFBSSxJQUFJLElBQUksS0FBSyxFQUFFLENBQUMsQ0FBQyxLQUFLLEtBQUssQ0FBQztBQUNqRixrQkFBTSxPQUFPLFdBQVcsT0FBTztBQUMvQixnQkFBSSxLQUFLLEtBQUssTUFBTTtBQUNsQixvQkFBTSxRQUFRLFlBQVksUUFBUSxZQUFZLElBQUksU0FBUztBQUMzRCxxQkFBTyxJQUFJLFFBQVEsQ0FBQyxHQUFHLENBQUMsQ0FBQyxHQUFHO0FBQUEsZ0JBQzFCO0FBQUEsZ0JBQ0E7QUFBQSxjQUNGLENBQUM7QUFBQSxZQUNIO0FBQ0EsY0FBRTtBQUFBLFVBQ0o7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMsWUFDZCxRQUNBLE1BQ0EsV0FDYztBQUNkLFVBQU0sZUFBZSxhQUFhO0FBQ2xDLFVBQU0sZ0JBQWdCLE1BQU0sTUFBTSxHQUFHLEtBQUssS0FBSyxFQUFFLFFBQVE7QUFDekQsV0FBTyxNQUNKLE1BQU0sR0FBRyxLQUFLLEtBQUssRUFDbkI7QUFBQSxNQUFJLENBQUMsTUFDSixjQUNHLElBQUksQ0FBQyxNQUFNO0FBQ1YsY0FBTSxRQUFRLE9BQU8sSUFBSyxJQUFJLENBQVk7QUFDMUMsY0FBTSxVQUFVLFNBQVMsYUFBYSxNQUFNLElBQUk7QUFDaEQsWUFBSSxTQUFTO0FBQ1gsaUJBQU8sTUFBTSxVQUFVLFVBQVUsUUFBUSxZQUFZLElBQUksUUFBUSxZQUFZO0FBQUEsUUFDL0UsTUFBTyxRQUFPO0FBQUEsTUFDaEIsQ0FBQyxFQUNBLEtBQUssRUFBRTtBQUFBLElBQ1osRUFDQyxLQUFLLEdBQUcsRUFDUixRQUFRLFVBQVUsQ0FBQyxNQUFNLEVBQUUsT0FBTyxTQUFTLENBQUM7QUFBQSxFQUNqRDtBQUVPLFdBQVMsWUFDZCxNQUNBLGFBQ1U7QUFDVixVQUFNLGFBQWEsZUFBZTtBQUNsQyxVQUFNLFFBQWlCLG9CQUFJLElBQUk7QUFDL0IsVUFBTSxPQUFnQixvQkFBSSxJQUFJO0FBRTlCLFFBQUksU0FBUztBQUNiLFFBQUksTUFBTTtBQUNWLGFBQVMsSUFBSSxHQUFHLElBQUksS0FBSyxRQUFRLEtBQUs7QUFDcEMsWUFBTSxLQUFLLEtBQUssQ0FBQyxFQUFFLFdBQVcsQ0FBQztBQUMvQixVQUFJLEtBQUssTUFBTSxLQUFLLElBQUk7QUFDdEIsaUJBQVMsU0FBUyxLQUFLLEtBQUs7QUFDNUIsY0FBTTtBQUFBLE1BQ1IsT0FBTztBQUNMLGNBQU0sVUFBVSxLQUFLLENBQUMsTUFBTSxPQUFPLEtBQUssU0FBUyxJQUFJLElBQUksSUFBSSxLQUFLLEVBQUUsQ0FBQyxDQUFDLEtBQUssS0FBSyxDQUFDO0FBQ2pGLGNBQU0sT0FBTyxXQUFXLE9BQU87QUFDL0IsWUFBSSxNQUFNO0FBQ1IsZ0JBQU0sUUFBUSxZQUFZLFFBQVEsWUFBWSxJQUFJLFNBQVM7QUFDM0QsY0FBSSxVQUFVLFFBQVMsT0FBTSxJQUFJLE9BQU8sTUFBTSxJQUFJLElBQUksS0FBSyxLQUFLLEdBQUc7QUFBQSxjQUM5RCxNQUFLLElBQUksT0FBTyxLQUFLLElBQUksSUFBSSxLQUFLLEtBQUssR0FBRztBQUFBLFFBQ2pEO0FBQ0EsaUJBQVM7QUFDVCxjQUFNO0FBQUEsTUFDUjtBQUFBLElBQ0Y7QUFFQSxXQUFPLG9CQUFJLElBQUk7QUFBQSxNQUNiLENBQUMsU0FBUyxLQUFLO0FBQUEsTUFDZixDQUFDLFFBQVEsSUFBSTtBQUFBLElBQ2YsQ0FBQztBQUFBLEVBQ0g7QUFFTyxXQUFTLFlBQ2QsT0FDQSxPQUNBLFdBQ2M7QUFoSWhCO0FBaUlFLFVBQU0sZUFBZSxhQUFhO0FBRWxDLFFBQUksZUFBZTtBQUNuQixRQUFJLGNBQWM7QUFFbEIsVUFBTSxlQUFlLElBQUksSUFBSSxLQUFLO0FBQ2xDLGVBQVcsUUFBUSxNQUFNLE9BQU8sR0FBRztBQUNqQyxpQkFBVyxDQUFDLE1BQU0sS0FBSyxLQUFLLEtBQU0sS0FBSSxRQUFRLEVBQUcsY0FBYSxJQUFJLElBQUk7QUFBQSxJQUN4RTtBQUNBLGVBQVcsUUFBUSxjQUFjO0FBQy9CLFlBQU0sVUFBVSxhQUFhLElBQUk7QUFDakMsVUFBSSxTQUFTO0FBQ1gsY0FBTSxZQUFXLFdBQU0sSUFBSSxPQUFPLE1BQWpCLG1CQUFvQixJQUFJO0FBQ3pDLGNBQU0sV0FBVSxXQUFNLElBQUksTUFBTSxNQUFoQixtQkFBbUIsSUFBSTtBQUN2QyxZQUFJLFNBQVUsaUJBQWdCLFdBQVcsSUFBSSxTQUFTLFNBQVMsSUFBSSxVQUFVO0FBQzdFLFlBQUksUUFBUyxnQkFBZSxVQUFVLElBQUksUUFBUSxTQUFTLElBQUksVUFBVTtBQUFBLE1BQzNFO0FBQUEsSUFDRjtBQUNBLFFBQUksZ0JBQWdCLFlBQWEsUUFBTyxhQUFhLFlBQVksSUFBSSxZQUFZLFlBQVk7QUFBQSxRQUN4RixRQUFPO0FBQUEsRUFDZDtBQUVBLFdBQVMsb0JBQW9CLFNBQTRDO0FBQ3ZFLFlBQVEsUUFBUSxZQUFZLEdBQUc7QUFBQSxNQUM3QixLQUFLO0FBQ0gsZUFBTztBQUFBLE1BQ1QsS0FBSztBQUNILGVBQU87QUFBQSxNQUNULEtBQUs7QUFDSCxlQUFPO0FBQUEsTUFDVCxLQUFLO0FBQ0gsZUFBTztBQUFBLE1BQ1QsS0FBSztBQUNILGVBQU87QUFBQSxNQUNULEtBQUs7QUFDSCxlQUFPO0FBQUEsTUFDVCxLQUFLO0FBQ0gsZUFBTztBQUFBLE1BQ1QsS0FBSztBQUNILGVBQU87QUFBQSxNQUNULEtBQUs7QUFDSCxlQUFPO0FBQUEsTUFDVCxLQUFLO0FBQ0gsZUFBTztBQUFBLE1BQ1QsS0FBSztBQUNILGVBQU87QUFBQSxNQUNULEtBQUs7QUFDSCxlQUFPO0FBQUEsTUFDVCxLQUFLO0FBQ0gsZUFBTztBQUFBLE1BQ1QsS0FBSztBQUNILGVBQU87QUFBQSxNQUNUO0FBQ0U7QUFBQSxJQUNKO0FBQUEsRUFDRjtBQUNPLFdBQVMsa0JBQWtCLE1BQWtDO0FBQ2xFLFlBQVEsTUFBTTtBQUFBLE1BQ1osS0FBSztBQUNILGVBQU87QUFBQSxNQUNULEtBQUs7QUFDSCxlQUFPO0FBQUEsTUFDVCxLQUFLO0FBQ0gsZUFBTztBQUFBLE1BQ1QsS0FBSztBQUNILGVBQU87QUFBQSxNQUNULEtBQUs7QUFDSCxlQUFPO0FBQUEsTUFDVCxLQUFLO0FBQ0gsZUFBTztBQUFBLE1BQ1QsS0FBSztBQUNILGVBQU87QUFBQSxNQUNULEtBQUs7QUFDSCxlQUFPO0FBQUEsTUFDVCxLQUFLO0FBQ0gsZUFBTztBQUFBLE1BQ1QsS0FBSztBQUNILGVBQU87QUFBQSxNQUNULEtBQUs7QUFDSCxlQUFPO0FBQUEsTUFDVCxLQUFLO0FBQ0gsZUFBTztBQUFBLE1BQ1QsS0FBSztBQUNILGVBQU87QUFBQSxNQUNULEtBQUs7QUFDSCxlQUFPO0FBQUEsTUFDVDtBQUNFO0FBQUEsSUFDSjtBQUFBLEVBQ0Y7OztBQ3ZLTyxXQUFTLGVBQWUsT0FBc0IsUUFBc0I7QUFDekUsUUFBSSxPQUFPLFdBQVc7QUFDcEIsZ0JBQVUsTUFBTSxXQUFXLE9BQU8sU0FBUztBQUMzQyxVQUFJLENBQUMsY0FBYyxNQUFNLFNBQVMsRUFBRyxPQUFNLFVBQVUsVUFBVTtBQUFBLElBQ2pFO0FBQUEsRUFDRjtBQUVPLFdBQVMsVUFBVSxPQUFzQixRQUFzQjtBQTFEdEU7QUE0REUsVUFBK0QsYUFBdkQsUUFBTSxXQUFXLGVBQWUsT0E1RDFDLElBNERpRSxJQUFaLG9CQUFZLElBQVosQ0FBM0MsUUFBTSxhQUFXLGlCQUFlO0FBQ3hDLGNBQVUsT0FBTyxPQUFPO0FBQ3hCLFFBQUksZUFBZSxPQUFRLE9BQU0sWUFBWTtBQUM3QyxRQUFJLG1CQUFtQixPQUFRLE9BQU0sZ0JBQWdCO0FBRXJELFVBQU0sRUFBRSxRQUFRLFdBQVcsS0FBSSxZQUFPLGFBQVAsWUFBbUIsQ0FBQztBQUNuRCxRQUFJLE9BQVEsT0FBTSxTQUFTLFNBQVMsT0FBTyxNQUFNO0FBQ2pELFFBQUksV0FBWSxPQUFNLFNBQVMsYUFBYSxXQUFXLE1BQU07QUFFN0QsUUFBSSw2QkFBTSxPQUFPO0FBQ2YsWUFBTSxhQUFhLGdCQUFnQixLQUFLLEtBQUs7QUFDN0MsWUFBTSxTQUFTLFlBQVksS0FBSyxPQUFPLE1BQU0sWUFBWSxNQUFNLFFBQVEsV0FBVztBQUNsRixVQUFJLENBQUMsT0FBUSxPQUFNLFNBQVMsU0FBUyxDQUFDO0FBQUEsSUFDeEM7QUFFQSxRQUFJLDZCQUFNLE9BQU87QUFDZixZQUFNLE1BQU0sVUFBVSxZQUFZLEtBQUssT0FBTyxNQUFNLFFBQVEsV0FBVztBQUFBLElBQ3pFO0FBQ0EsU0FBSSw2QkFBTSxXQUFTLDZCQUFNLFVBQVMsTUFBTSxVQUFVLFFBQVMsc0JBQXFCLEtBQUs7QUFDckYsUUFBSSxZQUFZLE9BQVEsV0FBVSxPQUFPLFVBQVUsS0FBSztBQUd4RCxrQkFBYyxLQUFLO0FBRW5CLG1CQUFlLE9BQU8sTUFBTTtBQUFBLEVBQzlCO0FBRUEsV0FBUyxVQUFVLE1BQVcsUUFBbUI7QUFDL0MsZUFBVyxPQUFPLFFBQVE7QUFDeEIsVUFBSSxPQUFPLFVBQVUsZUFBZSxLQUFLLFFBQVEsR0FBRyxHQUFHO0FBQ3JELFlBQ0UsT0FBTyxVQUFVLGVBQWUsS0FBSyxNQUFNLEdBQUcsS0FDOUMsY0FBYyxLQUFLLEdBQUcsQ0FBQyxLQUN2QixjQUFjLE9BQU8sR0FBRyxDQUFDO0FBRXpCLG9CQUFVLEtBQUssR0FBRyxHQUFHLE9BQU8sR0FBRyxDQUFDO0FBQUEsWUFDN0IsTUFBSyxHQUFHLElBQUksT0FBTyxHQUFHO0FBQUEsTUFDN0I7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFdBQVMsY0FBYyxHQUFxQjtBQUMxQyxRQUFJLE9BQU8sTUFBTSxZQUFZLE1BQU0sS0FBTSxRQUFPO0FBQ2hELFVBQU0sUUFBUSxPQUFPLGVBQWUsQ0FBQztBQUNyQyxXQUFPLFVBQVUsT0FBTyxhQUFhLFVBQVU7QUFBQSxFQUNqRDs7O0FDM0ZPLFdBQVMsaUJBQWlCLFNBQTZCO0FBQzVELFdBQU8sU0FBUyxnQkFBZ0IsOEJBQThCLE9BQU87QUFBQSxFQUN2RTtBQVlBLE1BQU0sbUJBQW1CO0FBQ3pCLE1BQU0sZUFBZTtBQUNyQixNQUFNLGlCQUFpQixvQkFBSSxRQUE0QjtBQUN2RCxNQUFJLGtCQUFrQjtBQUV0QixXQUFTLGdCQUFnQixLQUF5QjtBQUNoRCxRQUFJLFNBQVMsZUFBZSxJQUFJLEdBQUc7QUFDbkMsUUFBSSxDQUFDLFFBQVE7QUFDWCxlQUFTLGdCQUFnQixFQUFFLGVBQWU7QUFDMUMscUJBQWUsSUFBSSxLQUFLLE1BQU07QUFBQSxJQUNoQztBQUNBLFdBQU87QUFBQSxFQUNUO0FBRUEsV0FBUyxTQUFTLFFBQWdCLE9BQXVCO0FBQ3ZELFdBQU8sR0FBRyxNQUFNLElBQUksU0FBUyxZQUFZO0FBQUEsRUFDM0M7QUFFTyxXQUFTLGFBQ2QsT0FDQSxLQUNBLFdBQ0EsWUFDTTtBQUNOLFVBQU0sSUFBSSxNQUFNO0FBQ2hCLFVBQU0sT0FBTyxFQUFFO0FBQ2YsVUFBTSxPQUFNLDZCQUFNLFFBQVEsT0FBcUI7QUFDL0MsVUFBTSxlQUFlLENBQUMsQ0FBQyxRQUFRLENBQUM7QUFDaEMsVUFBTSxhQUF5QixvQkFBSSxJQUFJO0FBQ3ZDLFVBQU0sV0FBVyxvQkFBSSxJQUF1QjtBQUU1QyxVQUFNLGFBQWEsQ0FBQyxVQUFvQjtBQUN0QyxZQUFNLFNBQVMsTUFBTSxJQUFJLE9BQU8sTUFBTSxPQUFPO0FBQzdDLFlBQU0sY0FBYyxNQUFNLElBQUksT0FBTyxNQUFNLFlBQVksRUFBRSxJQUFJLFlBQVksS0FBSyxDQUFDO0FBQy9FLGFBQU8sVUFBVSxjQUNiO0FBQUEsUUFDRSxPQUFPO0FBQUEsUUFDUCxPQUFPO0FBQUEsUUFDUCxZQUFZLE9BQU8sT0FBTztBQUFBLFFBQzFCLFlBQVksTUFBTSxPQUFPO0FBQUEsUUFDekIsWUFBWTtBQUFBLFFBQ1osWUFBWTtBQUFBLE1BQ2QsRUFBRSxLQUFLLEdBQUcsSUFDVjtBQUFBLElBQ047QUFFQSxlQUFXLEtBQUssRUFBRSxPQUFPLE9BQU8sRUFBRSxVQUFVLEVBQUUsT0FBTyxNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsQ0FBQyxHQUFHO0FBQ3RFLFlBQU0sV0FBVyxRQUFRLEVBQUUsSUFBSSxJQUFJLFlBQVksRUFBRSxJQUFJLElBQUksRUFBRTtBQUMzRCxVQUFJLENBQUMsZUFBZSxFQUFFLE1BQU0sRUFBRSxJQUFJO0FBQ2hDLG1CQUFXLElBQUksV0FBVyxXQUFXLElBQUksUUFBUSxLQUFLLEtBQUssQ0FBQztBQUFBLElBQ2hFO0FBRUEsZUFBVyxLQUFLLEVBQUUsT0FBTyxPQUFPLE1BQU0sQ0FBQyxHQUFHLElBQUksQ0FBQyxDQUFDLEVBQUUsT0FBTyxFQUFFLFVBQVUsR0FBRztBQUN0RSxVQUFJLEVBQUUsU0FBUyxDQUFDLFFBQVEsRUFBRSxJQUFJLEVBQUcsVUFBUyxJQUFJLEVBQUUsTUFBTSxDQUFDO0FBQUEsSUFDekQ7QUFDQSxVQUFNLGNBQWMsQ0FBQyxHQUFHLFNBQVMsT0FBTyxDQUFDLEVBQUUsSUFBSSxDQUFDLE1BQU07QUFDcEQsYUFBTztBQUFBLFFBQ0wsT0FBTztBQUFBLFFBQ1AsTUFBTSxlQUFlLEdBQUcsTUFBTSxlQUFlO0FBQUEsTUFDL0M7QUFBQSxJQUNGLENBQUM7QUFFRCxVQUFNLFNBQWtCLEVBQUUsV0FBVyxPQUFPLEVBQUUsTUFBTSxFQUFFLElBQUksQ0FBQyxNQUFpQjtBQUMxRSxhQUFPO0FBQUEsUUFDTCxPQUFPO0FBQUEsUUFDUCxNQUFNLEVBQUUsWUFDSixnQkFBZ0IsR0FBRyxVQUFVLElBQzdCLFVBQVUsR0FBRyxZQUFZLE9BQU8sVUFBVTtBQUFBLE1BQ2hEO0FBQUEsSUFDRixDQUFDO0FBQ0QsUUFBSTtBQUNGLGFBQU8sS0FBSztBQUFBLFFBQ1YsT0FBTztBQUFBLFFBQ1AsTUFBTSxVQUFVLEtBQUssWUFBWSxNQUFNLFVBQVU7QUFBQSxRQUNqRCxTQUFTO0FBQUEsTUFDWCxDQUFDO0FBRUgsVUFBTSxXQUNKLE9BQU8sSUFBSSxDQUFDLE9BQU8sR0FBRyxJQUFJLEVBQUUsS0FBSyxHQUFHLEtBQ25DLGVBQWUsbUJBQW1CLE1BQ25DLE1BQU07QUFDUixRQUFJLGFBQWEsTUFBTSxTQUFTLFlBQWE7QUFDN0MsVUFBTSxTQUFTLGNBQWM7QUFFN0IsVUFBTSxlQUFlLGdCQUFnQixHQUFHO0FBcUJ4QyxVQUFNLFNBQVMsSUFBSSxjQUFjLE1BQU07QUFDdkMsVUFBTSxXQUFXLElBQUksY0FBYyxHQUFHO0FBQ3RDLFVBQU0sZUFBZSxVQUFVLGNBQWMsR0FBRztBQUVoRCxhQUFTLFFBQVEsZUFBZSxPQUFPLFFBQVcsUUFBUSxZQUFZO0FBQ3RFO0FBQUEsTUFDRSxPQUFPLE9BQU8sQ0FBQyxNQUFNLENBQUMsRUFBRSxNQUFNLGNBQWMsQ0FBQyxFQUFFLE1BQU0sU0FBUyxFQUFFLFFBQVE7QUFBQSxNQUN4RTtBQUFBLE1BQ0EsQ0FBQyxVQUFVLGVBQWUsT0FBTyxPQUFPLFlBQVksWUFBWTtBQUFBLE1BQ2hFO0FBQUEsSUFDRjtBQUNBO0FBQUEsTUFDRSxPQUFPLE9BQU8sQ0FBQyxNQUFNLEVBQUUsTUFBTSxTQUFTO0FBQUEsTUFDdEM7QUFBQSxNQUNBLENBQUMsVUFBVSxlQUFlLE9BQU8sT0FBTyxZQUFZLFlBQVk7QUFBQSxJQUNsRTtBQUNBLGVBQVcsYUFBYSxZQUFZLENBQUMsVUFBVSxZQUFZLE9BQU8sS0FBSyxDQUFDO0FBRXhFLFFBQUksQ0FBQyxnQkFBZ0IsS0FBTSxNQUFLLFFBQVE7QUFFeEMsUUFBSSxnQkFBZ0IsQ0FBQyxLQUFLLE9BQU87QUFDL0IsWUFBTSxPQUFPLGdCQUFnQixLQUFLLE1BQU0sS0FBSztBQUM3QyxVQUFJLE1BQU07QUFDUixjQUFNLElBQUksY0FBYyxpQkFBaUIsR0FBRyxHQUFHO0FBQUEsVUFDN0MsT0FBTyxXQUFXLEtBQUssT0FBTyxNQUFNLElBQUk7QUFBQSxVQUN4QyxRQUFRO0FBQUEsUUFDVixDQUFDO0FBQ0QsY0FBTSxLQUFLO0FBQUEsVUFDVCxTQUFTLGNBQWMsS0FBSyxLQUFLO0FBQUEsVUFDakM7QUFBQSxVQUNBO0FBQUEsVUFDQSxNQUFNO0FBQUEsVUFDTjtBQUFBLFVBQ0E7QUFBQSxRQUNGO0FBQ0EsVUFBRSxZQUFZLEVBQUU7QUFDaEIsYUFBSyxRQUFRO0FBQ2IsaUJBQVMsWUFBWSxDQUFDO0FBQUEsTUFDeEI7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUdBLFdBQVMsU0FDUCxRQUNBLGNBQ0EsUUFDQSxjQUNNO0FBQ04sVUFBTUMsV0FBVSxvQkFBSSxJQUFZO0FBQ2hDLGVBQVcsS0FBSyxRQUFRO0FBQ3RCLFVBQUksQ0FBQyxlQUFlLEVBQUUsTUFBTSxNQUFNLEVBQUUsTUFBTSxJQUFJLEVBQUcsQ0FBQUEsU0FBUSxJQUFJLEVBQUUsTUFBTSxTQUFTLFlBQVk7QUFBQSxJQUM1RjtBQUNBLFFBQUksYUFBYyxDQUFBQSxTQUFRLElBQUksYUFBYSxTQUFTLFlBQVk7QUFDaEUsVUFBTSxZQUFZLG9CQUFJLElBQUk7QUFDMUIsUUFBSSxLQUE2QixPQUFPO0FBQ3hDLFdBQU8sSUFBSTtBQUNULGdCQUFVLElBQUksR0FBRyxhQUFhLFlBQVksQ0FBQztBQUMzQyxXQUFLLEdBQUc7QUFBQSxJQUNWO0FBQ0EsZUFBVyxTQUFTQSxVQUFTO0FBQzNCLFVBQUksQ0FBQyxVQUFVLElBQUksS0FBSztBQUN0QixlQUFPLFlBQVksYUFBYSxTQUFTLGNBQWMsS0FBSyxHQUFHLEtBQUssQ0FBQztBQUFBLElBQ3pFO0FBQUEsRUFDRjtBQUdPLFdBQVMsV0FDZCxRQUNBLE1BQ0EsYUFDQSxjQUNNO0FBQ04sVUFBTSxXQUFXLG9CQUFJLElBQTRCO0FBQ2pELFFBQUksS0FBSyxLQUFLO0FBQ2QsV0FBTyxJQUFJO0FBQ1QsWUFBTSxTQUFTLEdBQUcsYUFBYSxRQUFRO0FBRXZDLFVBQUksQ0FBQyxnQkFBZ0IsV0FBVyxrQkFBa0I7QUFDaEQsY0FBTSxNQUFNLFNBQVMsSUFBSSxNQUFNO0FBQy9CLFlBQUksSUFBSyxLQUFJLEtBQUssRUFBRTtBQUFBLFlBQ2YsVUFBUyxJQUFJLFFBQVEsQ0FBQyxFQUFFLENBQUM7QUFBQSxNQUNoQztBQUNBLFdBQUssR0FBRztBQUFBLElBQ1Y7QUFFQSxVQUFNLE9BQU8sT0FBTyxJQUFJLENBQUMsT0FBSTtBQTNOL0I7QUEyTmtDLDRCQUFTLElBQUksR0FBRyxJQUFJLE1BQXBCLG1CQUF1QjtBQUFBLEtBQU87QUFFOUQsZUFBVyxPQUFPLFNBQVMsT0FBTyxHQUFHO0FBQ25DLGlCQUFXQyxPQUFNLElBQUssTUFBSyxZQUFZQSxHQUFFO0FBQUEsSUFDM0M7QUFFQSxTQUFLLEtBQUs7QUFDVixXQUFPLFFBQVEsQ0FBQyxJQUFJLE1BQU07QUFsTzVCO0FBbU9JLFlBQU0sVUFBVSxLQUFLLENBQUMsS0FBSyxZQUFZLEVBQUU7QUFDekMsVUFBSSxZQUFZLEdBQUksT0FBSyw4QkFBSSx1QkFBSixZQUEwQjtBQUFBLGVBQzFDLFFBQVMsTUFBSyxhQUFhLFNBQVMsRUFBRTtBQUFBLElBQ2pELENBQUM7QUFBQSxFQUNIO0FBRUEsV0FBUyxVQUNQLEVBQUUsTUFBTSxNQUFNLE9BQU8sT0FBTyxZQUFZLEdBQ3hDLFlBQ0EsU0FDQSxXQUNNO0FBQ04sV0FBTztBQUFBLE1BQ0w7QUFBQSxNQUNBLFFBQVEsSUFBSSxLQUFLLFVBQVUsSUFBSTtBQUFBLE1BQy9CLFFBQVEsSUFBSSxLQUFLLFVBQVUsSUFBSTtBQUFBLE1BQy9CLFFBQVEsSUFBSSxJQUFJLFVBQVUsSUFBSSxJQUFJO0FBQUEsTUFDbEMsUUFBUSxJQUFJLElBQUksVUFBVSxJQUFJLElBQUk7QUFBQSxNQUNsQztBQUFBLE9BQ0MsV0FBVyxJQUFJLFFBQVEsSUFBSSxJQUFJLFlBQVksSUFBSSxJQUFJLElBQUksS0FBSyxLQUFLO0FBQUEsTUFDbEUsU0FBUyxVQUFVLEtBQUs7QUFBQSxNQUN4QjtBQUFBLElBQ0YsRUFDRyxPQUFPLENBQUMsTUFBTSxDQUFDLEVBQ2YsS0FBSyxHQUFHO0FBQUEsRUFDYjtBQUVBLFdBQVMsZUFBZSxFQUFFLE1BQU0sTUFBTSxHQUFjLFdBQTBCO0FBQzVFLFdBQU8sQ0FBQyxXQUFXLFFBQVEsSUFBSSxJQUFJLFVBQVUsSUFBSSxJQUFJLE1BQU0sU0FBUyxVQUFVLEtBQUssQ0FBQyxFQUFFLEtBQUssR0FBRztBQUFBLEVBQ2hHO0FBRUEsV0FBUyxnQkFDUCxFQUFFLE1BQU0sT0FBTyxVQUFVLEdBQ3pCLFdBQ007QUFDTixXQUFPO0FBQUEsTUFDTCxRQUFRLElBQUksS0FBSyxVQUFVLElBQUk7QUFBQSxNQUMvQixRQUFRLElBQUksSUFBSSxVQUFVLElBQUksSUFBSTtBQUFBLE1BQ2xDO0FBQUEsTUFDQSxhQUFhLGNBQWMsU0FBUztBQUFBLElBQ3RDLEVBQ0csT0FBTyxDQUFDLE1BQU0sQ0FBQyxFQUNmLEtBQUssR0FBRztBQUFBLEVBQ2I7QUFFQSxXQUFTLFVBQVUsT0FBNkI7QUFDOUMsV0FBTyxDQUFDLE1BQU0sT0FBTyxNQUFNLE1BQU0sTUFBTSxLQUFLLEVBQUUsT0FBTyxDQUFDLE1BQU0sQ0FBQyxFQUFFLEtBQUssR0FBRztBQUFBLEVBQ3pFO0FBRUEsV0FBUyxjQUFjLEdBQWlCO0FBRXRDLFFBQUksSUFBSTtBQUNSLGFBQVMsSUFBSSxHQUFHLElBQUksRUFBRSxRQUFRLEtBQUs7QUFDakMsV0FBTSxLQUFLLEtBQUssSUFBSSxFQUFFLFdBQVcsQ0FBQyxNQUFPO0FBQUEsSUFDM0M7QUFDQSxXQUFPLFVBQVUsRUFBRSxTQUFTLENBQUM7QUFBQSxFQUMvQjtBQUVBLFdBQVMsZUFDUCxPQUNBLEVBQUUsT0FBTyxTQUFTLEtBQUssR0FDdkIsWUFDQSxjQUN3QjtBQUN4QixVQUFNLE9BQU8sZ0JBQWdCLE1BQU0sTUFBTSxLQUFLO0FBQzlDLFFBQUksQ0FBQyxLQUFNO0FBQ1gsUUFBSSxNQUFNLFdBQVc7QUFDbkIsYUFBTyxnQkFBZ0IsTUFBTSxPQUFPLE1BQU0sV0FBVyxNQUFNLE1BQU0sYUFBYSxJQUFJO0FBQUEsSUFDcEYsT0FBTztBQUNMLFVBQUk7QUFDSixZQUFNLE9BQU8sQ0FBQyxlQUFlLE1BQU0sTUFBTSxNQUFNLElBQUksS0FBSyxnQkFBZ0IsTUFBTSxNQUFNLEtBQUs7QUFDekYsVUFBSSxNQUFNO0FBQ1IsYUFBSztBQUFBLFVBQ0gsU0FBUyxjQUFjLE1BQU0sS0FBSztBQUFBLFVBQ2xDO0FBQUEsVUFDQTtBQUFBLFVBQ0EsTUFBTTtBQUFBLFVBQ04sQ0FBQyxDQUFDO0FBQUEsV0FDRCxXQUFXLElBQUksUUFBUSxNQUFNLElBQUksSUFBSSxZQUFZLE1BQU0sSUFBSSxJQUFJLE1BQU0sSUFBSSxLQUFLLEtBQUs7QUFBQSxRQUN0RjtBQUFBLE1BQ0YsV0FBVyxlQUFlLE1BQU0sTUFBTSxNQUFNLElBQUksR0FBRztBQUNqRCxZQUFJLFFBQXVCLE1BQU07QUFDakMsWUFBSSxRQUFRLE1BQU0sSUFBSSxHQUFHO0FBQ3ZCLGdCQUFNLGNBQWMsTUFBTSxJQUFJLE9BQU8sTUFBTSxZQUFZLEVBQUUsSUFBSSxZQUFZLE1BQU0sSUFBSSxDQUFDO0FBQ3BGLGdCQUFNLFNBQVMsTUFBTSxJQUFJLE9BQU8sTUFBTSxPQUFPO0FBQzdDLGNBQUksZUFBZSxRQUFRO0FBQ3pCLGtCQUFNLGFBQWEsWUFBWSxVQUFVLE9BQU8sU0FBUyxNQUFNLFdBQVc7QUFFMUUsb0JBQVEsQ0FBQyxhQUFhLE1BQU0sWUFBWSxDQUFDLEdBQUcsYUFBYSxNQUFNLFlBQVksQ0FBQyxDQUFDO0FBQUEsVUFDL0U7QUFBQSxRQUNGO0FBQ0EsYUFBSyxjQUFjLE1BQU0sT0FBTyxDQUFDLENBQUMsT0FBTztBQUFBLE1BQzNDO0FBQ0EsVUFBSSxJQUFJO0FBQ04sY0FBTSxJQUFJLGNBQWMsaUJBQWlCLEdBQUcsR0FBRztBQUFBLFVBQzdDLE9BQU8sV0FBVyxNQUFNLE9BQU8sQ0FBQyxDQUFDLFNBQVMsS0FBSztBQUFBLFVBQy9DLFFBQVE7QUFBQSxRQUNWLENBQUM7QUFDRCxVQUFFLFlBQVksRUFBRTtBQUNoQixjQUFNLFNBQVMsTUFBTSxlQUFlLGtCQUFrQixPQUFPLE9BQU8sVUFBVTtBQUM5RSxZQUFJLE9BQVEsR0FBRSxZQUFZLE1BQU07QUFDaEMsZUFBTztBQUFBLE1BQ1QsTUFBTztBQUFBLElBQ1Q7QUFBQSxFQUNGO0FBRUEsV0FBUyxnQkFDUCxPQUNBLFdBQ0EsS0FDQSxPQUNBLE1BQ1k7QUFDWixVQUFNLENBQUMsR0FBRyxDQUFDLElBQUk7QUFHZixVQUFNLElBQUksY0FBYyxpQkFBaUIsR0FBRyxHQUFHO0FBQUEsTUFDN0MsV0FBVyxhQUFhLENBQUMsSUFBSSxDQUFDO0FBQUEsTUFDOUIsUUFBUTtBQUFBLElBQ1YsQ0FBQztBQUVELFVBQU0sTUFBTSxjQUFjLGlCQUFpQixLQUFLLEdBQUc7QUFBQSxNQUNqRCxPQUFPO0FBQUEsTUFDUCxPQUFPLE1BQU0sQ0FBQztBQUFBLE1BQ2QsUUFBUSxNQUFNLENBQUM7QUFBQSxNQUNmLFNBQVMsT0FBTyxNQUFNLENBQUMsSUFBSSxFQUFFLElBQUksTUFBTSxDQUFDLElBQUksRUFBRTtBQUFBLElBQ2hELENBQUM7QUFFRCxNQUFFLFlBQVksR0FBRztBQUNqQixRQUFJLFlBQVk7QUFFaEIsV0FBTztBQUFBLEVBQ1Q7QUFFQSxXQUFTLGNBQWMsS0FBYSxPQUFzQixTQUE4QjtBQUN0RixVQUFNLElBQUk7QUFDVixVQUFNLFNBQVMsYUFBYSxLQUFLO0FBQ2pDLFdBQU8sY0FBYyxpQkFBaUIsU0FBUyxHQUFHO0FBQUEsTUFDaEQsZ0JBQWdCLE9BQU8sVUFBVSxJQUFJLENBQUM7QUFBQSxNQUN0QyxNQUFNO0FBQUEsTUFDTixJQUFJLEVBQUUsQ0FBQztBQUFBLE1BQ1AsSUFBSSxFQUFFLENBQUM7QUFBQSxNQUNQLElBQUksTUFBTSxDQUFDLElBQUksSUFBSSxPQUFPLENBQUMsSUFBSTtBQUFBLE1BQy9CLElBQUksTUFBTSxDQUFDLElBQUksSUFBSSxPQUFPLENBQUMsSUFBSTtBQUFBLElBQ2pDLENBQUM7QUFBQSxFQUNIO0FBRUEsV0FBUyxZQUNQQyxXQUNBLE1BQ0EsTUFDQSxPQUNBLFNBQ0EsU0FDWTtBQUNaLFVBQU0sSUFBSSxZQUFZLFdBQVcsQ0FBQyxTQUFTLEtBQUs7QUFDaEQsVUFBTSxJQUFJO0FBQ1YsVUFBTSxJQUFJO0FBQ1YsVUFBTSxLQUFLLEVBQUUsQ0FBQyxJQUFJLEVBQUUsQ0FBQztBQUNyQixVQUFNLEtBQUssRUFBRSxDQUFDLElBQUksRUFBRSxDQUFDO0FBQ3JCLFVBQU0sUUFBUSxLQUFLLE1BQU0sSUFBSSxFQUFFO0FBQy9CLFVBQU0sS0FBSyxLQUFLLElBQUksS0FBSyxJQUFJO0FBQzdCLFVBQU0sS0FBSyxLQUFLLElBQUksS0FBSyxJQUFJO0FBQzdCLFdBQU8sY0FBYyxpQkFBaUIsTUFBTSxHQUFHO0FBQUEsTUFDN0MsZ0JBQWdCLFVBQVUsU0FBUyxLQUFLO0FBQUEsTUFDeEMsa0JBQWtCO0FBQUEsTUFDbEIsY0FBYyxRQUFRQSxTQUFRO0FBQUEsTUFDOUIsSUFBSSxFQUFFLENBQUM7QUFBQSxNQUNQLElBQUksRUFBRSxDQUFDO0FBQUEsTUFDUCxJQUFJLEVBQUUsQ0FBQyxJQUFJO0FBQUEsTUFDWCxJQUFJLEVBQUUsQ0FBQyxJQUFJO0FBQUEsSUFDYixDQUFDO0FBQUEsRUFDSDtBQUVPLFdBQVMsWUFBWSxPQUFjLEVBQUUsT0FBTyxLQUFLLEdBQW9DO0FBQzFGLFFBQUksQ0FBQyxNQUFNLFNBQVMsUUFBUSxNQUFNLElBQUksRUFBRztBQUV6QyxVQUFNLE9BQU8sTUFBTTtBQUNuQixVQUFNLFNBQVMsTUFBTSxNQUFNLFNBQVMsTUFBTSxNQUFNLGtCQUFrQixNQUFNO0FBRXhFLFVBQU0sVUFBVSxTQUFTLFNBQVMsWUFBWSxNQUFNLEtBQUssQ0FBQztBQUMxRCxZQUFRLGFBQWEsVUFBVSxJQUFJO0FBQ25DLFlBQVEsUUFBUTtBQUNoQixZQUFRLFVBQVU7QUFDbEI7QUFBQSxNQUNFO0FBQUEsTUFDQSxrQkFBa0IsTUFBTSxVQUFVLEVBQUUsUUFBUSxJQUFJLEdBQUcsU0FBUyxNQUFNLFdBQVcsQ0FBQztBQUFBLE1BQzlFLE1BQU0sa0JBQWtCLE1BQU07QUFBQSxNQUM5QjtBQUFBLElBQ0Y7QUFFQSxXQUFPO0FBQUEsRUFDVDtBQUVBLFdBQVMsa0JBQ1AsT0FDQSxPQUNBLFlBQ3dCO0FBQ3hCLFVBQU0sT0FBTyxnQkFBZ0IsTUFBTSxNQUFNLEtBQUs7QUFDOUMsUUFBSSxDQUFDLFFBQVEsQ0FBQyxNQUFNLFlBQWE7QUFDakMsVUFBTSxPQUFPLENBQUMsZUFBZSxNQUFNLE1BQU0sTUFBTSxJQUFJLEtBQUssZ0JBQWdCLE1BQU0sTUFBTSxLQUFLO0FBQ3pGLFVBQU0sT0FBTyxPQUFPLENBQUMsS0FBSyxDQUFDLElBQUksS0FBSyxDQUFDLEdBQUcsS0FBSyxDQUFDLElBQUksS0FBSyxDQUFDLENBQUMsSUFBSSxDQUFDLEdBQUcsQ0FBQztBQUNsRSxVQUFNLFVBQ0gsV0FBVyxJQUFJLFFBQVEsTUFBTSxJQUFJLElBQUksWUFBWSxNQUFNLElBQUksSUFBSSxNQUFNLElBQUksS0FBSyxLQUFLLElBQ2hGLE1BQ0E7QUFDTixVQUFNLFNBQ0gsS0FBSyxDQUFDLE1BQU0sS0FBSyxLQUFLLElBQUksS0FBSyxDQUFDLENBQUMsTUFBTSxNQUFNLFlBQVksQ0FBQyxPQUMxRCxLQUFLLENBQUMsTUFBTSxLQUFLLEtBQUssSUFBSSxLQUFLLENBQUMsQ0FBQyxNQUFNLE1BQU0sWUFBWSxDQUFDO0FBQzdELFVBQU0sUUFBUSxPQUFPLFFBQVEsUUFBUSxTQUFTLEtBQUs7QUFDbkQsVUFBTSxNQUFjLENBQUMsS0FBSyxDQUFDLElBQUksS0FBSyxDQUFDLElBQUksT0FBTyxLQUFLLENBQUMsSUFBSSxLQUFLLENBQUMsSUFBSSxLQUFLO0FBQ3pFLFVBQU0sYUFBYSxNQUFNLFlBQVk7QUFDckMsVUFBTSxJQUFJLGNBQWMsaUJBQWlCLEdBQUcsR0FBRyxFQUFFLE9BQU8sY0FBYyxDQUFDO0FBQ3ZFLFVBQU0sU0FBUyxjQUFjLGlCQUFpQixTQUFTLEdBQUc7QUFBQSxNQUN4RCxJQUFJLElBQUksQ0FBQztBQUFBLE1BQ1QsSUFBSSxJQUFJLENBQUM7QUFBQSxNQUNULElBQUksYUFBYTtBQUFBLE1BQ2pCLElBQUk7QUFBQSxJQUNOLENBQUM7QUFDRCxVQUFNLE9BQU8sY0FBYyxpQkFBaUIsTUFBTSxHQUFHO0FBQUEsTUFDbkQsR0FBRyxJQUFJLENBQUM7QUFBQSxNQUNSLEdBQUcsSUFBSSxDQUFDO0FBQUEsTUFDUixlQUFlO0FBQUEsTUFDZixxQkFBcUI7QUFBQSxJQUN2QixDQUFDO0FBQ0QsTUFBRSxZQUFZLE1BQU07QUFDcEIsU0FBSyxZQUFZLFNBQVMsZUFBZSxNQUFNLFdBQVcsQ0FBQztBQUMzRCxNQUFFLFlBQVksSUFBSTtBQUNsQixXQUFPO0FBQUEsRUFDVDtBQUVBLFdBQVMsYUFBYSxJQUFZLE9BQTJCO0FBQzNELFVBQU0sU0FBUyxjQUFjLGlCQUFpQixRQUFRLEdBQUc7QUFBQSxNQUN2RDtBQUFBLE1BQ0EsY0FBYztBQUFBLE1BQ2QsUUFBUTtBQUFBLE1BQ1IsYUFBYTtBQUFBLE1BQ2IsY0FBYztBQUFBLE1BQ2QsTUFBTTtBQUFBLE1BQ04sTUFBTTtBQUFBLElBQ1IsQ0FBQztBQUNELFdBQU87QUFBQSxNQUNMLGNBQWMsaUJBQWlCLE1BQU0sR0FBRztBQUFBLFFBQ3RDLEdBQUc7QUFBQSxNQUNMLENBQUM7QUFBQSxJQUNIO0FBQ0EsV0FBTztBQUFBLEVBQ1Q7QUFFTyxXQUFTLGNBQWMsSUFBZ0IsT0FBd0M7QUFDcEYsZUFBVyxPQUFPLE9BQU87QUFDdkIsVUFBSSxPQUFPLFVBQVUsZUFBZSxLQUFLLE9BQU8sR0FBRyxFQUFHLElBQUcsYUFBYSxLQUFLLE1BQU0sR0FBRyxDQUFDO0FBQUEsSUFDdkY7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMsU0FDZCxLQUNBLE9BQ0EsTUFDQSxPQUNlO0FBQ2YsV0FBTyxVQUFVLFVBQ2IsRUFBRSxLQUFLLFFBQVEsSUFBSSxJQUFJLENBQUMsS0FBSyxNQUFNLENBQUMsR0FBRyxJQUFJLENBQUMsSUFBSSxNQUFNLENBQUMsQ0FBQyxJQUN4RCxDQUFDLElBQUksQ0FBQyxJQUFJLE1BQU0sQ0FBQyxJQUFJLEtBQUssUUFBUSxJQUFJLElBQUksQ0FBQyxLQUFLLE1BQU0sQ0FBQyxDQUFDO0FBQUEsRUFDOUQ7QUFFTyxXQUFTLFFBQVEsR0FBcUM7QUFDM0QsV0FBTyxPQUFPLE1BQU07QUFBQSxFQUN0QjtBQUVPLFdBQVMsZUFBZSxLQUF3QixLQUFpQztBQUN0RixXQUFRLFFBQVEsR0FBRyxLQUFLLFFBQVEsR0FBRyxLQUFLLFVBQVUsS0FBSyxHQUFHLEtBQU0sUUFBUTtBQUFBLEVBQzFFO0FBRU8sV0FBUyxXQUFXLFFBQThCO0FBQ3ZELFdBQU8sT0FBTyxLQUFLLENBQUMsTUFBTSxRQUFRLEVBQUUsSUFBSSxLQUFLLFFBQVEsRUFBRSxJQUFJLENBQUM7QUFBQSxFQUM5RDtBQUVBLFdBQVMsV0FBVyxPQUFlLFNBQWtCLFNBQTBCO0FBQzdFLFlBQVEsU0FBUyxpQkFBaUIsVUFBVSxhQUFhLE9BQU8sVUFBVSxhQUFhO0FBQUEsRUFDekY7QUFFQSxXQUFTLGFBQWEsT0FBOEI7QUFDbEQsWUFBUSxNQUFNLENBQUMsSUFBSSxNQUFNLENBQUMsS0FBSztBQUFBLEVBQ2pDO0FBRUEsV0FBUyxhQUFhLE9BQXdDO0FBQzVELFdBQU8sQ0FBRSxJQUFJLEtBQU0sYUFBYSxLQUFLLEdBQUksSUFBSSxLQUFNLGFBQWEsS0FBSyxDQUFDO0FBQUEsRUFDeEU7QUFFQSxXQUFTLFVBQVUsU0FBa0IsT0FBOEI7QUFDakUsWUFBUyxVQUFVLE1BQU0sTUFBTSxLQUFNLGFBQWEsS0FBSztBQUFBLEVBQ3pEO0FBRUEsV0FBUyxZQUFZLFNBQWtCLE9BQThCO0FBQ25FLFlBQVMsVUFBVSxLQUFLLE1BQU0sS0FBTSxhQUFhLEtBQUs7QUFBQSxFQUN4RDtBQUVBLFdBQVMsZ0JBQWdCLElBQXVCLE9BQWtDO0FBQ2hGLFFBQUksUUFBUSxFQUFFLEdBQUc7QUFDZixZQUFNLGNBQWMsTUFBTSxJQUFJLE9BQU8sTUFBTSxZQUFZLEVBQUUsSUFBSSxZQUFZLEVBQUUsQ0FBQztBQUM1RSxZQUFNLFNBQVMsTUFBTSxJQUFJLE9BQU8sTUFBTSxPQUFPO0FBQzdDLFlBQU0sU0FBUyxTQUFTLE1BQU0sV0FBVyxJQUFJLENBQUMsS0FBSyxJQUFJLElBQUksQ0FBQyxNQUFNLEdBQUc7QUFDckUsWUFBTSxNQUNKLGVBQ0EsVUFDQTtBQUFBLFFBQ0UsWUFBWSxPQUFPLFlBQVksUUFBUTtBQUFBLFFBQ3ZDLFlBQVksTUFBTSxZQUFZLFNBQVM7QUFBQSxRQUN2QyxTQUFTLE1BQU0sV0FBVztBQUFBLFFBQzFCLE1BQU07QUFBQSxRQUNOO0FBQUEsTUFDRjtBQUNGLGFBQ0UsT0FDQTtBQUFBLFFBQ0UsQ0FBQyxJQUFJLENBQUMsSUFBSSxPQUFPLENBQUMsR0FBRyxJQUFJLENBQUMsSUFBSSxPQUFPLENBQUMsQ0FBQztBQUFBLFFBQ3ZDLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxRQUNOLE1BQU07QUFBQSxNQUNSO0FBQUEsSUFFSixNQUFPLFFBQU8sU0FBUyxRQUFRLEVBQUUsR0FBRyxNQUFNLGFBQWEsTUFBTSxZQUFZLE1BQU0sV0FBVztBQUFBLEVBQzVGOzs7QUMvZUEsTUFBTSxVQUFVLENBQUMsV0FBVyxnQkFBZ0IsZ0JBQWdCLGNBQWM7QUFFbkUsV0FBUyxNQUFNLE9BQWMsR0FBd0I7QUFFMUQsUUFBSSxFQUFFLFdBQVcsRUFBRSxRQUFRLFNBQVMsRUFBRztBQUN2QyxNQUFFLGdCQUFnQjtBQUNsQixNQUFFLGVBQWU7QUFFakIsUUFBSSxFQUFFLFFBQVMsVUFBUyxLQUFLO0FBQUEsUUFDeEIsa0JBQWlCLEtBQUs7QUFFM0IsVUFBTSxNQUFNLGNBQWMsQ0FBQztBQUMzQixVQUFNLFNBQVMsTUFBTSxJQUFJLE9BQU8sTUFBTSxPQUFPO0FBQzdDLFVBQU0sT0FDSixPQUFPLFVBQVUsZUFBZSxLQUFLLFNBQVMsTUFBTSxXQUFXLEdBQUcsTUFBTSxZQUFZLE1BQU07QUFDNUYsVUFBTSxRQUFRLE1BQU0sU0FBUztBQUM3QixRQUFJLENBQUMsS0FBTTtBQUNYLFVBQU0sU0FBUyxVQUFVO0FBQUEsTUFDdkI7QUFBQSxNQUNBLE1BQU07QUFBQSxNQUNOO0FBQUEsTUFDQTtBQUFBLE1BQ0EsT0FBTyxXQUFXLEdBQUcsY0FBYyxDQUFDLEtBQUssTUFBTSxTQUFTLE1BQU07QUFBQSxJQUNoRTtBQUNBLGdCQUFZLEtBQUs7QUFBQSxFQUNuQjtBQUVPLFdBQVMsY0FBYyxPQUFjLE9BQWlCLEdBQXdCO0FBRW5GLFFBQUksRUFBRSxXQUFXLEVBQUUsUUFBUSxTQUFTLEVBQUc7QUFDdkMsTUFBRSxnQkFBZ0I7QUFDbEIsTUFBRSxlQUFlO0FBRWpCLFFBQUksRUFBRSxRQUFTLFVBQVMsS0FBSztBQUFBLFFBQ3hCLGtCQUFpQixLQUFLO0FBRTNCLFVBQU0sTUFBTSxjQUFjLENBQUM7QUFDM0IsUUFBSSxDQUFDLElBQUs7QUFDVixVQUFNLFNBQVMsVUFBVTtBQUFBLE1BQ3ZCLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOO0FBQUEsTUFDQSxPQUFPLFdBQVcsR0FBRyxjQUFjLENBQUMsS0FBSyxNQUFNLFNBQVMsTUFBTTtBQUFBLElBQ2hFO0FBQ0EsZ0JBQVksS0FBSztBQUFBLEVBQ25CO0FBRUEsV0FBUyxZQUFZLE9BQW9CO0FBQ3ZDLDBCQUFzQixNQUFNO0FBQzFCLFlBQU0sTUFBTSxNQUFNLFNBQVM7QUFDM0IsWUFBTSxTQUFTLE1BQU0sSUFBSSxPQUFPLE1BQU0sT0FBTztBQUM3QyxVQUFJLE9BQU8sUUFBUTtBQUNqQixjQUFNLE9BQU8sZUFBZSxPQUFPLElBQUksR0FBRztBQUMxQyxZQUFJLElBQUksU0FBUyxRQUFRLEVBQUUsSUFBSSxRQUFRLFFBQVEsZUFBZSxNQUFNLElBQUksSUFBSSxJQUFJO0FBQzlFLGNBQUksT0FBTztBQUNYLGdCQUFNLElBQUksVUFBVTtBQUFBLFFBQ3RCO0FBQ0EsY0FBTSxTQUFTO0FBQUEsVUFDYixJQUFJLElBQUksQ0FBQztBQUFBLFVBQ1QsSUFBSSxJQUFJLENBQUM7QUFBQSxVQUNULFNBQVMsTUFBTSxXQUFXO0FBQUEsVUFDMUIsTUFBTTtBQUFBLFVBQ047QUFBQSxRQUNGO0FBQ0EsWUFBSSxDQUFDLElBQUksUUFBUSxJQUFJLFNBQVMsUUFBUTtBQUNwQyxnQkFBTUMsUUFBTyxTQUFTLFFBQVEsTUFBTSxhQUFhLE1BQU0sWUFBWSxNQUFNLFdBQVc7QUFFcEYsd0JBQWMsSUFBSSxPQUFPO0FBQUEsWUFDdkIsSUFBSUEsTUFBSyxDQUFDLElBQUksTUFBTSxZQUFZLENBQUMsSUFBSTtBQUFBLFlBQ3JDLElBQUlBLE1BQUssQ0FBQyxJQUFJLE1BQU0sWUFBWSxDQUFDLElBQUk7QUFBQSxVQUN2QyxDQUFDO0FBQUEsUUFDSDtBQUNBLG9CQUFZLEtBQUs7QUFBQSxNQUNuQjtBQUFBLElBQ0YsQ0FBQztBQUFBLEVBQ0g7QUFFTyxXQUFTLEtBQUssT0FBYyxHQUF3QjtBQUN6RCxVQUFNLE1BQU0sY0FBYyxDQUFDO0FBQzNCLFFBQUksT0FBTyxNQUFNLFNBQVMsUUFBUyxPQUFNLFNBQVMsUUFBUSxNQUFNO0FBQUEsRUFDbEU7QUFFTyxXQUFTLElBQUksT0FBYyxHQUF3QjtBQUN4RCxVQUFNLE1BQU0sTUFBTSxTQUFTO0FBQzNCLFFBQUksS0FBSztBQUNQLFVBQUksT0FBTyxlQUFlLE9BQU8sY0FBYyxDQUFDLEtBQUssSUFBSSxHQUFHO0FBQzVELGVBQVMsTUFBTSxVQUFVLEdBQUc7QUFDNUIsYUFBTyxLQUFLO0FBQUEsSUFDZDtBQUFBLEVBQ0Y7QUFFQSxXQUFTLGVBQWUsT0FBYyxLQUFtRDtBQUN2RixVQUFNLFNBQVMsTUFBTSxJQUFJLE9BQU8sTUFBTSxPQUFPO0FBQzdDLFdBQ0UsV0FDQyxlQUFlLEtBQUssU0FBUyxNQUFNLFdBQVcsR0FBRyxNQUFNLFlBQVksTUFBTSxLQUN4RSxxQkFBcUIsS0FBSyxNQUFNLE1BQU0sT0FBTyxNQUFNLElBQUksT0FBTyxNQUFNLFlBQVksQ0FBQztBQUFBLEVBRXZGO0FBRU8sV0FBUyxPQUFPLE9BQW9CO0FBQ3pDLFFBQUksTUFBTSxTQUFTLFNBQVM7QUFDMUIsWUFBTSxTQUFTLFVBQVU7QUFDekIsWUFBTSxJQUFJLE9BQU87QUFBQSxJQUNuQjtBQUFBLEVBQ0Y7QUFFTyxXQUFTLE1BQU0sT0FBb0I7QUFDeEMsVUFBTSxpQkFBaUIsTUFBTSxTQUFTLE9BQU87QUFDN0MsUUFBSSxrQkFBa0IsTUFBTSxTQUFTLE9BQU87QUFDMUMsWUFBTSxTQUFTLFNBQVMsQ0FBQztBQUN6QixZQUFNLFNBQVMsUUFBUTtBQUN2QixZQUFNLElBQUksT0FBTztBQUNqQixVQUFJLGVBQWdCLFVBQVMsTUFBTSxRQUFRO0FBQUEsSUFDN0M7QUFBQSxFQUNGO0FBRU8sV0FBUyxhQUFhLE9BQWMsT0FBdUI7QUFDaEUsUUFBSSxNQUFNLFNBQVMsU0FBUyxVQUFVLE1BQU0sU0FBUyxPQUFPLEtBQUs7QUFDL0QsWUFBTSxTQUFTLFFBQVE7QUFBQSxRQUNwQixPQUFNLFNBQVMsUUFBUTtBQUM1QixVQUFNLElBQUksT0FBTztBQUFBLEVBQ25CO0FBRUEsV0FBUyxXQUFXLEdBQWtCLG9CQUFxQztBQXJMM0U7QUFzTEUsVUFBTSxPQUFPLHVCQUF1QixFQUFFLFlBQVksRUFBRTtBQUNwRCxVQUFNLE9BQU8sRUFBRSxVQUFVLEVBQUUsYUFBVyxPQUFFLHFCQUFGLDJCQUFxQjtBQUMzRCxXQUFPLFNBQVMsT0FBTyxJQUFJLE1BQU0sT0FBTyxJQUFJLEVBQUU7QUFBQSxFQUNoRDtBQUVBLFdBQVMsU0FBUyxVQUFvQixLQUF3QjtBQUM1RCxRQUFJLENBQUMsSUFBSSxLQUFNO0FBRWYsVUFBTSxlQUFlLENBQUMsTUFDcEIsSUFBSSxRQUFRLGVBQWUsSUFBSSxNQUFNLEVBQUUsSUFBSSxLQUFLLGVBQWUsSUFBSSxNQUFNLEVBQUUsSUFBSTtBQUdqRixVQUFNLFFBQVEsSUFBSTtBQUNsQixRQUFJLFFBQVE7QUFFWixVQUFNLFVBQVUsU0FBUyxPQUFPLEtBQUssWUFBWTtBQUNqRCxVQUFNLGNBQWMsU0FBUyxPQUFPO0FBQUEsTUFDbEMsQ0FBQyxNQUFNLGFBQWEsQ0FBQyxLQUFLLFNBQVMsRUFBRSxTQUFTLFVBQVUsT0FBTyxFQUFFLEtBQUs7QUFBQSxJQUN4RTtBQUNBLFVBQU0sWUFBWSxTQUFTLE9BQU87QUFBQSxNQUNoQyxDQUFDLE1BQU0sYUFBYSxDQUFDLEtBQUssU0FBUyxFQUFFLFNBQVMsQ0FBQyxVQUFVLE9BQU8sRUFBRSxLQUFLO0FBQUEsSUFDekU7QUFHQSxRQUFJLFFBQVMsVUFBUyxTQUFTLFNBQVMsT0FBTyxPQUFPLENBQUMsTUFBTSxDQUFDLGFBQWEsQ0FBQyxDQUFDO0FBRTdFLFFBQUksQ0FBQyxRQUFRLElBQUksSUFBSSxLQUFLLFNBQVMsQ0FBQyxhQUFhO0FBQy9DLGVBQVMsT0FBTyxLQUFLO0FBQUEsUUFDbkIsTUFBTSxJQUFJO0FBQUEsUUFDVixNQUFNLElBQUk7QUFBQSxRQUNWO0FBQUEsUUFDQSxPQUFPLElBQUk7QUFBQSxNQUNiLENBQUM7QUFFRCxVQUFJLENBQUMsZUFBZSxJQUFJLE1BQU0sSUFBSSxJQUFJO0FBQ3BDLGlCQUFTLE9BQU8sS0FBSztBQUFBLFVBQ25CLE1BQU0sSUFBSTtBQUFBLFVBQ1YsTUFBTSxJQUFJO0FBQUEsVUFDVixPQUFPLElBQUk7QUFBQSxRQUNiLENBQUM7QUFBQSxJQUNMO0FBRUEsUUFBSSxDQUFDLFdBQVcsYUFBYSxRQUFRLFVBQVUsSUFBSTtBQUNqRCxlQUFTLE9BQU8sS0FBSyxFQUFFLE1BQU0sSUFBSSxNQUFNLE1BQU0sSUFBSSxNQUFNLE9BQU8sSUFBSSxNQUFNLENBQUM7QUFDM0UsYUFBUyxRQUFRO0FBQUEsRUFDbkI7QUFFQSxXQUFTLFNBQVMsVUFBMEI7QUFDMUMsUUFBSSxTQUFTLFNBQVUsVUFBUyxTQUFTLFNBQVMsTUFBTTtBQUFBLEVBQzFEOzs7QUMxTU8sV0FBU0MsT0FBTSxHQUFVLEdBQXdCO0FBN0J4RDtBQThCRSxVQUFNLFNBQVMsRUFBRSxJQUFJLE9BQU8sTUFBTSxPQUFPO0FBQ3pDLFVBQU0sV0FBZ0IsY0FBYyxDQUFDO0FBQ3JDLFVBQU0sT0FDSixVQUNBLFlBQ0ssZUFBZSxVQUFlLFNBQVMsRUFBRSxXQUFXLEdBQUcsRUFBRSxZQUFZLE1BQU07QUFFbEYsUUFBSSxDQUFDLEtBQU07QUFFWCxVQUFNLFFBQVEsRUFBRSxPQUFPLElBQUksSUFBSTtBQUMvQixVQUFNLHFCQUFxQixFQUFFO0FBQzdCLFFBQ0UsQ0FBQyxzQkFDRCxFQUFFLFNBQVMsWUFDVixFQUFFLFNBQVMsZ0JBQWdCLENBQUMsU0FBUyxNQUFNLFVBQVUsRUFBRTtBQUV4RCxZQUFVLENBQUM7QUFJYixRQUNFLEVBQUUsZUFBZSxVQUNoQixDQUFDLEVBQUUsV0FDRixFQUFFLG9CQUNGLEVBQUUsaUJBQ0YsU0FDQSxzQkFDQSxhQUFhLEdBQUcsVUFBVSxNQUFNO0FBRWxDLFFBQUUsZUFBZTtBQUNuQixVQUFNLGFBQWEsQ0FBQyxDQUFDLEVBQUUsV0FBVztBQUNsQyxVQUFNLGFBQWEsQ0FBQyxDQUFDLEVBQUUsYUFBYTtBQUNwQyxRQUFJLEVBQUUsV0FBVyxjQUFlLENBQU0sWUFBWSxHQUFHLElBQUk7QUFBQSxhQUNoRCxFQUFFLFVBQVU7QUFDbkIsVUFBSSxDQUFDLEVBQUUsV0FBVyxXQUFXLENBQU8sb0JBQW9CLEdBQUcsRUFBRSxVQUFVLElBQUksR0FBRztBQUM1RSxZQUFVLFFBQVEsR0FBRyxFQUFFLFVBQVUsSUFBSSxFQUFHLE1BQUssQ0FBQyxVQUFnQixhQUFhLE9BQU8sSUFBSSxHQUFHLENBQUM7QUFBQSxZQUNyRixDQUFNLGFBQWEsR0FBRyxJQUFJO0FBQUEsTUFDakM7QUFBQSxJQUNGLFdBQVcsRUFBRSxlQUFlO0FBQzFCLFVBQUksQ0FBQyxFQUFFLFdBQVcsV0FBVyxDQUFPLG9CQUFvQixHQUFHLEVBQUUsZUFBZSxJQUFJLEdBQUc7QUFDakYsWUFBVSxRQUFRLEdBQUcsRUFBRSxlQUFlLElBQUk7QUFDeEMsZUFBSyxDQUFDLFVBQWdCLGFBQWEsT0FBTyxJQUFJLEdBQUcsQ0FBQztBQUFBLFlBQy9DLENBQU0sYUFBYSxHQUFHLElBQUk7QUFBQSxNQUNqQztBQUFBLElBQ0YsT0FBTztBQUNMLE1BQU0sYUFBYSxHQUFHLElBQUk7QUFBQSxJQUM1QjtBQUVBLFVBQU0sZ0JBQWdCLEVBQUUsYUFBYTtBQUNyQyxVQUFNLGFBQVksT0FBRSxJQUFJLFNBQVMsVUFBZixtQkFBc0I7QUFFeEMsUUFBSSxTQUFTLGFBQWEsaUJBQXVCLFlBQVksR0FBRyxLQUFLLEdBQUc7QUFDdEUsWUFBTSxRQUFRLEVBQUUsU0FBUztBQUV6QixRQUFFLFVBQVUsVUFBVTtBQUFBLFFBQ3BCO0FBQUEsUUFDQSxLQUFLO0FBQUEsUUFDTCxTQUFTO0FBQUEsUUFDVCxTQUFTLEVBQUUsVUFBVSxnQkFBZ0IsQ0FBQztBQUFBLFFBQ3RDLE9BQU87QUFBQSxRQUNQO0FBQUEsUUFDQSxjQUFjLEVBQUU7QUFBQSxRQUNoQixXQUFXO0FBQUEsVUFDVDtBQUFBLFVBQ0E7QUFBQSxVQUNBLGVBQWU7QUFBQSxRQUNqQjtBQUFBLE1BQ0Y7QUFFQSxnQkFBVSxVQUFVLE1BQU07QUFDMUIsZ0JBQVUsU0FBUyxNQUFNO0FBQ3pCLGdCQUFVLFlBQVksWUFBaUIsWUFBWSxLQUFLLENBQUM7QUFDekQsZ0JBQVUsVUFBVSxPQUFPLFNBQVMsS0FBSztBQUV6QyxrQkFBWSxDQUFDO0FBQUEsSUFDZixPQUFPO0FBQ0wsVUFBSSxXQUFZLENBQU0sYUFBYSxDQUFDO0FBQ3BDLFVBQUksV0FBWSxDQUFNLGFBQWEsQ0FBQztBQUFBLElBQ3RDO0FBQ0EsTUFBRSxJQUFJLE9BQU87QUFBQSxFQUNmO0FBRUEsV0FBUyxhQUFhLEdBQVUsS0FBb0IsUUFBMEI7QUFDNUUsVUFBTSxVQUFlLFNBQVMsRUFBRSxXQUFXO0FBQzNDLFVBQU0sWUFBWSxPQUFPLFFBQVEsRUFBRSxXQUFXLFVBQVU7QUFDeEQsZUFBVyxPQUFPLEVBQUUsT0FBTyxLQUFLLEdBQUc7QUFDakMsWUFBTUMsVUFBYyxvQkFBb0IsS0FBSyxTQUFTLEVBQUUsWUFBWSxNQUFNO0FBQzFFLFVBQVMsV0FBV0EsU0FBUSxHQUFHLEtBQUssU0FBVSxRQUFPO0FBQUEsSUFDdkQ7QUFDQSxXQUFPO0FBQUEsRUFDVDtBQUVPLFdBQVMsYUFBYSxHQUFVLE9BQWlCLEdBQWtCLE9BQXVCO0FBMUhqRztBQTJIRSxVQUFNLDBCQUEwQixFQUFFO0FBQ2xDLFVBQU0sYUFBWSxPQUFFLElBQUksU0FBUyxVQUFmLG1CQUFzQjtBQUN4QyxVQUFNLFdBQWdCLGNBQWMsQ0FBQztBQUNyQyxVQUFNLFFBQVEsRUFBRSxTQUFTO0FBRXpCLFFBQUksQ0FBQywyQkFBMkIsQ0FBQyxTQUFTLEVBQUUsU0FBUyxXQUFXLEVBQUUsU0FBUztBQUN6RSxZQUFVLENBQUM7QUFFYixRQUFJLENBQUMsU0FBUyxFQUFFLFdBQVcsZUFBZTtBQUN4QyxxQkFBZSxHQUFHLEtBQUs7QUFDdkIsTUFBTSxTQUFTLENBQUM7QUFDaEIsTUFBSyxpQkFBaUIsRUFBRSxPQUFPLE1BQU07QUFBQSxJQUN2QyxNQUFPLENBQU0sWUFBWSxHQUFHLE9BQU8sS0FBSztBQUV4QyxVQUFNLGFBQWEsQ0FBQyxDQUFDLEVBQUUsV0FBVztBQUNsQyxVQUFNLGFBQWEsQ0FBQyxDQUFDLEVBQUUsYUFBYTtBQUNwQyxVQUFNLGdCQUFnQixFQUFFLGlCQUFzQixVQUFVLEVBQUUsZUFBZSxLQUFLO0FBSTlFLFFBQ0UsRUFBRSxlQUFlLFVBQ2hCLENBQUMsRUFBRSxXQUNGLEVBQUUsb0JBQ0YsRUFBRSxpQkFDRiwyQkFDQSxpQkFDQSxhQUFhLEdBQUcsS0FBSyxJQUFJLEtBQ3hCLFlBQVksaUJBQWlCLEdBQUcsUUFBUTtBQUUzQyxRQUFFLGVBQWU7QUFFbkIsUUFDRSxhQUNBLFlBQ0EsRUFBRSxpQkFDRixpQkFDTSxZQUFZLEdBQUcsT0FBTyxJQUFJLEdBQ2hDO0FBQ0EsUUFBRSxVQUFVLFVBQVU7QUFBQSxRQUNwQixPQUFPLEVBQUU7QUFBQSxRQUNULEtBQUs7QUFBQSxRQUNMLFNBQVM7QUFBQSxRQUNUO0FBQUEsUUFDQSxTQUFTLEVBQUUsVUFBVSxnQkFBZ0IsQ0FBQztBQUFBLFFBQ3RDLE9BQU8sQ0FBQyxDQUFDO0FBQUEsUUFDVCxjQUFjLEVBQUU7QUFBQSxRQUNoQixhQUFhO0FBQUEsVUFDWCxjQUFjLENBQUMsUUFDWCxFQUFFLElBQUksT0FBTyxNQUFNLFlBQVksRUFBRSxJQUFTLFlBQVksS0FBSyxDQUFDLElBQzVEO0FBQUEsVUFDSixZQUFZO0FBQUEsVUFDWix5QkFBeUIsQ0FBQyxRQUFRLDBCQUEwQjtBQUFBLFFBQzlEO0FBQUEsTUFDRjtBQUVBLGdCQUFVLFVBQVUsTUFBTTtBQUMxQixnQkFBVSxTQUFTLE1BQU07QUFDekIsZ0JBQVUsWUFBWSxZQUFpQixZQUFZLEtBQUssQ0FBQztBQUN6RCxnQkFBVSxVQUFVLE9BQU8sU0FBUyxLQUFLO0FBRXpDLGtCQUFZLENBQUM7QUFBQSxJQUNmLE9BQU87QUFDTCxVQUFJLFdBQVksQ0FBTSxhQUFhLENBQUM7QUFDcEMsVUFBSSxXQUFZLENBQU0sYUFBYSxDQUFDO0FBQUEsSUFDdEM7QUFDQSxNQUFFLElBQUksT0FBTztBQUFBLEVBQ2Y7QUFFQSxXQUFTLGlCQUFpQixHQUFVLEtBQTJCO0FBQzdELFFBQUksQ0FBQyxJQUFJLFVBQVcsUUFBTyxJQUFJLFNBQVMsYUFBYSxHQUFHLElBQUksS0FBSyxJQUFJO0FBQ3JFLFVBQU0sWUFBWSxFQUFFLE9BQU8sSUFBSSxJQUFJLFVBQVUsSUFBSTtBQUNqRCxXQUFPLENBQUMsQ0FBQyxhQUFrQixVQUFVLFdBQVcsSUFBSSxLQUFLO0FBQUEsRUFDM0Q7QUFFQSxXQUFTLGFBQWEsR0FBVSxLQUFrQixLQUE2QjtBQUM3RSxRQUFJLENBQUMsSUFBSSxXQUFnQixXQUFXLEtBQUssSUFBSSxPQUFPLEtBQUssRUFBRSxVQUFVLFlBQVksRUFBRyxRQUFPO0FBQzNGLFdBQU87QUFBQSxFQUNUO0FBRUEsV0FBUyxZQUFZLEdBQWdCO0FBQ25DLDBCQUFzQixNQUFNO0FBNU05QjtBQTZNSSxZQUFNLE1BQU0sRUFBRSxVQUFVO0FBQ3hCLFlBQU0sYUFBWSxPQUFFLElBQUksU0FBUyxVQUFmLG1CQUFzQjtBQUN4QyxZQUFNLFNBQVMsRUFBRSxJQUFJLE9BQU8sTUFBTSxPQUFPO0FBQ3pDLFVBQUksQ0FBQyxPQUFPLENBQUMsYUFBYSxDQUFDLE9BQVE7QUFFbkMsWUFBSSxTQUFJLGNBQUosbUJBQWUsV0FBUSxPQUFFLFVBQVUsWUFBWixtQkFBcUIsS0FBSyxNQUFNLElBQUksSUFBSSxVQUFVO0FBQzNFLFVBQUUsVUFBVSxVQUFVO0FBRXhCLFVBQUksQ0FBQyxpQkFBaUIsR0FBRyxHQUFHLEVBQUcsQ0FBQUMsUUFBTyxDQUFDO0FBQUEsV0FDbEM7QUFDSCxZQUFJLGFBQWEsR0FBRyxLQUFLLElBQUksR0FBRyxHQUFHO0FBQ2pDLGNBQUksVUFBVTtBQUNkLFlBQUUsSUFBSSxPQUFPO0FBQUEsUUFDZjtBQUNBLFlBQUksSUFBSSxTQUFTO0FBQ2YsVUFBSztBQUFBLFlBQ0g7QUFBQSxZQUNBO0FBQUEsY0FDRSxJQUFJLElBQUksQ0FBQyxJQUFJLE9BQU8sT0FBTyxPQUFPLFNBQVMsRUFBRSxXQUFXLFFBQVE7QUFBQSxjQUNoRSxJQUFJLElBQUksQ0FBQyxJQUFJLE9BQU8sTUFBTSxPQUFPLFVBQVUsRUFBRSxXQUFXLFFBQVE7QUFBQSxZQUNsRTtBQUFBLFlBQ0EsRUFBRSxrQkFBa0IsTUFBTTtBQUFBLFVBQzVCO0FBRUEsY0FBSSxDQUFDLFVBQVUsWUFBWTtBQUN6QixzQkFBVSxhQUFhO0FBQ3ZCLFlBQUssV0FBVyxXQUFXLElBQUk7QUFBQSxVQUNqQztBQUNBLGdCQUFNLFFBQWE7QUFBQSxZQUNqQixJQUFJO0FBQUEsWUFDQyxTQUFTLEVBQUUsV0FBVztBQUFBLFlBQzNCLEVBQUU7QUFBQSxZQUNGO0FBQUEsVUFDRjtBQUVBLGNBQUksSUFBSTtBQUNOLGdCQUFJLFVBQVUsZ0JBQWdCLElBQUksVUFBVSxpQkFBaUIsSUFBSSxVQUFVLFNBQVM7QUFBQSxtQkFDN0UsSUFBSTtBQUNYLGdCQUFJLFlBQVksYUFDZCxJQUFJLFlBQVksY0FDZixDQUFDLENBQUMsSUFBSSxZQUFZLGdCQUNqQixDQUFNLGFBQWEsSUFBSSxZQUFZLGNBQWMsSUFBSSxHQUFHO0FBRzlELGNBQUksVUFBVSxFQUFFLFNBQVM7QUFDdkIsaUNBQXFCLEdBQUcsS0FBSztBQUM3QixnQkFBSSxJQUFJLFdBQVMsT0FBRSxJQUFJLFNBQVMsVUFBZixtQkFBc0IsYUFBWTtBQUNqRCxrQkFBSSxTQUFTLEVBQUUsVUFBVSx3QkFBd0I7QUFDL0MsZ0JBQUs7QUFBQSxrQkFDSCxFQUFFLElBQUksU0FBUyxNQUFNO0FBQUEsa0JBQ2hCLGtCQUFrQixFQUFFLFlBQVksTUFBTTtBQUFBLG9CQUNwQyxRQUFRLEtBQUs7QUFBQSxvQkFDYixTQUFTLEVBQUUsV0FBVztBQUFBLGtCQUM3QjtBQUFBLGtCQUNBO0FBQUEsZ0JBQ0Y7QUFDQSxnQkFBSyxXQUFXLEVBQUUsSUFBSSxTQUFTLE1BQU0sWUFBWSxJQUFJO0FBQUEsY0FDdkQsT0FBTztBQUNMLGdCQUFLLFdBQVcsRUFBRSxJQUFJLFNBQVMsTUFBTSxZQUFZLEtBQUs7QUFBQSxjQUN4RDtBQUFBLFlBQ0Y7QUFBQSxVQUNGO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFDQSxrQkFBWSxDQUFDO0FBQUEsSUFDZixDQUFDO0FBQUEsRUFDSDtBQUVPLFdBQVNDLE1BQUssR0FBVSxHQUF3QjtBQUVyRCxRQUFJLEVBQUUsVUFBVSxZQUFZLENBQUMsRUFBRSxXQUFXLEVBQUUsUUFBUSxTQUFTLElBQUk7QUFDL0QsWUFBTSxNQUFXLGNBQWMsQ0FBQztBQUNoQyxVQUFJLElBQUssR0FBRSxVQUFVLFFBQVEsTUFBTTtBQUFBLElBQ3JDLFlBQ0csRUFBRSxZQUFZLEVBQUUsaUJBQWlCLEVBQUUsVUFBVSxZQUM5QyxDQUFDLEVBQUUsVUFBVSxZQUNaLENBQUMsRUFBRSxXQUFXLEVBQUUsUUFBUSxTQUFTLElBQ2xDO0FBQ0EsWUFBTSxNQUFXLGNBQWMsQ0FBQztBQUNoQyxZQUFNLFNBQVMsRUFBRSxJQUFJLE9BQU8sTUFBTSxPQUFPO0FBQ3pDLFlBQU0sUUFDSixPQUFPLFVBQWUsZUFBZSxLQUFVLFNBQVMsRUFBRSxXQUFXLEdBQUcsRUFBRSxZQUFZLE1BQU07QUFDOUYsVUFBSSxVQUFVLEVBQUUsUUFBUyxzQkFBcUIsR0FBRyxLQUFLO0FBQUEsSUFDeEQ7QUFBQSxFQUNGO0FBRU8sV0FBU0MsS0FBSSxHQUFVLEdBQXdCO0FBblN0RDtBQW9TRSxVQUFNLE1BQU0sRUFBRSxVQUFVO0FBQ3hCLFFBQUksQ0FBQyxJQUFLO0FBRVYsUUFBSSxFQUFFLFNBQVMsY0FBYyxFQUFFLGVBQWUsTUFBTyxHQUFFLGVBQWU7QUFFdEUsUUFBSSxDQUFDLGlCQUFpQixHQUFHLEdBQUcsR0FBRztBQUM3QixNQUFBRixRQUFPLENBQUM7QUFDUjtBQUFBLElBQ0Y7QUFHQSxRQUFJLEVBQUUsU0FBUyxjQUFjLElBQUksaUJBQWlCLEVBQUUsVUFBVSxDQUFDLElBQUksYUFBYTtBQUM5RSxRQUFFLFVBQVUsVUFBVTtBQUN0QixVQUFJLEVBQUUsV0FBVyxDQUFDLEVBQUUsVUFBVSxRQUFTLHNCQUFxQixHQUFHLE1BQVM7QUFDeEUsUUFBRSxJQUFJLE9BQU87QUFDYjtBQUFBLElBQ0Y7QUFDQSxJQUFNLGFBQWEsQ0FBQztBQUNwQixJQUFNLGFBQWEsQ0FBQztBQUVwQixVQUFNLFdBQWdCLGNBQWMsQ0FBQyxLQUFLLElBQUk7QUFFOUMsUUFBSSxhQUFhLEdBQUcsS0FBSyxRQUFRLEdBQUc7QUFDbEMsVUFBSSxVQUFVO0FBQUEsSUFDaEI7QUFFQSxVQUFNLFNBQVMsRUFBRSxJQUFJLE9BQU8sTUFBTSxPQUFPO0FBQ3pDLFVBQU0sT0FDSixVQUFlLGVBQWUsVUFBZSxTQUFTLEVBQUUsV0FBVyxHQUFHLEVBQUUsWUFBWSxNQUFNO0FBQzVGLFVBQU0sbUJBQ0osSUFBSSxlQUFlLENBQUMsSUFBSSxRQUNwQixFQUFFLElBQUksT0FBTyxNQUFNLE9BQU8sRUFBRSxJQUFJLElBQUksTUFBTSxVQUFVLEVBQUUsY0FBYyxXQUFXLEtBQUssS0FDcEYsSUFBSSxZQUFZLGVBQ2hCO0FBRU4sUUFBSSxRQUFRLElBQUksYUFBVyxTQUFJLGNBQUosbUJBQWUsVUFBUyxNQUFNO0FBQ3ZELFVBQUksSUFBSSxlQUFlLENBQU8sb0JBQW9CLEdBQUcsSUFBSSxPQUFPLElBQUk7QUFDbEUsUUFBTSxTQUFTLEdBQUcsSUFBSSxPQUFPLElBQUk7QUFBQSxlQUMxQixJQUFJLGFBQWEsQ0FBTyxvQkFBb0IsR0FBRyxJQUFJLFVBQVUsTUFBTSxJQUFJO0FBQzlFLFFBQU0sU0FBUyxHQUFHLElBQUksVUFBVSxNQUFNLElBQUk7QUFBQSxJQUM5QyxXQUNFLEVBQUUsVUFBVSxtQkFDWixJQUFJLFdBQ0osQ0FBQyxTQUNBLENBQUMsb0JBQW9CLENBQU0sYUFBYSxrQkFBa0IsUUFBUSxJQUNuRTtBQUNBLFVBQUksSUFBSSxXQUFXO0FBQ2pCLFVBQUUsT0FBTyxPQUFPLElBQUksVUFBVSxJQUFJO0FBQ2xDLFFBQU0sY0FBYyxDQUFDO0FBQUEsTUFDdkIsV0FBVyxJQUFJLGVBQWUsQ0FBQyxJQUFJLE1BQU8sZ0JBQWUsR0FBRyxJQUFJLEtBQUs7QUFFckUsVUFBSSxFQUFFLFVBQVUsb0JBQW9CO0FBQ2xDLGNBQU0sYUFBYSxFQUFFLElBQUksT0FBTyxNQUFNLE9BQU87QUFDN0MsY0FBTSxnQkFBZ0IsV0FBVyxJQUFJLEtBQUs7QUFDMUMsY0FBTSxtQkFBbUIsV0FBVyxJQUFJLFFBQVE7QUFDaEQsWUFBSSxpQkFBc0IsYUFBYSxlQUFlLFFBQVE7QUFDNUQsb0JBQVUsR0FBRztBQUFBLFlBQ1gsT0FBWSxTQUFTLEVBQUUsV0FBVztBQUFBLFlBQ2xDLE1BQU0sSUFBSSxNQUFNO0FBQUEsVUFDbEIsQ0FBQztBQUFBLGlCQUNNLG9CQUF5QixhQUFhLGtCQUFrQixRQUFRO0FBQ3ZFLG9CQUFVLEdBQUcsRUFBRSxPQUFPLEVBQUUsYUFBYSxNQUFNLElBQUksTUFBTSxLQUFLLENBQUM7QUFFN0QsUUFBTSxTQUFTLENBQUM7QUFBQSxNQUNsQjtBQUNBLE1BQUssaUJBQWlCLEVBQUUsT0FBTyxNQUFNO0FBQUEsSUFDdkM7QUFFQSxRQUNFLElBQUksY0FDSCxJQUFJLFVBQVUsU0FBUyxJQUFJLFVBQVUsc0JBQXNCLElBQUksVUFBVSxtQkFDekUsSUFBSSxVQUFVLFNBQVMsUUFBUSxDQUFDLE9BQ2pDO0FBQ0EsTUFBQUcsVUFBUyxHQUFHLEtBQUssSUFBSTtBQUFBLElBQ3ZCLFdBQ0csQ0FBQyxVQUFRLFNBQUksZ0JBQUosbUJBQWlCLGlCQUMxQixTQUFJLGdCQUFKLG1CQUFpQixpQkFDWCxhQUFhLElBQUksWUFBWSxjQUFjLElBQUksR0FBRyxLQUN2RCxJQUFJLFlBQVksMkJBQ1gsVUFBVSxJQUFJLFlBQVkseUJBQXlCLElBQUksS0FBSyxHQUNuRTtBQUNBLE1BQUFBLFVBQVMsR0FBRyxLQUFLLElBQUk7QUFBQSxJQUN2QixXQUFXLENBQUMsRUFBRSxXQUFXLFdBQVcsQ0FBQyxFQUFFLFVBQVUsU0FBUztBQUN4RCxNQUFBQSxVQUFTLEdBQUcsS0FBSyxJQUFJO0FBQUEsSUFDdkI7QUFFQSxNQUFFLFVBQVUsVUFBVTtBQUN0QixRQUFJLENBQUMsRUFBRSxVQUFVLFdBQVcsQ0FBQyxFQUFFLFVBQVUsUUFBUyxHQUFFLFVBQVU7QUFDOUQsTUFBRSxJQUFJLE9BQU87QUFBQSxFQUNmO0FBRUEsV0FBUyxpQkFBaUIsR0FBVSxLQUE2QjtBQUMvRCxlQUFXLFNBQVMsUUFBUTtBQUMxQixpQkFBVyxRQUFRLEVBQUUsTUFBTSxPQUFPO0FBQ2hDLGNBQU0sUUFBUSxFQUFFLE9BQU8sS0FBSztBQUM1QixjQUFNLE9BQU8sRUFBRSxJQUFJLE9BQU8sTUFBTSxZQUFZLEVBQUUsSUFBUyxZQUFZLEtBQUssQ0FBQztBQUV6RSxZQUFJLFFBQWEsV0FBVyxNQUFNLEtBQUssS0FBSyxRQUFRLENBQUMsS0FBSyxhQUFhLEdBQUcsS0FBSyxJQUFJO0FBQ2pGLGlCQUFPO0FBQUEsTUFDWDtBQUFBLElBQ0Y7QUFFQSxXQUFPO0FBQUEsRUFDVDtBQUVBLFdBQVNBLFVBQVMsR0FBVSxLQUFrQixNQUFxQjtBQTdZbkU7QUE4WUUsUUFBSSxJQUFJLGFBQWEsSUFBSSxVQUFVLFNBQVM7QUFDMUMsTUFBSyxpQkFBaUIsRUFBRSxPQUFPLFVBQVUsSUFBSSxVQUFVLElBQUk7QUFBQSxlQUUzRCxTQUFJLGdCQUFKLG1CQUFpQixpQkFDWixhQUFhLElBQUksWUFBWSxjQUFjLElBQUksR0FBRztBQUV2RCxNQUFLLGlCQUFpQixFQUFFLE9BQU8sZUFBZSxJQUFJLEtBQUs7QUFDekQsSUFBTSxTQUFTLENBQUM7QUFBQSxFQUNsQjtBQUVPLFdBQVNILFFBQU8sR0FBZ0I7QUFDckMsUUFBSSxFQUFFLFVBQVUsU0FBUztBQUN2QixRQUFFLFVBQVUsVUFBVTtBQUN0QixVQUFJLENBQUMsRUFBRSxVQUFVLFFBQVMsR0FBRSxVQUFVO0FBQ3RDLE1BQU0sU0FBUyxDQUFDO0FBQ2hCLFFBQUUsSUFBSSxPQUFPO0FBQUEsSUFDZjtBQUFBLEVBQ0Y7QUFHTyxXQUFTLGNBQWMsR0FBMkI7QUFDdkQsV0FDRSxDQUFDLEVBQUUsYUFDRixFQUFFLFdBQVcsVUFBYSxFQUFFLFdBQVcsS0FDdkMsQ0FBQyxDQUFDLEVBQUUsV0FBVyxFQUFFLFFBQVEsU0FBUztBQUFBLEVBRXZDO0FBRUEsV0FBUyxpQkFBaUIsR0FBVSxLQUFzQjtBQUN4RCxXQUNHLENBQUMsQ0FBQyxFQUFFLGFBQW1CLFFBQVEsR0FBRyxFQUFFLFVBQVUsR0FBRyxLQUFXLFdBQVcsR0FBRyxFQUFFLFVBQVUsR0FBRyxNQUN6RixDQUFDLENBQUMsRUFBRSxrQkFDSSxRQUFRLEdBQUcsRUFBRSxlQUFlLEdBQUcsS0FBVyxXQUFXLEdBQUcsRUFBRSxlQUFlLEdBQUc7QUFBQSxFQUV6RjtBQUVBLFdBQVMscUJBQXFCLEdBQVUsS0FBK0I7QUFsYnZFO0FBbWJFLFVBQU0sYUFBWSxPQUFFLElBQUksU0FBUyxVQUFmLG1CQUFzQixRQUFRO0FBQ2hELFFBQUksQ0FBQyxhQUFhLEVBQUUsVUFBVSxRQUFTO0FBRXZDLFVBQU0sWUFBWSxFQUFFO0FBQ3BCLFFBQUksRUFBRSxVQUFVLFdBQVksT0FBTyxpQkFBaUIsR0FBRyxHQUFHLEVBQUksR0FBRSxVQUFVO0FBQUEsUUFDckUsR0FBRSxVQUFVO0FBRWpCLFVBQU0sVUFBZSxTQUFTLEVBQUUsV0FBVztBQUMzQyxVQUFNLFdBQVcsRUFBRSxXQUFnQixvQkFBb0IsRUFBRSxTQUFTLFNBQVMsRUFBRSxVQUFVO0FBQ3ZGLFVBQU0sYUFBYSxhQUFhLFVBQWEsVUFBVSxRQUFRO0FBQy9ELFFBQUksV0FBWSxZQUFXLFVBQVUsSUFBSSxPQUFPO0FBRWhELFVBQU0sWUFBWSxhQUFrQixvQkFBb0IsV0FBVyxTQUFTLEVBQUUsVUFBVTtBQUN4RixVQUFNLGNBQWMsY0FBYyxVQUFhLFVBQVUsU0FBUztBQUNsRSxRQUFJLFlBQWEsYUFBWSxVQUFVLE9BQU8sT0FBTztBQUFBLEVBQ3ZEOzs7QUMzYk8sV0FBUyxnQkFBZ0IsR0FBVSxPQUFxQjtBQUM3RCxVQUFNLE1BQU0sRUFBRSxVQUFVO0FBQ3hCLFFBQUksU0FBUyxLQUFLO0FBQ2hCLFFBQUUsVUFBVSxVQUFVLEVBQUUsVUFBVTtBQUNsQyxZQUFNLE9BQU8sQ0FBQyxVQUFVLElBQUksT0FBTyxLQUFLO0FBQ3hDLFlBQU0sT0FBTyxFQUFFO0FBQ2YsWUFBTSxPQUFPLENBQUNJLE9BQWE7QUFDekIsWUFBSUEsR0FBRSxTQUFVLFVBQVNBLElBQUdBLEdBQUUsVUFBVSxJQUFJLEtBQUssSUFBSTtBQUFBLGlCQUM1Q0EsR0FBRSxjQUFlLFVBQVNBLElBQUdBLEdBQUUsZUFBZSxJQUFJLEtBQUssSUFBSTtBQUFBLE1BQ3RFO0FBQ0EsVUFBSSxJQUFJLFdBQVksU0FBUyxFQUFFLGVBQWUsRUFBRSxnQkFBZ0IsT0FBUyxNQUFLLENBQUM7QUFBQSxXQUMxRTtBQUNILHlCQUFpQixFQUFFLE9BQU8sUUFBUSxJQUFJLEdBQUc7QUFDekMsYUFBSyxNQUFNLENBQUM7QUFBQSxNQUNkO0FBR0EsVUFBSSxFQUFFLGNBQWMsS0FBTSxrQkFBaUIsRUFBRSxVQUFVLE9BQU8sT0FBTyxLQUFLO0FBQUEsVUFDckUsa0JBQWlCLEVBQUUsVUFBVSxPQUFPLE1BQU07QUFBQSxJQUNqRCxXQUFXLElBQUssVUFBUyxDQUFDO0FBQzFCLE1BQUUsSUFBSSxPQUFPO0FBQUEsRUFDZjs7O0FDQUEsTUFBTSxhQUFxQztBQUFBLElBQ3pDLFdBQVcsQ0FBQyxJQUFJLENBQUM7QUFBQSxJQUNqQixZQUFZLENBQUMsR0FBRyxDQUFDO0FBQUEsSUFDakIsU0FBUyxDQUFDLEdBQUcsRUFBRTtBQUFBLElBQ2YsV0FBVyxDQUFDLEdBQUcsQ0FBQztBQUFBLEVBQ2xCO0FBRUEsTUFBTSxtQkFDSjtBQUNGLE1BQU0scUJBQXFCLG9CQUFJLFFBRzdCO0FBRUssV0FBUyxXQUFXLEdBQWdCO0FBMUMzQztBQTJDRSxRQUFJLEVBQUUsU0FBUyxXQUFXLENBQUMsRUFBRSxZQUFZLENBQUMsRUFBRSxJQUFJO0FBQzlDLGNBQUUsSUFBSSxTQUFTLFVBQWYsbUJBQXNCLE1BQU0sTUFBTSxFQUFFLGVBQWUsS0FBSztBQUFBLEVBQzVEO0FBRU8sV0FBUyxhQUFhLEdBQVUsSUFBNEI7QUFDakUsVUFBTSxRQUFRLE1BQU0sV0FBVyxDQUFDO0FBQ2hDLFVBQU0sU0FBUyxNQUFNO0FBQ25CLFVBQUksRUFBRSxTQUFTLFFBQVMsR0FBRSxJQUFJLE9BQU87QUFBQSxJQUN2QztBQUNBLFVBQU0sVUFBVSxDQUFDLFVBQXlCO0FBcEQ1QztBQXFESSxVQUNFLENBQUMsRUFBRSxTQUFTLFdBQ1osRUFBRSxZQUNGLEVBQUUsSUFBSSxhQUNOLFNBQVMsa0JBQWtCLE1BQzNCLE1BQU0sV0FBVyxNQUNqQixNQUFNLG9CQUNOLE1BQU0sZUFDTixNQUFNLFVBQ04sTUFBTSxXQUNOLE1BQU0sV0FDTixNQUFNO0FBRU47QUFDRixZQUFNLFlBQVksV0FBVyxNQUFNLEdBQUc7QUFDdEMsVUFBSSxDQUFDLGFBQWEsTUFBTSxRQUFRLFdBQVcsTUFBTSxRQUFRLFNBQVU7QUFDbkUsV0FBSyxFQUFFLFVBQVUsV0FBVyxFQUFFLFNBQVMsWUFBWSxNQUFNLFFBQVEsU0FBVTtBQUUzRSxZQUFNLGVBQWU7QUFDckIsWUFBTSxnQkFBZ0I7QUFFdEIsVUFBSSxNQUFNLFVBQVUsQ0FBQyxVQUFXO0FBRWhDLFVBQUksTUFBTSxRQUFRLFVBQVU7QUFDMUIsY0FBTSxlQUFlLENBQUMsRUFDcEIsRUFBRSxZQUNGLEVBQUUsaUJBQ0YsRUFBRSxVQUFVLFdBQ1osRUFBRSxVQUFVLFdBQ1osRUFBRSxTQUFTO0FBRWIsUUFBQUMsUUFBVyxDQUFDO0FBQ1osZUFBVyxDQUFDO0FBQ1osUUFBTSxpQkFBaUIsQ0FBQztBQUN4QixZQUFJLENBQUMsYUFBYyxJQUFHLEtBQUs7QUFBQSxNQUM3QixXQUFXLEVBQUUsVUFBVSxTQUFTO0FBQzlCLGNBQU0sTUFBTSxFQUFFLFVBQVU7QUFDeEIsWUFBSSxVQUFXLEtBQUksaUJBQWlCLEdBQUUsU0FBSSxtQkFBSixZQUFzQjtBQUFBLFlBQ3ZELGlCQUFnQixLQUFJLFNBQUksbUJBQUosWUFBc0IsUUFBUSxJQUFJLGdCQUFnQixJQUFJLEtBQUs7QUFBQSxNQUN0RixPQUFPO0FBQ0wsY0FBTSxTQUFTLGNBQWMsQ0FBQztBQUM5QixZQUFJLFVBQVcsWUFBVyxHQUFHLFFBQVEsU0FBUztBQUFBLFlBQ3pDLFVBQVMsR0FBRyxNQUFNO0FBQUEsTUFDekI7QUFDQSxRQUFFLElBQUksT0FBTztBQUFBLElBQ2Y7QUFFQSxPQUFHLGlCQUFpQixXQUFXLE9BQU87QUFDdEMsT0FBRyxpQkFBaUIsYUFBYSxPQUFPLElBQUk7QUFDNUMsT0FBRyxpQkFBaUIsU0FBUyxNQUFNO0FBQ25DLE9BQUcsaUJBQWlCLFFBQVEsTUFBTTtBQUNsQyxXQUFPLE1BQU07QUFDWCxTQUFHLG9CQUFvQixXQUFXLE9BQU87QUFDekMsU0FBRyxvQkFBb0IsYUFBYSxPQUFPLElBQUk7QUFDL0MsU0FBRyxvQkFBb0IsU0FBUyxNQUFNO0FBQ3RDLFNBQUcsb0JBQW9CLFFBQVEsTUFBTTtBQUNyQyxRQUFFLFNBQVMsVUFBVTtBQUFBLElBQ3ZCO0FBQUEsRUFDRjtBQUVPLFdBQVMsa0JBQWtCLEdBQVUsVUFBa0M7QUFDNUUsVUFBTSxVQUFVLEVBQUUsU0FBUyxXQUFXLENBQUMsRUFBRTtBQUN6QyxRQUFJLFFBQVMsZUFBYyxDQUFDO0FBQzVCLE1BQUUsU0FBUyxVQUFVLFdBQVcsU0FBUyxrQkFBa0IsU0FBUztBQUFBLEVBQ3RFO0FBRU8sV0FBUyxlQUFlLEdBQVUsVUFBa0M7QUF2SDNFO0FBd0hFLFVBQU0sVUFBVSxFQUFFLFNBQVMsV0FBVyxDQUFDLEVBQUU7QUFDekMsVUFBTSxLQUFLLFNBQVM7QUFDcEIsVUFBTSxXQUFXLG1CQUFtQixJQUFJLEVBQUU7QUFDMUMsUUFBSSxTQUFTO0FBQ1gsWUFBTSxhQUFZLE9BQUUsU0FBUyxjQUFYLFlBQXdCO0FBQzFDLFVBQUksQ0FBQyxVQUFVO0FBQ2IsY0FBTSxhQUFhLG9CQUFJLElBQUk7QUFBQSxVQUN6QixDQUFDLFlBQVksR0FBRztBQUFBLFVBQ2hCLENBQUMsUUFBUSxPQUFPO0FBQUEsVUFDaEIsQ0FBQyxjQUFjLFNBQVM7QUFBQSxRQUMxQixDQUFDO0FBQ0QsY0FBTSxxQkFBcUIsb0JBQUksSUFBMkI7QUFDMUQsbUJBQVcsQ0FBQyxNQUFNLEtBQUssS0FBSyxZQUFZO0FBQ3RDLDZCQUFtQixJQUFJLE1BQU0sR0FBRyxhQUFhLElBQUksQ0FBQztBQUNsRCxhQUFHLGFBQWEsTUFBTSxLQUFLO0FBQUEsUUFDN0I7QUFDQSwyQkFBbUIsSUFBSSxJQUFJLEVBQUUsb0JBQW9CLFVBQVUsQ0FBQztBQUFBLE1BQzlELFdBQVcsU0FBUyxjQUFjLFdBQVc7QUFDM0MsV0FBRyxhQUFhLGNBQWMsU0FBUztBQUN2QyxpQkFBUyxZQUFZO0FBQUEsTUFDdkI7QUFBQSxJQUNGLFdBQVcsVUFBVTtBQUNuQixpQkFBVyxDQUFDLE1BQU0sS0FBSyxLQUFLLFNBQVMsb0JBQW9CO0FBQ3ZELFlBQUksVUFBVSxLQUFNLElBQUcsZ0JBQWdCLElBQUk7QUFBQSxZQUN0QyxJQUFHLGFBQWEsTUFBTSxLQUFLO0FBQUEsTUFDbEM7QUFDQSx5QkFBbUIsT0FBTyxFQUFFO0FBQUEsSUFDOUI7QUFDQSxRQUFJLENBQUMsV0FBVyxDQUFDLFNBQVU7QUFFM0IsVUFBTSxXQUFVLGNBQVMsY0FBVCxtQkFBb0IsaUJBQWlCO0FBQ3JELHVDQUFTLFFBQVEsQ0FBQyxPQUFPLFVBQVU7QUF2SnJDLFVBQUFDO0FBd0pJLFlBQU0sVUFBVTtBQUFBLFFBQ2Q7QUFBQSxRQUNBLFdBQ0UsQ0FBQyxDQUFDLEVBQUUsVUFBVSxXQUNkLGFBQVlBLE1BQUEsRUFBRSxVQUFVLFFBQVEsbUJBQXBCLE9BQUFBLE1BQXNDLFFBQVEsSUFBSTtBQUFBLE1BQ2xFO0FBQ0EsWUFBTSxVQUFVLE9BQU8sb0JBQW9CLEVBQUUsU0FBUyxPQUFPO0FBQUEsSUFDL0Q7QUFBQSxFQUNGO0FBRUEsV0FBUyxjQUFjLEdBQWtCO0FBQ3ZDLFVBQU0sTUFBTSxFQUFFLFNBQVM7QUFDdkIsUUFBSSxNQUFNLEdBQUcsR0FBRztBQUNkLFlBQU0sQ0FBQyxNQUFNLElBQUksSUFBSSxRQUFRLEdBQUc7QUFDaEMsVUFBSSxRQUFRLEtBQUssT0FBTyxFQUFFLFdBQVcsU0FBUyxRQUFRLEtBQUssT0FBTyxFQUFFLFdBQVc7QUFDN0UsZUFBTztBQUFBLElBQ1gsV0FDRSxPQUNBLEVBQUUsTUFBTSxNQUFNLFNBQVMsSUFBSSxJQUFJLEtBQy9CLFlBQVksR0FBRyxJQUFJLEtBQUssRUFBRTtBQUFBLE1BQ3hCLENBQUMsV0FBVyxDQUFDLE1BQU0sT0FBTyxNQUFNLEtBQUssT0FBTyxPQUFPLFNBQVMsSUFBSTtBQUFBLElBQ2xFO0FBRUEsYUFBTztBQUNULE1BQUUsU0FBUyxVQUFVLFFBQVE7QUFBQSxNQUMzQixLQUFLLE1BQU0sRUFBRSxXQUFXLFFBQVEsQ0FBQztBQUFBLE1BQ2pDLEtBQUssTUFBTSxFQUFFLFdBQVcsUUFBUSxDQUFDO0FBQUEsSUFDbkMsQ0FBQztBQUNELFdBQU8sRUFBRSxTQUFTO0FBQUEsRUFDcEI7QUFFQSxXQUFTLFVBQVUsR0FBVSxLQUFxQjtBQUNoRCxVQUFNLENBQUMsTUFBTSxJQUFJLElBQUksUUFBUSxHQUFHO0FBQ2hDLFdBQU8sU0FBUyxFQUFFLFdBQVcsSUFDekIsQ0FBQyxFQUFFLFdBQVcsUUFBUSxJQUFJLE1BQU0sSUFBSSxJQUNwQyxDQUFDLE1BQU0sRUFBRSxXQUFXLFFBQVEsSUFBSSxJQUFJO0FBQUEsRUFDMUM7QUFFQSxXQUFTLFVBQVUsR0FBVSxDQUFDLEdBQUcsQ0FBQyxHQUFtQjtBQUNuRCxXQUFPO0FBQUEsTUFDTCxTQUFTLEVBQUUsV0FBVyxJQUFJLENBQUMsRUFBRSxXQUFXLFFBQVEsSUFBSSxHQUFHLENBQUMsSUFBSSxDQUFDLEdBQUcsRUFBRSxXQUFXLFFBQVEsSUFBSSxDQUFDO0FBQUEsSUFDNUY7QUFBQSxFQUNGO0FBRUEsV0FBUyxPQUFPLE1BQXVCO0FBQ3JDLFdBQU8sQ0FBQyxLQUFLLE9BQU8sS0FBSyxRQUFRLEdBQUcsS0FBSyxNQUFNLEtBQUssU0FBUyxDQUFDO0FBQUEsRUFDaEU7QUFFQSxXQUFTLFlBQVksR0FBVSxPQUEyQjtBQXhNMUQ7QUF5TUUsVUFBTSxRQUFPLE9BQUUsSUFBSSxTQUFTLFVBQWYsbUJBQXVCLFVBQVUsRUFBRSxjQUFjLFdBQVc7QUFDekUsUUFBSSxDQUFDLFFBQVEsaUJBQWlCLElBQUksRUFBRSxlQUFlLFNBQVUsUUFBTyxDQUFDO0FBQ3JFLFVBQU0sVUFBb0IsQ0FBQztBQUMzQixlQUFXLENBQUMsTUFBTSxNQUFNLEtBQUssRUFBRSxJQUFJLE9BQU8sTUFBTSxZQUFZLEdBQUc7QUFDN0QsWUFBTSxRQUFRLGVBQWUsSUFBSTtBQUVqQyxVQUFJLE1BQU0sVUFBVSxTQUFTLE9BQU8sUUFBUSxLQUFLLE9BQU8sU0FBUztBQUMvRCxnQkFBUSxLQUFLLEVBQUUsUUFBUSxPQUFPLFFBQVEsT0FBTyxNQUFNLEVBQUUsQ0FBQztBQUFBLElBQzFEO0FBQ0EsV0FBTztBQUFBLEVBQ1Q7QUFFQSxXQUFTLFFBQVEsU0FBbUIsUUFBb0M7QUFDdEUsV0FBTyxRQUFRO0FBQUEsTUFDYixDQUFDLE1BQU0sV0FDTCxDQUFDLFFBQVEsV0FBVyxPQUFPLFFBQVEsTUFBTSxJQUFJLFdBQVcsS0FBSyxRQUFRLE1BQU0sSUFBSSxTQUFTO0FBQUEsTUFDMUY7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFdBQVMsT0FBTyxNQUFlLFFBQWlCLENBQUMsSUFBSSxFQUFFLEdBQW9CO0FBQ3pFLFdBQU8sS0FBSyxJQUNSLEtBQUssU0FBUyxPQUFPLE9BQU8sSUFDNUIsS0FBSyxJQUNILEtBQUssUUFBUSxPQUFPLFFBQVEsSUFDNUIsS0FBSyxJQUNILEtBQUssVUFBVSxPQUFPLE1BQU0sSUFDNUIsS0FBSyxPQUFPLE9BQU8sU0FBUztBQUFBLEVBQ3RDO0FBRUEsV0FBUyxXQUFXLEdBQVUsUUFBZ0IsV0FBeUI7QUF2T3ZFO0FBd09FLFVBQU0sU0FBUyxFQUFFLElBQUksT0FBTyxNQUFNLE9BQU87QUFDekMsUUFBSSxDQUFDLFVBQVUsQ0FBQyxPQUFPLFNBQVMsQ0FBQyxPQUFPLE9BQVE7QUFDaEQsUUFBSSxNQUFNLE1BQU0sR0FBRztBQUNqQixZQUFNLENBQUMsR0FBRyxDQUFDLElBQUksVUFBVSxHQUFHLE1BQU07QUFDbEMsWUFBTSxPQUFlLENBQUMsSUFBSSxVQUFVLENBQUMsR0FBRyxJQUFJLFVBQVUsQ0FBQyxDQUFDO0FBQ3hELFVBQ0UsS0FBSyxDQUFDLEtBQUssS0FDWCxLQUFLLENBQUMsSUFBSSxFQUFFLFdBQVcsU0FDdkIsS0FBSyxDQUFDLEtBQUssS0FDWCxLQUFLLENBQUMsSUFBSSxFQUFFLFdBQVcsT0FDdkI7QUFDQSxVQUFFLFNBQVMsVUFBVSxVQUFVLEdBQUcsSUFBSTtBQUN0QztBQUFBLE1BQ0Y7QUFDQSxZQUFNLFVBQW9CLENBQUM7QUFDM0IsaUJBQVcsQ0FBQyxNQUFNLElBQUksS0FBSyxFQUFFLElBQUksT0FBTyxNQUFNLE9BQU8sR0FBRztBQUN0RCxZQUFJLE9BQU8sTUFBTSxRQUFRLFNBQVM7QUFDaEMsa0JBQVE7QUFBQSxZQUNOLEdBQUcsWUFBWSxHQUFHLFNBQVMsV0FBVyxFQUFFLGNBQWMsU0FBUyxFQUFFLFdBQVcsQ0FBQztBQUFBLFVBQy9FO0FBQUEsTUFDSjtBQUNBLFlBQU0sU0FBUyxvQkFBb0IsUUFBUSxTQUFTLEVBQUUsV0FBVyxHQUFHLEVBQUUsWUFBWSxNQUFNO0FBQ3hGLFFBQUUsU0FBUyxXQUFVLG1CQUFRLFNBQVMsTUFBTSxNQUF2QixtQkFBMEIsV0FBMUIsWUFBb0M7QUFBQSxJQUMzRCxPQUFPO0FBQ0wsWUFBTSxPQUFPLEVBQUUsSUFBSSxPQUFPLE1BQU0sWUFBWSxFQUFFLElBQUksWUFBWSxNQUFNLENBQUM7QUFDckUsVUFBSSxDQUFDLFFBQVEsQ0FBQyxLQUFLLFNBQVMsQ0FBQyxLQUFLLFFBQVE7QUFDeEMsVUFBRSxTQUFTLFVBQVU7QUFDckIsc0JBQWMsQ0FBQztBQUNmO0FBQUEsTUFDRjtBQUNBLFlBQU0sU0FBUyxPQUFPLElBQUk7QUFDMUIsWUFBTSxDQUFDLElBQUksRUFBRSxJQUFJO0FBQ2pCLFlBQU0sVUFBVSxZQUFZLEdBQUcsT0FBTyxLQUFLLEVBQUUsT0FBTyxDQUFDLFdBQVc7QUFDOUQsY0FBTSxJQUFJLE9BQU8sT0FBTyxDQUFDLElBQUksT0FBTyxDQUFDO0FBQ3JDLGNBQU0sSUFBSSxPQUFPLE9BQU8sQ0FBQyxJQUFJLE9BQU8sQ0FBQztBQUNyQyxjQUFNLFVBQVUsSUFBSSxLQUFLLElBQUk7QUFDN0IsY0FBTSxXQUFXLEtBQUssSUFBSSxJQUFJLEtBQUssSUFBSSxFQUFFO0FBQ3pDLGVBQU8sVUFBVSxLQUFLLFlBQVksVUFBVTtBQUFBLE1BQzlDLENBQUM7QUFFRCxVQUNHLEtBQUssS0FBSyxPQUFPLENBQUMsSUFBSSxPQUFPLFFBQzdCLEtBQUssS0FBSyxPQUFPLENBQUMsSUFBSSxPQUFPLFNBQzdCLEtBQUssS0FBSyxPQUFPLENBQUMsSUFBSSxPQUFPLE9BQzdCLEtBQUssS0FBSyxPQUFPLENBQUMsSUFBSSxPQUFPLFFBQzlCO0FBQ0EsY0FBTSxJQUFJLEtBQUs7QUFBQSxVQUNiO0FBQUEsVUFDQSxLQUFLO0FBQUEsWUFDSCxFQUFFLFdBQVcsUUFBUTtBQUFBLFlBQ3JCLEtBQUssT0FBUSxPQUFPLENBQUMsSUFBSSxPQUFPLFFBQVEsT0FBTyxRQUFTLEVBQUUsV0FBVyxLQUFLO0FBQUEsVUFDNUU7QUFBQSxRQUNGO0FBQ0EsY0FBTSxJQUFJLEtBQUs7QUFBQSxVQUNiO0FBQUEsVUFDQSxLQUFLO0FBQUEsWUFDSCxFQUFFLFdBQVcsUUFBUTtBQUFBLFlBQ3JCLEtBQUssT0FBUSxPQUFPLENBQUMsSUFBSSxPQUFPLE9BQU8sT0FBTyxTQUFVLEVBQUUsV0FBVyxLQUFLO0FBQUEsVUFDNUU7QUFBQSxRQUNGO0FBQ0EsY0FBTSxNQUFNLFVBQVUsR0FBRyxDQUFDLEdBQUcsQ0FBQyxDQUFDO0FBQy9CLGdCQUFRLEtBQUs7QUFBQSxVQUNYLFFBQVE7QUFBQSxVQUNSLFFBQVEsb0JBQW9CLEtBQUssU0FBUyxFQUFFLFdBQVcsR0FBRyxFQUFFLFlBQVksTUFBTTtBQUFBLFFBQ2hGLENBQUM7QUFBQSxNQUNIO0FBQ0EsUUFBRSxTQUFTLFdBQVUsbUJBQVEsU0FBUyxNQUFNLE1BQXZCLG1CQUEwQixXQUExQixZQUFvQztBQUFBLElBQzNEO0FBQUEsRUFDRjtBQUVBLFdBQVMsU0FBUyxHQUFVLFFBQXNCO0FBQ2hELElBQU0sYUFBYSxDQUFDO0FBQ3BCLElBQU0sYUFBYSxDQUFDO0FBRXBCLFVBQU0sY0FBYyxNQUFNLE1BQU0sSUFDNUIsRUFBRSxhQUFhLFNBQ2YsQ0FBQyxDQUFDLEVBQUUsaUJBQWlCLFVBQVUsRUFBRSxlQUFlLE1BQU07QUFDMUQsUUFBSSxDQUFDLE1BQU0sTUFBTSxHQUFHO0FBQ2xCLFVBQUksRUFBRSxXQUFXLGVBQWU7QUFDOUIsdUJBQWUsR0FBRyxNQUFNO0FBQ3hCLFFBQU0sU0FBUyxDQUFDO0FBQ2hCLHlCQUFpQixFQUFFLE9BQU8sTUFBTTtBQUFBLE1BQ2xDLE1BQU8sQ0FBTSxZQUFZLEdBQUcsUUFBUSxPQUFPLElBQUk7QUFBQSxJQUNqRCxXQUFXLEVBQUUsV0FBVyxjQUFlLENBQU0sWUFBWSxHQUFHLE1BQU07QUFBQSxhQUVoRSxFQUFFLEVBQUUsWUFBa0Isb0JBQW9CLEdBQUcsRUFBRSxVQUFVLE1BQU0sTUFDL0QsRUFBRSxFQUFFLGlCQUF1QixvQkFBb0IsR0FBRyxFQUFFLGVBQWUsTUFBTSxJQUN6RTtBQUVBLFdBQUssQ0FBQyxVQUFnQixhQUFhLE9BQU8sUUFBUSxRQUFXLENBQUMsTUFBTSxVQUFVLEtBQUssR0FBRyxDQUFDO0FBQUEsSUFDekY7QUFHQSxRQUFJLGVBQWUsRUFBRSxVQUFVLFNBQVM7QUFDdEMsVUFBSSxNQUFNLE1BQU0sS0FBSyxFQUFFLGFBQWEsUUFBUTtBQUMxQyx5QkFBaUIsRUFBRSxPQUFPLFVBQVUsTUFBTTtBQUMxQyxRQUFNLFNBQVMsQ0FBQztBQUFBLE1BQ2xCLFdBQVcsQ0FBQyxNQUFNLE1BQU0sS0FBSyxFQUFFLGlCQUFpQixVQUFVLEVBQUUsZUFBZSxNQUFNLEdBQUc7QUFDbEYseUJBQWlCLEVBQUUsT0FBTyxlQUFlLE1BQU07QUFDL0MsUUFBTSxTQUFTLENBQUM7QUFBQSxNQUNsQjtBQUFBLElBQ0Y7QUFBQSxFQUNGOzs7QUMzVE8sV0FBUyxZQUFZLEdBQWdCO0FBQzFDLE1BQUUsSUFBSSxPQUFPLE1BQU0sT0FBTyxNQUFNO0FBQ2hDLE1BQUUsSUFBSSxPQUFPLE1BQU0sT0FBTyxNQUFNO0FBQ2hDLE1BQUUsSUFBSSxPQUFPLE1BQU0sWUFBWSxNQUFNO0FBQUEsRUFDdkM7QUFFTyxXQUFTLGNBQWMsR0FBZ0I7QUFDNUMsZ0JBQVksQ0FBQztBQUNiLFFBQUksV0FBVyxFQUFFLFNBQVMsT0FBTyxPQUFPLEVBQUUsU0FBUyxVQUFVLENBQUMsRUFBRyxHQUFFLElBQUksYUFBYTtBQUFBLEVBQ3RGO0FBRUEsV0FBUyxTQUFTLEdBQXNCO0FBQ3RDLFdBQU8sTUFBTSxjQUFjLENBQUM7QUFBQSxFQUM5QjtBQUVPLFdBQVMsVUFBVSxHQUFVLFVBQXVDO0FBQ3pFLGtCQUFjLEdBQUcsU0FBUyxLQUFLO0FBQy9CLFVBQU0sVUFBdUIsQ0FBQztBQUU5QixRQUFJLENBQUMsRUFBRSxVQUFVO0FBQ2YsWUFBTSxXQUFXLFNBQVM7QUFDMUIsWUFBTSxjQUFjLFNBQVM7QUFHN0IsWUFBTSxVQUFVLGdCQUFnQixDQUFDO0FBQ2pDLGlCQUFXLE1BQU0sQ0FBQyxjQUFjLFdBQVc7QUFDekMsZ0JBQVEsS0FBSyxXQUFXLFVBQVUsSUFBSSxTQUFTLEVBQUUsU0FBUyxNQUFNLENBQUMsQ0FBQztBQUNwRSxjQUFRO0FBQUEsUUFDTixXQUFXLFVBQVUsZUFBZSxDQUFDLE1BQU07QUFDekMsY0FBSSxFQUFFLHNCQUFzQixFQUFFLFNBQVMsUUFBUyxHQUFFLGVBQWU7QUFBQSxRQUNuRSxDQUFDO0FBQUEsTUFDSDtBQUVBLFVBQUksYUFBYTtBQUNmLGNBQU0saUJBQWlCLENBQUMsTUFBcUIsUUFBUSxHQUFHLENBQUM7QUFDekQsZ0JBQVEsS0FBSyxXQUFXLGFBQWEsU0FBUyxjQUErQixDQUFDO0FBQzlFLGdCQUFRO0FBQUEsVUFDTixXQUFXLGFBQWEsZUFBZSxDQUFDLE1BQU07QUFDNUMsZ0JBQUksRUFBRSxtQkFBb0IsR0FBRSxlQUFlO0FBQUEsVUFDN0MsQ0FBQztBQUFBLFFBQ0g7QUFBQSxNQUNGO0FBRUEsY0FBUSxLQUFLLGFBQWEsR0FBRyxTQUFTLEtBQUssQ0FBQztBQUFBLElBQzlDO0FBRUEsV0FBTyxNQUFNO0FBQ1gsY0FBUSxRQUFRLENBQUMsTUFBTTtBQUNyQixVQUFFO0FBQUEsTUFDSixDQUFDO0FBQUEsSUFDSDtBQUFBLEVBQ0Y7QUFFTyxXQUFTLFNBQVMsR0FBVSxRQUFnQztBQUNqRSxrQkFBYyxHQUFHLE1BQU07QUFDdkIsVUFBTSxVQUF1QixDQUFDO0FBRTlCLFFBQUksQ0FBQyxFQUFFLFVBQVU7QUFDZixZQUFNLFVBQVUsa0JBQWtCLENBQUM7QUFDbkMsaUJBQVcsTUFBTSxDQUFDLGFBQWEsWUFBWTtBQUN6QyxnQkFBUSxLQUFLLFdBQVcsUUFBUSxJQUFJLFNBQVMsRUFBRSxTQUFTLE1BQU0sQ0FBQyxDQUFDO0FBRWxFLGNBQVE7QUFBQSxRQUNOLFdBQVcsUUFBUSxTQUFTLE1BQU07QUFDaEMsY0FBSSxFQUFFLFVBQVUsU0FBUztBQUN2QixxQkFBUyxDQUFDO0FBQ1YsY0FBRSxJQUFJLE9BQU87QUFBQSxVQUNmO0FBQUEsUUFDRixDQUFDO0FBQUEsUUFDRCxXQUFXLFFBQVEsZUFBZSxDQUFDLE1BQU07QUFDdkMsY0FBSSxFQUFFLHNCQUFzQixFQUFFLFNBQVMsUUFBUyxHQUFFLGVBQWU7QUFBQSxRQUNuRSxDQUFDO0FBQUEsTUFDSDtBQUVBLGNBQVEsS0FBSyxXQUFXLFFBQVEsYUFBYSxNQUFNLFdBQVcsQ0FBQyxHQUFHLEVBQUUsU0FBUyxLQUFLLENBQUMsQ0FBQztBQUFBLElBQ3RGO0FBRUEsV0FBTyxNQUFNO0FBQ1gsY0FBUSxRQUFRLENBQUMsTUFBTTtBQUNyQixVQUFFO0FBQUEsTUFDSixDQUFDO0FBQUEsSUFDSDtBQUFBLEVBQ0Y7QUFFQSxXQUFTLGNBQWMsR0FBVSxJQUF1QjtBQUN0RCxRQUFJLG9CQUFvQixRQUFRO0FBQzlCLFVBQUksQ0FBQyxFQUFFLElBQUksZUFBZ0IsR0FBRSxJQUFJLGlCQUFpQixJQUFJLGVBQWUsU0FBUyxDQUFDLENBQUM7QUFDaEYsUUFBRSxJQUFJLGVBQWUsUUFBUSxFQUFFO0FBQUEsSUFDakM7QUFBQSxFQUNGO0FBR08sV0FBUyxhQUFhLEdBQXFCO0FBQ2hELFVBQU0sVUFBdUIsQ0FBQztBQUM5QixZQUFRLEtBQUssTUFBRztBQWpIbEI7QUFpSHFCLHFCQUFFLElBQUksbUJBQU4sbUJBQXNCO0FBQUEsS0FBWTtBQUlyRCxZQUFRLEtBQUssV0FBVyxTQUFTLE1BQU0sc0JBQXNCLFNBQVMsQ0FBQyxDQUFDLENBQUM7QUFFekUsUUFBSSxDQUFDLEVBQUUsVUFBVTtBQUNmLFlBQU0sU0FBUyxXQUFXLEdBQVFDLE9BQVcsSUFBSTtBQUNqRCxZQUFNLFFBQVEsV0FBVyxHQUFRQyxNQUFVLEdBQUc7QUFDOUMsWUFBTSxXQUFXLFdBQVcsR0FBUUMsU0FBYSxNQUFNO0FBRXZELGlCQUFXLE1BQU0sQ0FBQyxhQUFhLFdBQVc7QUFDeEMsZ0JBQVEsS0FBSyxXQUFXLFVBQVUsSUFBSSxNQUF1QixDQUFDO0FBQ2hFLGlCQUFXLE1BQU0sQ0FBQyxZQUFZLFNBQVM7QUFDckMsZ0JBQVEsS0FBSyxXQUFXLFVBQVUsSUFBSSxLQUFzQixDQUFDO0FBQy9ELGNBQVEsS0FBSyxXQUFXLFVBQVUsZUFBZSxRQUF5QixDQUFDO0FBRTNFLGNBQVE7QUFBQSxRQUNOLFdBQVcsVUFBVSxVQUFVLE1BQU0sWUFBWSxDQUFDLEdBQUcsRUFBRSxTQUFTLE1BQU0sU0FBUyxLQUFLLENBQUM7QUFBQSxNQUN2RjtBQUNBLGNBQVEsS0FBSyxXQUFXLFFBQVEsVUFBVSxNQUFNLFlBQVksQ0FBQyxHQUFHLEVBQUUsU0FBUyxLQUFLLENBQUMsQ0FBQztBQUFBLElBQ3BGO0FBRUEsV0FBTyxNQUNMLFFBQVEsUUFBUSxDQUFDLE1BQU07QUFDckIsUUFBRTtBQUFBLElBQ0osQ0FBQztBQUFBLEVBQ0w7QUFFQSxXQUFTLFdBQ1AsSUFDQSxXQUNBLFVBQ0EsU0FDVztBQUNYLE9BQUcsaUJBQWlCLFdBQVcsVUFBVSxPQUFPO0FBQ2hELFdBQU8sTUFBTSxHQUFHLG9CQUFvQixXQUFXLFVBQVUsT0FBTztBQUFBLEVBQ2xFO0FBSUEsV0FBUyxnQkFBZ0IsR0FBcUI7QUFDNUMsV0FBTyxDQUFDLE1BQU07QUFDWixrQkFBWSxDQUFDO0FBQ2IsVUFBSSxFQUFFLFVBQVUsUUFBUyxDQUFLQSxRQUFPLENBQUM7QUFBQSxlQUM3QixFQUFFLFNBQVMsUUFBUyxDQUFLLE9BQU8sQ0FBQztBQUFBLGVBQ2pDLEVBQUUsWUFBWSxjQUFjLENBQUMsS0FBSyxFQUFFLFNBQVMsUUFBUTtBQUM1RCxZQUFJLEVBQUUsU0FBUyxRQUFTLENBQUssTUFBTSxHQUFHLENBQUM7QUFBQSxNQUN6QyxXQUFXLENBQUMsRUFBRSxZQUFZLENBQU0sY0FBYyxDQUFDLEVBQUcsQ0FBS0MsT0FBTSxHQUFHLENBQUM7QUFBQSxJQUNuRTtBQUFBLEVBQ0Y7QUFFQSxXQUFTLFdBQVcsR0FBVSxVQUEwQixVQUFxQztBQUMzRixXQUFPLENBQUMsTUFBTTtBQUNaLFVBQUksRUFBRSxTQUFTLFNBQVM7QUFDdEIsWUFBSSxFQUFFLFNBQVMsUUFBUyxVQUFTLEdBQUcsQ0FBQztBQUFBLE1BQ3ZDLFdBQVcsQ0FBQyxFQUFFLFNBQVUsVUFBUyxHQUFHLENBQUM7QUFBQSxJQUN2QztBQUFBLEVBQ0Y7QUFFQSxXQUFTLGtCQUFrQixHQUFxQjtBQUM5QyxXQUFPLENBQUMsTUFBTTtBQUNaLFVBQUksRUFBRSxVQUFVLFFBQVM7QUFFekIsa0JBQVksQ0FBQztBQUNiLFlBQU0sTUFBTSxjQUFjLENBQUM7QUFDM0IsWUFBTSxRQUFRLE9BQU8scUJBQXFCLEtBQUssRUFBRSxNQUFNLE9BQU8sRUFBRSxJQUFJLE9BQU8sTUFBTSxZQUFZLENBQUM7QUFFOUYsVUFBSSxPQUFPO0FBQ1QsWUFBSSxFQUFFLFVBQVUsUUFBUyxDQUFLRCxRQUFPLENBQUM7QUFBQSxpQkFDN0IsRUFBRSxTQUFTLFFBQVMsQ0FBSyxPQUFPLENBQUM7QUFBQSxpQkFDakMsZUFBZSxDQUFDLEdBQUc7QUFDMUIsY0FBSSxFQUFFLFNBQVMsU0FBUztBQUN0QixnQkFBSSxFQUFFLGVBQWUsTUFBTyxHQUFFLGVBQWU7QUFDN0MsWUFBSyxhQUFhLEdBQUcsS0FBSztBQUFBLFVBQzVCO0FBQUEsUUFDRixXQUFXLEVBQUUsWUFBWSxjQUFjLENBQUMsS0FBSyxFQUFFLFNBQVMsUUFBUTtBQUM5RCxjQUFJLEVBQUUsU0FBUyxRQUFTLENBQUssY0FBYyxHQUFHLE9BQU8sQ0FBQztBQUFBLFFBQ3hELFdBQVcsQ0FBQyxFQUFFLFlBQVksQ0FBTSxjQUFjLENBQUMsR0FBRztBQUNoRCxVQUFLLGFBQWEsR0FBRyxPQUFPLENBQUM7QUFBQSxRQUMvQjtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQUEsRUFDRjtBQUVBLFdBQVMsUUFBUSxHQUFVLEdBQXdCO0FBQ2pELE1BQUUsZ0JBQWdCO0FBRWxCLFVBQU0sU0FBUyxFQUFFO0FBQ2pCO0FBQUEsTUFDRTtBQUFBLE1BQ0EsVUFBVSxZQUFZLE1BQU0sSUFBSSxFQUFFLE9BQU8sT0FBTyxTQUFTLE1BQU0sT0FBTyxPQUFPLElBQUk7QUFBQSxJQUNuRjtBQUFBLEVBQ0Y7OztBQ3pMTyxXQUFTRSxRQUFPLEdBQVUsVUFBa0M7QUFyQm5FO0FBc0JFLFVBQU0sVUFBbUIsU0FBUyxFQUFFLFdBQVc7QUFDL0MsVUFBTSxZQUFZLEVBQUUsa0JBQWtCLE1BQU07QUFDNUMsVUFBTSxpQkFBaUIsa0JBQWtCLEVBQUUsVUFBVTtBQUNyRCxVQUFNLFlBQXlCLFNBQVM7QUFDeEMsVUFBTSxXQUF3QixTQUFTO0FBQ3ZDLFVBQU0sWUFBc0MsU0FBUztBQUNyRCxVQUFNLGVBQXdDLFNBQVM7QUFDdkQsVUFBTSxjQUF1QyxTQUFTO0FBQ3RELFVBQU0sU0FBb0IsRUFBRTtBQUM1QixVQUFNLFVBQW1DLEVBQUUsVUFBVTtBQUNyRCxVQUFNLFFBQXFCLFVBQVUsUUFBUSxLQUFLLFFBQVEsb0JBQUksSUFBSTtBQUNsRSxVQUFNLFVBQXVCLFVBQVUsUUFBUSxLQUFLLFVBQVUsb0JBQUksSUFBSTtBQUN0RSxVQUFNLGFBQTZCLFVBQVUsUUFBUSxLQUFLLGFBQWEsb0JBQUksSUFBSTtBQUMvRSxVQUFNLFVBQW1DLEVBQUUsVUFBVTtBQUNyRCxVQUFNLGVBQWlDLE9BQUUsVUFBVSxZQUFaLG1CQUFxQixXQUFVLEVBQUUsV0FBVztBQUVuRixzQkFBa0IsR0FBRyxRQUFRO0FBRTdCLFVBQU0sVUFBeUIscUJBQXFCLENBQUM7QUFDckQsVUFBTSxhQUFhLG9CQUFJLElBQVk7QUFDbkMsVUFBTSxjQUFjLG9CQUFJLElBQWtDO0FBRzFELFFBQUksQ0FBQyxZQUFXLHVDQUFXLGFBQVk7QUFDckMsZ0JBQVUsYUFBYTtBQUN2QixpQkFBVyxXQUFXLEtBQUs7QUFDM0IsVUFBSSxhQUFjLFlBQVcsY0FBYyxLQUFLO0FBQUEsSUFDbEQ7QUFFQSxRQUFJO0FBQ0osUUFBSTtBQUNKLFFBQUk7QUFDSixRQUFJO0FBQ0osUUFBSUM7QUFDSixRQUFJO0FBQ0osUUFBSTtBQUNKLFFBQUk7QUFDSixRQUFJO0FBR0osU0FBSyxTQUFTO0FBQ2QsV0FBTyxJQUFJO0FBQ1QsVUFBSSxZQUFZLEVBQUUsR0FBRztBQUNuQixZQUFJLEdBQUc7QUFDUCxxQkFBYSxPQUFPLElBQUksQ0FBQztBQUN6QixRQUFBQSxRQUFPLE1BQU0sSUFBSSxDQUFDO0FBQ2xCLGlCQUFTLFFBQVEsSUFBSSxDQUFDO0FBQ3RCLGVBQU8sV0FBVyxJQUFJLENBQUM7QUFDdkIsc0JBQWMsWUFBWSxFQUFFLE9BQU8sR0FBRyxTQUFTLE1BQU0sR0FBRyxPQUFPLENBQUM7QUFHaEUsY0FDSSxtQ0FBUyxjQUFXLGFBQVEsY0FBUixtQkFBbUIsVUFBUyxLQUFPLGNBQWMsZUFBZSxNQUN0RixDQUFDLEdBQUcsU0FDSjtBQUNBLGFBQUcsVUFBVTtBQUNiLGFBQUcsVUFBVSxJQUFJLE9BQU87QUFBQSxRQUMxQixXQUNFLEdBQUcsWUFDRixDQUFDLGFBQVcsYUFBUSxjQUFSLG1CQUFtQixVQUFTLE9BQ3hDLENBQUMsY0FBYyxlQUFlLElBQy9CO0FBQ0EsYUFBRyxVQUFVO0FBQ2IsYUFBRyxVQUFVLE9BQU8sT0FBTztBQUMzQixxQkFBVyxJQUFJLElBQUk7QUFBQSxRQUNyQjtBQUNBLFlBQUksR0FBRyxRQUFTLFlBQVcsSUFBSSxFQUFFLFVBQVUsYUFBYSxlQUFlLENBQUM7QUFFeEUsWUFBSSxDQUFDLFVBQVUsR0FBRyxVQUFVO0FBQzFCLGFBQUcsV0FBVztBQUNkLGFBQUcsVUFBVSxPQUFPLFFBQVE7QUFBQSxRQUM5QjtBQUVBLFlBQUksWUFBWTtBQUdkLGNBQ0VBLFNBQ0EsR0FBRyxnQkFDRixnQkFBZ0IsWUFBWSxVQUFVLEtBQU0sUUFBUSxnQkFBZ0IsWUFBWSxJQUFJLElBQ3JGO0FBQ0Esa0JBQU0sTUFBTSxRQUFRLENBQUM7QUFDckIsZ0JBQUksQ0FBQyxLQUFLQSxNQUFLLENBQUM7QUFDaEIsZ0JBQUksQ0FBQyxLQUFLQSxNQUFLLENBQUM7QUFDaEIseUJBQWEsSUFBSSxlQUFlLEtBQUssT0FBTyxHQUFHLFNBQVM7QUFDeEQsZUFBRyxlQUFlLEVBQUU7QUFBQSxVQUN0QixXQUFXLEdBQUcsZUFBZSxHQUFHLGlCQUFpQixFQUFFLGlCQUFpQjtBQUNsRSxnQkFBSSxHQUFHLGFBQWE7QUFDbEIsaUJBQUcsY0FBYztBQUNqQixpQkFBRyxVQUFVLE9BQU8sTUFBTTtBQUFBLFlBQzVCO0FBQ0EseUJBQWEsSUFBSSxlQUFlLFFBQVEsQ0FBQyxHQUFHLE9BQU8sR0FBRyxTQUFTO0FBQy9ELGVBQUcsZUFBZSxFQUFFO0FBQUEsVUFDdEI7QUFFQSxjQUFJLGdCQUFnQixZQUFZLFVBQVUsTUFBTSxDQUFDLFVBQVUsQ0FBQyxHQUFHLFdBQVc7QUFDeEUsdUJBQVcsSUFBSSxDQUFDO0FBQUEsVUFDbEIsT0FFSztBQUNILGdCQUFJLFVBQVUsZ0JBQWdCLFlBQVksTUFBTSxHQUFHO0FBQ2pELGlCQUFHLFdBQVc7QUFDZCxpQkFBRyxVQUFVLElBQUksUUFBUTtBQUFBLFlBQzNCLFdBQVcsUUFBUSxnQkFBZ0IsWUFBWSxJQUFJLEdBQUc7QUFDcEQseUJBQVcsSUFBSSxDQUFDO0FBQUEsWUFDbEIsT0FBTztBQUNMLDBCQUFZLGFBQWEsYUFBYSxFQUFFO0FBQUEsWUFDMUM7QUFBQSxVQUNGO0FBQUEsUUFDRixPQUVLO0FBQ0gsc0JBQVksYUFBYSxhQUFhLEVBQUU7QUFBQSxRQUMxQztBQUFBLE1BQ0Y7QUFDQSxXQUFLLEdBQUc7QUFBQSxJQUNWO0FBR0EsUUFBSSxPQUFPLFVBQVU7QUFDckIsV0FBTyxRQUFRLGFBQWEsSUFBSSxHQUFHO0FBQ2pDLFdBQUssWUFBWSxRQUFRLElBQUksS0FBSyxLQUFLLEtBQUs7QUFDNUMsYUFBTyxLQUFLO0FBQUEsSUFDZDtBQUlBLGVBQVcsQ0FBQ0MsSUFBRyxDQUFDLEtBQUssUUFBUTtBQUMzQixZQUFNLFFBQVEsV0FBVyxJQUFJQSxFQUFDLEtBQUs7QUFDbkMsTUFBQUQsUUFBTyxNQUFNLElBQUlDLEVBQUM7QUFDbEIsVUFBSSxDQUFDLFdBQVcsSUFBSUEsRUFBQyxHQUFHO0FBQ3RCLGtCQUFVLFlBQVksSUFBSSxZQUFZLEtBQUssQ0FBQztBQUM1QyxlQUFPLG1DQUFTO0FBRWhCLFlBQUksTUFBTTtBQUVSLGVBQUssUUFBUUE7QUFDYixjQUFJLEtBQUssVUFBVTtBQUNqQixpQkFBSyxXQUFXO0FBQ2hCLGlCQUFLLFVBQVUsT0FBTyxRQUFRO0FBQUEsVUFDaEM7QUFDQSxnQkFBTSxNQUFNLFFBQVFBLEVBQUM7QUFDckIsY0FBSUQsT0FBTTtBQUNSLGlCQUFLLGNBQWM7QUFDbkIsaUJBQUssVUFBVSxJQUFJLE1BQU07QUFDekIsZ0JBQUksQ0FBQyxLQUFLQSxNQUFLLENBQUM7QUFDaEIsZ0JBQUksQ0FBQyxLQUFLQSxNQUFLLENBQUM7QUFBQSxVQUNsQjtBQUNBLHVCQUFhLE1BQU0sZUFBZSxLQUFLLE9BQU8sR0FBRyxTQUFTO0FBQzFELGVBQUssZUFBZSxFQUFFO0FBQUEsUUFDeEIsT0FFSztBQUNILGdCQUFNLFlBQVksU0FBUyxTQUFTLFlBQVksQ0FBQyxDQUFDO0FBQ2xELGdCQUFNLE1BQU0sUUFBUUMsRUFBQztBQUVyQixvQkFBVSxVQUFVLEVBQUU7QUFDdEIsb0JBQVUsU0FBUyxFQUFFO0FBQ3JCLG9CQUFVLFFBQVFBO0FBQ2xCLGNBQUlELE9BQU07QUFDUixzQkFBVSxjQUFjO0FBQ3hCLGdCQUFJLENBQUMsS0FBS0EsTUFBSyxDQUFDO0FBQ2hCLGdCQUFJLENBQUMsS0FBS0EsTUFBSyxDQUFDO0FBQUEsVUFDbEI7QUFDQSx1QkFBYSxXQUFXLGVBQWUsS0FBSyxPQUFPLEdBQUcsU0FBUztBQUMvRCxvQkFBVSxlQUFlLEVBQUU7QUFFM0IsbUJBQVMsWUFBWSxTQUFTO0FBQUEsUUFDaEM7QUFBQSxNQUNGO0FBQUEsSUFDRjtBQUVBLGVBQVcsU0FBUyxZQUFZLE9BQU8sR0FBRztBQUN4QyxpQkFBVyxRQUFRLE9BQU87QUFDeEIsaUJBQVMsWUFBWSxJQUFJO0FBQUEsTUFDM0I7QUFBQSxJQUNGO0FBRUEsUUFBSSxZQUFhLGlCQUFnQixHQUFHLFdBQVc7QUFDL0MsbUJBQWUsR0FBRyxRQUFRO0FBQUEsRUFDNUI7QUFFQSxXQUFTLFlBQWtCLEtBQWtCLEtBQVEsT0FBZ0I7QUFDbkUsVUFBTSxNQUFNLElBQUksSUFBSSxHQUFHO0FBQ3ZCLFFBQUksSUFBSyxLQUFJLEtBQUssS0FBSztBQUFBLFFBQ2xCLEtBQUksSUFBSSxLQUFLLENBQUMsS0FBSyxDQUFDO0FBQUEsRUFDM0I7QUFFQSxXQUFTLHFCQUFxQixHQUF5QjtBQWxOdkQ7QUFtTkUsVUFBTSxVQUF5QixvQkFBSSxJQUFJO0FBQ3ZDLFFBQUksRUFBRSxTQUFTLFdBQVcsQ0FBQyxFQUFFLFlBQVksQ0FBQyxFQUFFLFVBQVUsV0FBVyxNQUFNLEVBQUUsU0FBUyxPQUFPO0FBQ3ZGO0FBQUEsUUFDRTtBQUFBLFFBQ0EsRUFBRSxTQUFTO0FBQUEsUUFDWCxrQkFBa0IsRUFBRSxTQUFTLFVBQVUsc0JBQXNCLEVBQUU7QUFBQSxNQUNqRTtBQUNGLFFBQUksRUFBRSxhQUFhLEVBQUUsVUFBVTtBQUM3QixpQkFBVyxLQUFLLEVBQUUsVUFBVyxXQUFVLFNBQVMsR0FBRyxXQUFXO0FBQ2hFLFFBQUksRUFBRSxVQUFVLEVBQUUsVUFBVTtBQUMxQixpQkFBVyxTQUFTLEVBQUUsT0FBUSxXQUFVLFNBQVMsT0FBTyxPQUFPO0FBQ2pFLFFBQUksRUFBRSxRQUFTLFdBQVUsU0FBUyxFQUFFLFNBQVMsT0FBTztBQUNwRCxRQUFJLEVBQUUsVUFBVTtBQUNkLFVBQUksRUFBRSxnQkFBZ0IsVUFBVSxFQUFFLGdCQUFnQixFQUFFO0FBQ2xELGtCQUFVLFNBQVMsRUFBRSxVQUFVLFVBQVU7QUFBQSxVQUN0QyxXQUFVLFNBQVMsRUFBRSxVQUFVLGFBQWE7QUFDakQsVUFBSSxFQUFFLFFBQVEsV0FBVztBQUN2QixjQUFNLFNBQVEsT0FBRSxRQUFRLFVBQVYsbUJBQWlCLElBQUksRUFBRTtBQUNyQyxZQUFJO0FBQ0YscUJBQVcsS0FBSyxPQUFPO0FBQ3JCLHNCQUFVLFNBQVMsR0FBRyxPQUFPLEVBQUUsT0FBTyxJQUFJLENBQUMsSUFBSSxRQUFRLEVBQUUsRUFBRTtBQUFBLFVBQzdEO0FBQUEsTUFDSjtBQUNBLFVBQUksRUFBRSxXQUFXLFdBQVc7QUFDMUIsbUJBQVcsS0FBSyxhQUFhLEdBQUcsRUFBRSxRQUFRLEdBQUc7QUFDM0Msb0JBQVUsU0FBUyxHQUFHLFdBQVcsRUFBRSxPQUFPLElBQUksQ0FBQyxJQUFJLFFBQVEsRUFBRSxFQUFFO0FBQUEsUUFDakU7QUFBQSxNQUNGO0FBQUEsSUFDRixXQUFXLEVBQUUsZUFBZTtBQUMxQixVQUFJLEVBQUUsVUFBVSxXQUFXO0FBQ3pCLGNBQU0sU0FBUSxPQUFFLFVBQVUsVUFBWixtQkFBbUIsSUFBSSxZQUFZLEVBQUUsYUFBYTtBQUNoRSxZQUFJO0FBQ0YscUJBQVcsS0FBSyxPQUFPO0FBQ3JCLHNCQUFVLFNBQVMsR0FBRyxNQUFNO0FBQUEsVUFDOUI7QUFBQSxNQUNKO0FBQ0EsVUFBSSxFQUFFLGFBQWEsV0FBVztBQUM1QixtQkFBVyxLQUFLLGFBQWEsR0FBRyxFQUFFLGFBQWEsR0FBRztBQUNoRCxvQkFBVSxTQUFTLEdBQUcsV0FBVyxFQUFFLE9BQU8sSUFBSSxDQUFDLElBQUksUUFBUSxFQUFFLEVBQUU7QUFBQSxRQUNqRTtBQUFBLE1BQ0Y7QUFBQSxJQUNGO0FBQ0EsVUFBTSxVQUFVLEVBQUUsV0FBVztBQUM3QixRQUFJLFNBQVM7QUFDWCxnQkFBVSxTQUFTLFFBQVEsTUFBTSxhQUFhO0FBQzlDLGdCQUFVLFNBQVMsUUFBUSxNQUFNLGNBQWMsUUFBUSxPQUFPLFVBQVUsRUFBRSxFQUFFO0FBQUEsSUFDOUUsV0FBVyxFQUFFLGFBQWE7QUFDeEI7QUFBQSxRQUNFO0FBQUEsUUFDQSxFQUFFLGFBQWEsUUFBUTtBQUFBLFFBQ3ZCLGNBQWMsRUFBRSxhQUFhLFFBQVEsT0FBTyxVQUFVLEVBQUU7QUFBQSxNQUMxRDtBQUVGLGVBQVcsT0FBTyxFQUFFLFNBQVMsU0FBUztBQUNwQyxnQkFBVSxTQUFTLElBQUksS0FBSyxJQUFJLFNBQVM7QUFBQSxJQUMzQztBQUVBLFdBQU87QUFBQSxFQUNUO0FBRUEsV0FBUyxVQUFVLFNBQXdCLEtBQWEsT0FBcUI7QUFDM0UsVUFBTSxVQUFVLFFBQVEsSUFBSSxHQUFHO0FBQy9CLFFBQUksUUFBUyxTQUFRLElBQUksS0FBSyxHQUFHLE9BQU8sSUFBSSxLQUFLLEVBQUU7QUFBQSxRQUM5QyxTQUFRLElBQUksS0FBSyxLQUFLO0FBQUEsRUFDN0I7QUFFQSxXQUFTLGdCQUFnQixHQUFVLGFBQWdDO0FBQ2pFLFVBQU0sTUFBTSxFQUFFLFVBQVU7QUFDeEIsVUFBTSxNQUFNLDJCQUFLO0FBQ2pCLFVBQU0sU0FBUyxNQUFNLENBQUMsSUFBSSxlQUFlLElBQUksS0FBSyxJQUFJLENBQUM7QUFDdkQsVUFBTSxPQUFPLGNBQWMsQ0FBQyxDQUFDLEtBQUssS0FBSyxNQUFNO0FBQzdDLFFBQUksRUFBRSxVQUFVLHNCQUFzQixLQUFNO0FBQzVDLE1BQUUsVUFBVSxvQkFBb0I7QUFFaEMsUUFBSSxLQUFLO0FBQ1AsWUFBTSxVQUFVLFNBQVMsRUFBRSxXQUFXO0FBQ3RDLFlBQU0sVUFBVSxRQUFRLEdBQUc7QUFDM0IsWUFBTSxRQUFRLElBQUksTUFBTTtBQUN4QixZQUFNLGtCQUFrQixTQUFTLHFCQUFxQjtBQUN0RCxZQUFNLG1CQUFtQixTQUFTLHNCQUFzQjtBQUN4RCxVQUFJLEVBQUUsZ0JBQWdCLE1BQU8sa0JBQWlCLFVBQVUsSUFBSSxVQUFVO0FBQ3RFLG1CQUFhLGlCQUFpQixrQkFBa0IsRUFBRSxVQUFVLEVBQUUsU0FBUyxPQUFPLEdBQUcsQ0FBQztBQUVsRixpQkFBVyxLQUFLLFFBQVE7QUFDdEIsY0FBTSxZQUFZLFNBQVMsU0FBUyxZQUFZLENBQUMsQ0FBQztBQUNsRCxrQkFBVSxVQUFVLEVBQUU7QUFDdEIsa0JBQVUsU0FBUyxFQUFFO0FBQ3JCLHlCQUFpQixZQUFZLFNBQVM7QUFBQSxNQUN4QztBQUVBLGtCQUFZLFlBQVk7QUFDeEIsc0JBQWdCLFlBQVksZ0JBQWdCO0FBQzVDLGtCQUFZLFlBQVksZUFBZTtBQUN2QyxpQkFBVyxhQUFhLElBQUk7QUFBQSxJQUM5QixPQUFPO0FBQ0wsaUJBQVcsYUFBYSxLQUFLO0FBQUEsSUFDL0I7QUFBQSxFQUNGO0FBRUEsV0FBUyxjQUFjLFFBQWlCLEtBQXlCLFFBQTRCO0FBQzNGLFdBQU8sQ0FBQyxRQUFRLEtBQUssT0FBTyxJQUFJLENBQUMsTUFBTSxZQUFZLENBQUMsQ0FBQyxFQUFFLEtBQUssR0FBRyxDQUFDLEVBQUUsS0FBSyxHQUFHO0FBQUEsRUFDNUU7OztBQ3RUTyxXQUFTLE9BQU8sVUFBOEI7QUFDbkQsWUFBUSxVQUFVO0FBQUEsTUFDaEIsS0FBSztBQUNILGVBQU87QUFBQSxVQUNMO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsUUFDRjtBQUFBLE1BQ0YsS0FBSztBQUNILGVBQU87QUFBQSxVQUNMO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsUUFDRjtBQUFBLE1BQ0YsS0FBSztBQUNILGVBQU8sQ0FBQyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxHQUFHO0FBQUEsTUFDeEYsS0FBSztBQUNILGVBQU8sQ0FBQyxNQUFNLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxLQUFLLEtBQUssS0FBSyxHQUFHO0FBQUEsTUFDekY7QUFDRSxlQUFPO0FBQUEsVUFDTDtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFVBQ0E7QUFBQSxVQUNBO0FBQUEsVUFDQTtBQUFBLFFBQ0Y7QUFBQSxJQUNKO0FBQUEsRUFDRjs7O0FDbERPLFdBQVMsVUFBVSxXQUF3QixHQUF5QjtBQW1CekUsVUFBTSxRQUFRLFNBQVMsVUFBVTtBQUVqQyxVQUFNLFVBQVUsY0FBYyxFQUFFLFlBQVksRUFBRSxXQUFXO0FBQ3pELFVBQU0sWUFBWSxPQUFPO0FBRXpCLFVBQU0sU0FBUyxTQUFTLFdBQVc7QUFDbkMsVUFBTSxZQUFZLE1BQU07QUFFeEIsUUFBSTtBQUNKLFFBQUk7QUFDSixRQUFJO0FBQ0osUUFBSSxDQUFDLEVBQUUsVUFBVTtBQUNmLGdCQUFVLFNBQVMsT0FBTztBQUMxQixpQkFBVyxTQUFTLEtBQUs7QUFDekIsWUFBTSxZQUFZLE9BQU87QUFFekIsa0JBQVksU0FBUyxjQUFjO0FBQ25DLGlCQUFXLFdBQVcsS0FBSztBQUMzQixZQUFNLFlBQVksU0FBUztBQUUzQixtQkFBYSxTQUFTLGdCQUFnQjtBQUN0QyxpQkFBVyxZQUFZLEtBQUs7QUFDNUIsWUFBTSxZQUFZLFVBQVU7QUFBQSxJQUM5QjtBQUVBLFFBQUk7QUFDSixRQUFJLEVBQUUsU0FBUyxTQUFTO0FBQ3RCLFlBQU0sTUFBTSxjQUFjLGlCQUFpQixLQUFLLEdBQUc7QUFBQSxRQUNqRCxPQUFPO0FBQUEsUUFDUCxTQUFTLElBQUksRUFBRSxZQUFZLENBQUMsSUFBSSxDQUFDLEtBQUssRUFBRSxZQUFZLENBQUMsSUFBSSxDQUFDLElBQUksRUFBRSxXQUFXLFFBQVEsRUFBRSxZQUFZLENBQUMsQ0FBQyxJQUNqRyxFQUFFLFdBQVcsUUFBUSxFQUFFLFlBQVksQ0FBQyxDQUN0QztBQUFBLE1BQ0YsQ0FBQztBQUNELFVBQUksWUFBWSxpQkFBaUIsTUFBTSxDQUFDO0FBQ3hDLFVBQUksWUFBWSxpQkFBaUIsR0FBRyxDQUFDO0FBRXJDLFlBQU0sWUFBWSxjQUFjLGlCQUFpQixLQUFLLEdBQUc7QUFBQSxRQUN2RCxPQUFPO0FBQUEsUUFDUCxTQUFTLE9BQU8sRUFBRSxXQUFXLFFBQVEsRUFBRSxZQUFZLENBQUMsQ0FBQyxJQUFJLEVBQUUsV0FBVyxRQUFRLEVBQUUsWUFBWSxDQUFDLENBQUM7QUFBQSxNQUNoRyxDQUFDO0FBQ0QsZ0JBQVUsWUFBWSxpQkFBaUIsR0FBRyxDQUFDO0FBRTNDLFlBQU0sYUFBYSxTQUFTLGdCQUFnQjtBQUU1QyxZQUFNLFlBQVksR0FBRztBQUNyQixZQUFNLFlBQVksU0FBUztBQUMzQixZQUFNLFlBQVksVUFBVTtBQUU1QixlQUFTO0FBQUEsUUFDUDtBQUFBLFFBQ0E7QUFBQSxRQUNBO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFFQSxRQUFJLEVBQUUsWUFBWSxTQUFTO0FBQ3pCLFlBQU0sY0FBYyxFQUFFLGdCQUFnQixTQUFTLFVBQVU7QUFDekQsWUFBTUUsU0FBUSxPQUFPLEVBQUUsWUFBWSxLQUFLO0FBQ3hDLFlBQU1DLFNBQVEsT0FBTyxFQUFFLFlBQVksS0FBSztBQUN4QyxZQUFNLFlBQVksYUFBYUQsUUFBTyxRQUFRLFdBQVcsSUFBSSxFQUFFLFdBQVcsS0FBSyxDQUFDO0FBQ2hGLFlBQU0sWUFBWSxhQUFhQyxRQUFPLFFBQVEsV0FBVyxJQUFJLEVBQUUsV0FBVyxLQUFLLENBQUM7QUFBQSxJQUNsRjtBQUVBLGNBQVUsWUFBWTtBQUV0QixVQUFNLFNBQVMsS0FBSyxFQUFFLFdBQVcsS0FBSyxJQUFJLEVBQUUsV0FBVyxLQUFLO0FBRzVELGVBQVcsS0FBSyxNQUFNLEtBQUssVUFBVSxTQUFTLEdBQUc7QUFDL0MsVUFBSSxjQUFjLEtBQUssQ0FBQyxLQUFLLE1BQU0sT0FBUSxXQUFVLFVBQVUsT0FBTyxDQUFDO0FBQUEsSUFDekU7QUFHQSxjQUFVLFVBQVUsSUFBSSxXQUFXLE1BQU07QUFFekMsZUFBVyxLQUFLLE9BQVEsV0FBVSxVQUFVLE9BQU8sZUFBZSxDQUFDLElBQUksRUFBRSxnQkFBZ0IsQ0FBQztBQUMxRixjQUFVLFVBQVUsT0FBTyxlQUFlLENBQUMsRUFBRSxRQUFRO0FBRXJELGNBQVUsWUFBWSxLQUFLO0FBRTNCLFFBQUk7QUFDSixRQUFJLEVBQUUsTUFBTSxTQUFTO0FBQ25CLFlBQU0sY0FBYyxTQUFTLGdCQUFnQixTQUFTO0FBQ3RELFlBQU0saUJBQWlCLFNBQVMsZ0JBQWdCLFNBQVM7QUFDekQsZ0JBQVUsYUFBYSxnQkFBZ0IsTUFBTSxrQkFBa0I7QUFDL0QsZ0JBQVUsYUFBYSxhQUFhLEtBQUs7QUFDekMsY0FBUTtBQUFBLFFBQ04sS0FBSztBQUFBLFFBQ0wsUUFBUTtBQUFBLE1BQ1Y7QUFBQSxJQUNGO0FBRUEsV0FBTztBQUFBLE1BQ0w7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsTUFDQTtBQUFBLE1BQ0E7QUFBQSxNQUNBO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFTyxXQUFTLFNBQVMsVUFBdUIsS0FBdUIsR0FBdUI7QUFDNUYsVUFBTSxPQUFPQyxZQUFXLFFBQVEsUUFBUSxTQUFTLEVBQUUsV0FBVyxJQUFJLEVBQUUsYUFBYSxFQUFFLE1BQU0sS0FBSztBQUM5RixhQUFTLFlBQVk7QUFFckIsVUFBTSxhQUFhLEtBQUssRUFBRSxNQUFNLE1BQU0sTUFBTTtBQUc1QyxlQUFXLEtBQUssTUFBTSxLQUFLLFNBQVMsU0FBUyxHQUFHO0FBQzlDLFVBQUksVUFBVSxLQUFLLENBQUMsS0FBSyxNQUFNLFdBQVksVUFBUyxVQUFVLE9BQU8sQ0FBQztBQUFBLElBQ3hFO0FBR0EsYUFBUyxVQUFVLElBQUksZ0JBQWdCLFFBQVEsR0FBRyxJQUFJLFVBQVU7QUFDaEUsYUFBUyxZQUFZLElBQUk7QUFFekIsZUFBVyxLQUFLLE9BQVEsVUFBUyxVQUFVLE9BQU8sZUFBZSxDQUFDLElBQUksRUFBRSxnQkFBZ0IsQ0FBQztBQUN6RixhQUFTLFVBQVUsT0FBTyxlQUFlLENBQUMsRUFBRSxRQUFRO0FBRXBELFdBQU87QUFBQSxFQUNUO0FBRUEsV0FBUyxhQUFhLE9BQTBCLFdBQW1CLE1BQTJCO0FBQzVGLFVBQU0sS0FBSyxTQUFTLFVBQVUsU0FBUztBQUN2QyxRQUFJO0FBQ0osZUFBVyxRQUFRLE1BQU0sTUFBTSxDQUFDLElBQUksR0FBRztBQUNyQyxVQUFJLFNBQVMsT0FBTztBQUNwQixRQUFFLGNBQWM7QUFDaEIsU0FBRyxZQUFZLENBQUM7QUFBQSxJQUNsQjtBQUNBLFdBQU87QUFBQSxFQUNUO0FBRUEsV0FBUyxjQUFjLE1BQWtCLGFBQWlDO0FBQ3hFLFVBQU0sVUFBVSxTQUFTLFlBQVk7QUFFckMsYUFBUyxJQUFJLEdBQUcsSUFBSSxLQUFLLFFBQVEsS0FBSyxPQUFPLEtBQUs7QUFDaEQsWUFBTSxLQUFLLFNBQVMsSUFBSTtBQUN4QixTQUFHLFFBQ0QsZ0JBQWdCLFVBQ1osUUFBUSxDQUFDLEtBQUssUUFBUSxJQUFLLElBQUksS0FBSyxPQUFRLEtBQUssTUFBTSxJQUFJLEtBQUssS0FBSyxDQUFDLENBQUMsSUFDdkUsUUFBUSxDQUFDLElBQUksS0FBSyxPQUFPLEtBQUssUUFBUSxJQUFJLEtBQUssTUFBTSxJQUFJLEtBQUssS0FBSyxDQUFDLENBQUM7QUFDM0UsY0FBUSxZQUFZLEVBQUU7QUFBQSxJQUN4QjtBQUVBLFdBQU87QUFBQSxFQUNUO0FBRUEsV0FBU0EsWUFBVyxPQUFjLE9BQWtDO0FBQ2xFLFVBQU0sT0FBTyxTQUFTLFNBQVM7QUFDL0IsZUFBVyxRQUFRLE9BQU87QUFDeEIsWUFBTSxRQUFRLEVBQUUsTUFBWSxNQUFhO0FBQ3pDLFlBQU0sU0FBUyxTQUFTLFlBQVk7QUFDcEMsWUFBTSxVQUFVLFNBQVMsU0FBUyxZQUFZLEtBQUssQ0FBQztBQUNwRCxjQUFRLFVBQVU7QUFDbEIsY0FBUSxTQUFTO0FBQ2pCLGFBQU8sWUFBWSxPQUFPO0FBQzFCLFdBQUssWUFBWSxNQUFNO0FBQUEsSUFDekI7QUFDQSxXQUFPO0FBQUEsRUFDVDs7O0FDL0xBLFdBQVMsWUFBWSxPQUFjLFdBQThCO0FBUGpFO0FBUUUsVUFBTSxlQUNKLE1BQU0sU0FBUyxXQUNmLENBQUMsTUFBTSxjQUNQLFdBQU0sSUFBSSxTQUFTLFVBQW5CLG1CQUEwQixXQUFVLFNBQVM7QUFDL0MsbUJBQWUsRUFBRSxPQUFPLEtBQUssR0FBRyxPQUFPLElBQUk7QUFDM0MsVUFBTSxXQUFXLFVBQVUsV0FBVyxLQUFLO0FBRzNDLFFBQUksU0FBUyxNQUFPLGFBQVksT0FBTyxTQUFTLE1BQU0sS0FBSyxTQUFTLE1BQU0sTUFBTTtBQUVoRixVQUFNLElBQUksYUFBYSxRQUFRO0FBQy9CLFVBQU0sSUFBSSxTQUFTLFFBQVE7QUFDM0IsVUFBTSxJQUFJLE9BQU8sTUFBTSxPQUFPLE1BQU07QUFFcEMsVUFBTSxJQUFJLGVBQWUsSUFBSSxTQUFTLE9BQWMsVUFBVSxPQUFPLFFBQVEsQ0FBQztBQUU5RSxVQUFNLFNBQVMsY0FBYztBQUM3QixVQUFNLFVBQVUsb0JBQW9CO0FBRXBDLElBQUFDLFFBQU8sT0FBTyxRQUFRO0FBQ3RCLFFBQUksYUFBYyxVQUFTLE1BQU0sTUFBTSxFQUFFLGVBQWUsS0FBSyxDQUFDO0FBQUEsRUFDaEU7QUFFQSxXQUFTLFlBQVksT0FBYyxhQUEyQixnQkFBb0M7QUEvQmxHO0FBZ0NFLFFBQUksWUFBYSxtQkFBTSxJQUFJLFNBQVMsVUFBbkIsbUJBQTBCLFFBQTFCLG1CQUErQjtBQUNoRCxRQUFJLGVBQWdCLG1CQUFNLElBQUksU0FBUyxVQUFuQixtQkFBMEIsV0FBMUIsbUJBQWtDO0FBQ3RELG1CQUFlLEVBQUUsT0FBTyxFQUFFLEtBQUssQ0FBQyxDQUFDLGFBQWEsUUFBUSxDQUFDLENBQUMsZUFBZSxFQUFFLEdBQUcsT0FBTyxJQUFJO0FBQ3ZGLFFBQUksQ0FBQyxNQUFNLElBQUksU0FBUyxNQUFPLE9BQU0sSUFBSSxTQUFTLFFBQVEsQ0FBQztBQUUzRCxRQUFJLGFBQWE7QUFDZixZQUFNLFVBQVUsU0FBUyxhQUFhLE9BQU8sS0FBSztBQUNsRCxZQUFNLElBQUksU0FBUyxNQUFNLE1BQU07QUFDL0IsWUFBTSxJQUFJLGVBQWUsSUFBSSxTQUFnQixTQUFTLE9BQU8sT0FBTyxDQUFDO0FBQ3JFLGlCQUFXLE9BQU8sT0FBTztBQUFBLElBQzNCO0FBQ0EsUUFBSSxnQkFBZ0I7QUFDbEIsWUFBTSxhQUFhLFNBQVMsZ0JBQWdCLFVBQVUsS0FBSztBQUMzRCxZQUFNLElBQUksU0FBUyxNQUFNLFNBQVM7QUFDbEMsWUFBTSxJQUFJLGVBQWUsSUFBSSxZQUFtQixTQUFTLE9BQU8sVUFBVSxDQUFDO0FBQzNFLGlCQUFXLE9BQU8sVUFBVTtBQUFBLElBQzlCO0FBRUEsUUFBSSxlQUFlLGdCQUFnQjtBQUNqQyxZQUFNLElBQUksT0FBTyxNQUFNLE9BQU8sTUFBTTtBQUNwQyxZQUFNLElBQUksT0FBTyxNQUFNLFlBQVksTUFBTTtBQUFBLElBQzNDO0FBQUEsRUFDRjtBQUVPLFdBQVMsVUFBVSxjQUE0QixPQUFvQjtBQXhEMUU7QUF5REUsUUFBSSxNQUFNLElBQUksVUFBVztBQUN6QixRQUFJLGFBQWEsT0FBTztBQUN0QixVQUFJLENBQUMsTUFBTSxJQUFJLGFBQWEsTUFBTyxPQUFNLElBQUksYUFBYSxRQUFRLENBQUM7QUFDbkUsVUFBSSxhQUFhLE1BQU0sSUFBSyxPQUFNLElBQUksYUFBYSxNQUFNLE1BQU0sYUFBYSxNQUFNO0FBQ2xGLFVBQUksYUFBYSxNQUFNLE9BQVEsT0FBTSxJQUFJLGFBQWEsTUFBTSxTQUFTLGFBQWEsTUFBTTtBQUFBLElBQzFGO0FBQ0EsUUFBSSxhQUFhLE1BQU8sYUFBWSxPQUFPLGFBQWEsS0FBSztBQUM3RCxRQUFJLGFBQWEsU0FBUyxDQUFDLE1BQU0sTUFBTTtBQUNyQyxrQkFBWSxPQUFPLGFBQWEsTUFBTSxLQUFLLGFBQWEsTUFBTSxNQUFNO0FBQUEsYUFDN0QsTUFBTSxNQUFNLFdBQVcsQ0FBQyxNQUFNLElBQUksU0FBUyxPQUFPO0FBQ3pELHdCQUFNLElBQUksU0FBUyxVQUFuQixtQkFBMEIsUUFBMUIsbUJBQStCO0FBQy9CLHdCQUFNLElBQUksU0FBUyxVQUFuQixtQkFBMEIsV0FBMUIsbUJBQWtDO0FBQ2xDLHFCQUFlLEVBQUUsT0FBTyxFQUFFLEtBQUssTUFBTSxRQUFRLEtBQUssRUFBRSxHQUFHLE9BQU8sSUFBSTtBQUFBLElBQ3BFO0FBR0EsVUFBTSxJQUFJLGFBQWE7QUFFdkIsVUFBTSxRQUNKLE1BQU0sTUFBTSxXQUFXLGFBQWEsU0FDaEMsV0FBTSxJQUFJLFNBQVMsVUFBbkIsbUJBQTBCLFFBQzFCLGFBQWE7QUFDbkIsUUFBSSxNQUFNLE9BQU87QUFDZixZQUFNLE9BQU8sT0FBTyxhQUFhLFNBQVMsTUFBTSxJQUFJLFNBQVMsT0FBTztBQUFBLFFBQ2xFLE1BQUssK0JBQU8sVUFBTyxXQUFNLElBQUksU0FBUyxVQUFuQixtQkFBMEI7QUFBQSxRQUM3QyxTQUFRLCtCQUFPLGFBQVUsV0FBTSxJQUFJLFNBQVMsVUFBbkIsbUJBQTBCO0FBQUEsTUFDckQsQ0FBQztBQUFBLEVBQ0w7QUFFTyxXQUFTLGVBQ2QsS0FDQSxPQUNBLG1CQUFtQixPQUNiO0FBMUZSO0FBMkZFLFVBQU0sY0FBYyxJQUFJLFNBQVEsV0FBTSxJQUFJLFNBQVMsVUFBbkIsbUJBQTBCLFFBQVE7QUFDbEUsVUFBTSxjQUNKLFNBQUksVUFBSixtQkFBVyxRQUNWLENBQUMsRUFBQywyQ0FBYSxRQUFPLFlBQVksSUFBSSx3QkFBc0IsV0FBTSxJQUFJLFNBQVMsVUFBbkIsbUJBQTBCO0FBQ3pGLFVBQU0saUJBQ0osU0FBSSxVQUFKLG1CQUFXLFdBQ1YsQ0FBQyxFQUFDLDJDQUFhLFdBQ2QsWUFBWSxPQUFPLHdCQUFzQixXQUFNLElBQUksU0FBUyxVQUFuQixtQkFBMEI7QUFDdkUsUUFBSSxDQUFDLGtCQUFrQjtBQUNyQixVQUFJLElBQUksTUFBTyxPQUFNLElBQUksYUFBYSxRQUFRO0FBQzlDLFlBQUksU0FBSSxVQUFKLG1CQUFXLFFBQU8sTUFBTSxJQUFJLGFBQWE7QUFDM0MsY0FBTSxJQUFJLGFBQWEsTUFBTSxNQUFNO0FBQ3JDLFlBQUksU0FBSSxVQUFKLG1CQUFXLFdBQVUsTUFBTSxJQUFJLGFBQWE7QUFDOUMsY0FBTSxJQUFJLGFBQWEsTUFBTSxTQUFTO0FBQUEsSUFDMUM7QUFDQSxRQUFJLElBQUksT0FBTztBQUNiLFVBQUksTUFBTSxJQUFJLFNBQVMsTUFBTyxlQUFjLE9BQU8sTUFBTSxJQUFJLFNBQVMsTUFBTSxLQUFLO0FBQ2pGLFlBQU0sSUFBSSxTQUFTLFFBQVE7QUFDM0IsWUFBTSxJQUFJLE9BQU8sTUFBTSxPQUFPLE1BQU07QUFBQSxJQUN0QztBQUNBLFFBQUksTUFBTSxJQUFJLFNBQVMsT0FBTztBQUM1QixVQUFJLFdBQVc7QUFDYixZQUFJLE1BQU0sSUFBSSxTQUFTLE1BQU0sSUFBSyxlQUFjLE9BQU8sTUFBTSxJQUFJLFNBQVMsTUFBTSxHQUFHO0FBQ25GLGNBQU0sSUFBSSxTQUFTLE1BQU0sTUFBTTtBQUFBLE1BQ2pDO0FBQ0EsVUFBSSxjQUFjO0FBQ2hCLFlBQUksTUFBTSxJQUFJLFNBQVMsTUFBTSxPQUFRLGVBQWMsT0FBTyxNQUFNLElBQUksU0FBUyxNQUFNLE1BQU07QUFDekYsY0FBTSxJQUFJLFNBQVMsTUFBTSxTQUFTO0FBQUEsTUFDcEM7QUFDQSxVQUFJLGFBQWEsY0FBYztBQUM3QixjQUFNLElBQUksT0FBTyxNQUFNLE9BQU8sTUFBTTtBQUNwQyxjQUFNLElBQUksT0FBTyxNQUFNLFlBQVksTUFBTTtBQUFBLE1BQzNDO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7QUFFQSxXQUFTLGNBQWMsT0FBYyxJQUF1QjtBQS9INUQ7QUFnSUUsZ0JBQU0sSUFBSSxlQUFlLElBQUksRUFBRSxNQUEvQjtBQUNBLFVBQU0sSUFBSSxlQUFlLE9BQU8sRUFBRTtBQUNsQyxnQkFBTSxJQUFJLG1CQUFWLG1CQUEwQixVQUFVO0FBQUEsRUFDdEM7OztBQ25DTyxXQUFTQyxPQUFNLE9BQW1CO0FBQ3ZDLFdBQU87QUFBQSxNQUNMLE9BQU8sY0FBcUM7QUFDMUMsa0JBQVUsY0FBYyxLQUFLO0FBQUEsTUFDL0I7QUFBQSxNQUVBLE9BQU8scUJBQW1EO0FBQ3hELHVCQUFlLHFCQUFxQixLQUFLO0FBQUEsTUFDM0M7QUFBQSxNQUVBLElBQUksUUFBZ0IsZUFBK0I7QUExR3ZEO0FBMkdNLFlBQUksTUFBTSxJQUFJLFVBQVc7QUFDekIsY0FBTSxTQUFTLGlDQUFLLFNBQUwsRUFBYSxXQUFVLFlBQU8sYUFBUCxZQUFtQixNQUFNLFNBQVM7QUFDeEUsY0FBTSxVQUFVLENBQUksT0FBc0IsWUFDeEMsVUFBVSxVQUFhLFVBQVU7QUFDbkMsY0FBTSxrQkFBa0IsUUFBUSxPQUFPLFVBQVUsTUFBTSxRQUFRO0FBQy9ELGNBQU0sWUFBVSxZQUFPLFNBQVAsbUJBQWEsVUFBUyxnQkFBZ0IsT0FBTyxLQUFLLEtBQUs7QUFDdkUsY0FBTSxXQUNKLG1CQUNBLFFBQVEsT0FBTyxhQUFhLE1BQU0sV0FBVyxLQUM3QyxTQUFRLFlBQU8sZ0JBQVAsbUJBQW9CLFNBQVMsTUFBTSxZQUFZLE9BQU8sS0FDOUQsU0FBUSxZQUFPLGdCQUFQLG1CQUFvQixPQUFPLE1BQU0sWUFBWSxLQUFLLEtBQzFELFNBQVEsWUFBTyxnQkFBUCxtQkFBb0IsT0FBTyxNQUFNLFlBQVksS0FBSyxLQUMxRCxTQUFRLFlBQU8sYUFBUCxtQkFBaUIsU0FBUyxNQUFNLFNBQVMsT0FBTyxLQUN4RCxTQUFRLFlBQU8sVUFBUCxtQkFBYyxTQUFTLE1BQU0sTUFBTSxPQUFPLEtBQ2xELENBQUMsR0FBQyxZQUFPLGdCQUFQLG1CQUFvQixLQUFLLENBQUMsT0FBTyxNQUFNLFVBQVUsTUFBTSxZQUFZLENBQUMsT0FDdEUsQ0FBQyxFQUNDLFlBQ0MsUUFBUSxVQUFVLE1BQU0sV0FBVyxTQUFTLFFBQVEsVUFBVSxNQUFNLFdBQVcsV0FFbEYsQ0FBQyxJQUNDLFlBQU8sVUFBUCxtQkFBYyxXQUNiLE9BQU8sTUFBTSxNQUFNLFdBQVcsTUFBTSxNQUFNLE1BQU0sVUFDL0MsT0FBTyxNQUFNLE1BQU0sS0FBSyxDQUFDLEdBQUcsTUFBTSxNQUFNLE1BQU0sTUFBTSxNQUFNLENBQUMsQ0FBQztBQUdsRSxZQUFJLGNBQVksWUFBTyxhQUFQLG1CQUFpQixhQUFZLE1BQU8sT0FBTSxTQUFTLFVBQVU7QUFDN0UsWUFBSSxVQUFVO0FBQ1osVUFBTSxNQUFNLEtBQUs7QUFDakIsb0JBQVUsT0FBTyxNQUFNO0FBQ3ZCLGNBQUksaUJBQWlCO0FBQ25CLGtCQUFNLElBQUksT0FBTztBQUNqQixrQkFBTSxJQUFJLFNBQVMsYUFBYSxLQUFLO0FBQUEsVUFDdkM7QUFDQSxvQkFBVSxNQUFNLElBQUksY0FBYyxLQUFLO0FBQUEsUUFDekMsT0FBTztBQUNMLHlCQUFlLE9BQU8sTUFBTTtBQUM1QixjQUFJLGNBQWUsT0FBTSxVQUFVLFVBQVU7QUFDN0MsYUFBQyxZQUFPLFNBQVAsbUJBQWEsVUFBUyxDQUFDLGdCQUFnQixPQUFPO0FBQUEsWUFDN0MsQ0FBQ0MsV0FBVSxVQUFVQSxRQUFPLE1BQU07QUFBQSxZQUNsQztBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLE1BRUE7QUFBQSxNQUVBLGNBQWMsTUFBTSxZQUFZLE1BQU0sUUFBUSxNQUFNLFlBQVksTUFBTSxRQUFRLFNBQVM7QUFBQSxNQUV2RixjQUFjLE1BQ1osWUFBWSxNQUFNLE1BQU0sU0FBUyxNQUFNLE1BQU0sT0FBTyxNQUFNLFFBQVEsU0FBUztBQUFBLE1BRTdFLG9CQUEwQjtBQUN4QixRQUFNLGtCQUFrQixLQUFLO0FBQzdCLGtCQUFVLE1BQU0sSUFBSSxjQUFjLEtBQUs7QUFBQSxNQUN6QztBQUFBLE1BRUEsS0FBSyxNQUFNLE1BQU0sTUFBWTtBQUMzQjtBQUFBLFVBQ0UsQ0FBQ0EsV0FDTyxTQUFTQSxRQUFPLE1BQU0sTUFBTSxRQUFRQSxPQUFNLFVBQVUsbUJBQW1CLE1BQU0sSUFBSSxDQUFDO0FBQUEsVUFDMUY7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLE1BRUEsS0FBSyxPQUFPLEtBQUssTUFBTSxPQUFhO0FBQ2xDO0FBQUEsVUFDRSxDQUFDQSxXQUNPO0FBQUEsWUFDSkE7QUFBQSxZQUNBO0FBQUEsWUFDQTtBQUFBLFlBQ0EsUUFBUUEsT0FBTSxVQUFVLG1CQUFtQixPQUFPLEdBQUc7QUFBQSxZQUNyRCxDQUFDLENBQUM7QUFBQSxVQUNKO0FBQUEsVUFDRjtBQUFBLFFBQ0Y7QUFBQSxNQUNGO0FBQUEsTUFFQSxVQUFVLFFBQWM7QUFDdEIsYUFBSyxDQUFDQSxXQUFnQixVQUFVQSxRQUFPLE1BQU0sR0FBRyxLQUFLO0FBQUEsTUFDdkQ7QUFBQSxNQUVBLFVBQVUsT0FBaUIsT0FBcUI7QUFDOUMsZUFBTyxDQUFDQSxXQUFVLFVBQVVBLFFBQU8sT0FBTyxLQUFLLEdBQUcsS0FBSztBQUFBLE1BQ3pEO0FBQUEsTUFFQSxlQUFlLE9BQWlCLE9BQXFCO0FBQ25ELGVBQU8sQ0FBQ0EsV0FBVTtBQUNoQix5QkFBZUEsUUFBTyxPQUFPLEtBQUs7QUFDbEMsVUFBTSxxQkFBcUJBLE1BQUs7QUFBQSxRQUNsQyxHQUFHLEtBQUs7QUFBQSxNQUNWO0FBQUEsTUFFQSxhQUFhLEtBQUssTUFBTSxPQUFhO0FBQ25DLFlBQUksSUFBSyxNQUFLLENBQUNBLFdBQWdCLGFBQWFBLFFBQU8sS0FBSyxNQUFNLEtBQUssR0FBRyxLQUFLO0FBQUEsaUJBQ2xFLE1BQU0sVUFBVTtBQUN2QixVQUFNLFNBQVMsS0FBSztBQUNwQixnQkFBTSxJQUFJLE9BQU87QUFBQSxRQUNuQjtBQUFBLE1BQ0Y7QUFBQSxNQUVBLFlBQVksT0FBTyxPQUFPLE9BQWE7QUFDckMsWUFBSSxNQUFPLFFBQU8sQ0FBQ0EsV0FBZ0IsWUFBWUEsUUFBTyxPQUFPLE9BQU8sT0FBTyxJQUFJLEdBQUcsS0FBSztBQUFBLGlCQUM5RSxNQUFNLGVBQWU7QUFDNUIsVUFBTSxTQUFTLEtBQUs7QUFDcEIsZ0JBQU0sSUFBSSxPQUFPO0FBQUEsUUFDbkI7QUFBQSxNQUNGO0FBQUEsTUFFQSxjQUF1QjtBQUNyQixZQUFJLE1BQU0sV0FBVyxTQUFTO0FBQzVCLGNBQUksS0FBVyxhQUFhLEtBQUssRUFBRyxRQUFPO0FBRTNDLGdCQUFNLElBQUksT0FBTztBQUFBLFFBQ25CO0FBQ0EsZUFBTztBQUFBLE1BQ1Q7QUFBQSxNQUVBLGNBQXVCO0FBQ3JCLFlBQUksTUFBTSxhQUFhLFNBQVM7QUFDOUIsY0FBSSxLQUFXLGFBQWEsS0FBSyxFQUFHLFFBQU87QUFFM0MsZ0JBQU0sSUFBSSxPQUFPO0FBQUEsUUFDbkI7QUFDQSxlQUFPO0FBQUEsTUFDVDtBQUFBLE1BRUEsZ0JBQXNCO0FBQ3BCLGVBQWEsY0FBYyxLQUFLO0FBQUEsTUFDbEM7QUFBQSxNQUVBLGdCQUFzQjtBQUNwQixlQUFhLGNBQWMsS0FBSztBQUFBLE1BQ2xDO0FBQUEsTUFFQSxtQkFBeUI7QUFDdkIsZUFBTyxDQUFDQSxXQUFVO0FBQ2hCLFVBQU0saUJBQWlCQSxNQUFLO0FBQzVCLFVBQUFDLFFBQVdELE1BQUs7QUFBQSxRQUNsQixHQUFHLEtBQUs7QUFBQSxNQUNWO0FBQUEsTUFFQSxPQUFhO0FBQ1gsZUFBTyxDQUFDQSxXQUFVO0FBQ2hCLFVBQU0sS0FBS0EsTUFBSztBQUFBLFFBQ2xCLEdBQUcsS0FBSztBQUFBLE1BQ1Y7QUFBQSxNQUVBLGNBQWMsUUFBMkI7QUFDdkMsZUFBTyxDQUFDQSxXQUFVO0FBQ2hCLFVBQUFBLE9BQU0sU0FBUyxhQUFhLE9BQU8sTUFBTTtBQUFBLFFBQzNDLEdBQUcsS0FBSztBQUFBLE1BQ1Y7QUFBQSxNQUVBLFVBQVUsUUFBMkI7QUFDbkMsZUFBTyxDQUFDQSxXQUFVO0FBQ2hCLFVBQUFBLE9BQU0sU0FBUyxTQUFTLE9BQU8sTUFBTTtBQUFBLFFBQ3ZDLEdBQUcsS0FBSztBQUFBLE1BQ1Y7QUFBQSxNQUVBLG9CQUFvQixTQUFrQztBQUNwRCxlQUFPLENBQUNBLFdBQVU7QUFDaEIsVUFBQUEsT0FBTSxTQUFTLFVBQVU7QUFBQSxRQUMzQixHQUFHLEtBQUs7QUFBQSxNQUNWO0FBQUEsTUFFQSxhQUFhLE9BQU8sT0FBTyxPQUFhO0FBQ3RDLG9CQUFZLEtBQUs7QUFDakIscUJBQWEsT0FBTyxPQUFPLE9BQU8sS0FBSztBQUFBLE1BQ3pDO0FBQUEsTUFFQSxnQkFBc0I7QUFDcEIsc0JBQWMsS0FBSztBQUFBLE1BQ3JCO0FBQUEsTUFFQSxVQUFnQjtBQUNkLFFBQU0sS0FBSyxLQUFLO0FBQ2hCLGNBQU0sU0FBUyxVQUFVO0FBQ3pCLGNBQU0sSUFBSSxlQUFlLFFBQVEsQ0FBQyxXQUFXO0FBQzNDLGlCQUFPO0FBQUEsUUFDVCxDQUFDO0FBQ0QsY0FBTSxJQUFJLGVBQWUsTUFBTTtBQUMvQixjQUFNLElBQUksT0FBTztBQUNqQixjQUFNLElBQUksWUFBWTtBQUFBLE1BQ3hCO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQ2hTTyxXQUFTLGdCQUFnQixPQUFvQjtBQUxwRDtBQU1FLFNBQUksV0FBTSxJQUFJLFNBQVMsVUFBbkIsbUJBQTBCO0FBQzVCO0FBQUEsUUFDRTtBQUFBLFFBQ0EsTUFBTSxJQUFJLFNBQVMsTUFBTSxPQUFPO0FBQUEsUUFDaEMsTUFBTSxJQUFJLFNBQVMsTUFBTSxPQUFPO0FBQUEsUUFDaEMsTUFBTSxJQUFJLFNBQVMsTUFBTSxPQUFPO0FBQUEsTUFDbEM7QUFBQSxFQUNKO0FBRU8sV0FBUyxVQUFVLE9BQWMsWUFBNEI7QUFDbEUsVUFBTSxXQUFXLE1BQU0sSUFBSSxTQUFTO0FBQ3BDLFFBQUksVUFBVTtBQUNaLE1BQUFFLFFBQU8sT0FBTyxRQUFRO0FBQ3RCLFVBQUksQ0FBQyxXQUFZLGlCQUFnQixLQUFLO0FBQUEsSUFDeEM7QUFFQSxVQUFNLFVBQVUsTUFBTSxJQUFJLFNBQVM7QUFDbkMsUUFBSSxTQUFTO0FBQ1gsVUFBSSxRQUFRLElBQUssWUFBVyxPQUFPLFFBQVEsR0FBRztBQUM5QyxVQUFJLFFBQVEsT0FBUSxZQUFXLE9BQU8sUUFBUSxNQUFNO0FBQUEsSUFDdEQ7QUFBQSxFQUNGOzs7QUNrSE8sV0FBUyxXQUEwQjtBQUN4QyxXQUFPO0FBQUEsTUFDTCxRQUFRLG9CQUFJLElBQUk7QUFBQSxNQUNoQixZQUFZLEVBQUUsT0FBTyxHQUFHLE9BQU8sRUFBRTtBQUFBLE1BQ2pDLGFBQWE7QUFBQSxNQUNiLFdBQVc7QUFBQSxNQUNYLGFBQWE7QUFBQSxNQUNiLFVBQVU7QUFBQSxNQUNWLGFBQWEsQ0FBQyxJQUFJLEVBQUU7QUFBQSxNQUNwQixvQkFBb0I7QUFBQSxNQUNwQixrQkFBa0I7QUFBQSxNQUNsQixpQkFBaUI7QUFBQSxNQUNqQixhQUFhLEVBQUUsU0FBUyxNQUFNLE9BQU8sV0FBVyxPQUFPLFVBQVU7QUFBQSxNQUNqRSxXQUFXLEVBQUUsV0FBVyxNQUFNLE9BQU8sTUFBTSxZQUFZLENBQUMsTUFBTSxHQUFHLFNBQVMsTUFBTTtBQUFBLE1BQ2hGLFdBQVcsRUFBRSxTQUFTLE1BQU0sT0FBTyxNQUFNLFVBQVUsSUFBSTtBQUFBLE1BQ3ZELE9BQU87QUFBQSxRQUNMLFNBQVM7QUFBQSxRQUNULFNBQVMsb0JBQUksSUFBdUI7QUFBQSxVQUNsQyxDQUFDLFNBQVMsb0JBQUksSUFBSSxDQUFDO0FBQUEsVUFDbkIsQ0FBQyxRQUFRLG9CQUFJLElBQUksQ0FBQztBQUFBLFFBQ3BCLENBQUM7QUFBQSxRQUNELE9BQU8sQ0FBQyxRQUFRLFVBQVUsUUFBUSxVQUFVLFVBQVUsU0FBUyxNQUFNO0FBQUEsTUFDdkU7QUFBQSxNQUNBLFNBQVMsRUFBRSxNQUFNLE1BQU0sV0FBVyxNQUFNLFFBQVEsQ0FBQyxFQUFFO0FBQUEsTUFDbkQsV0FBVyxFQUFFLE1BQU0sTUFBTSxXQUFXLE1BQU0sT0FBTyxPQUFPLFFBQVEsQ0FBQyxFQUFFO0FBQUEsTUFDbkUsWUFBWSxFQUFFLFNBQVMsTUFBTSxXQUFXLE1BQU0sUUFBUSxDQUFDLEVBQUU7QUFBQSxNQUN6RCxjQUFjLEVBQUUsU0FBUyxNQUFNLFdBQVcsTUFBTSxRQUFRLENBQUMsRUFBRTtBQUFBLE1BQzNELFdBQVc7QUFBQSxRQUNULFNBQVM7QUFBQSxRQUNULFVBQVU7QUFBQSxRQUNWLGNBQWM7QUFBQSxRQUNkLFdBQVc7QUFBQSxRQUNYLHdCQUF3QjtBQUFBLFFBQ3hCLGlCQUFpQjtBQUFBLFFBQ2pCLG9CQUFvQjtBQUFBLE1BQ3RCO0FBQUEsTUFDQSxZQUFZLEVBQUUsU0FBUyxNQUFNLGFBQWEsT0FBTyxlQUFlLE9BQU8saUJBQWlCLE1BQU07QUFBQSxNQUM5RixVQUFVLEVBQUUsU0FBUyxPQUFPLFNBQVMsTUFBTTtBQUFBLE1BQzNDLFdBQVc7QUFBQSxRQUNULHFCQUFxQixNQUFNO0FBQUEsUUFDM0Isb0JBQW9CLE1BQU07QUFBQSxRQUMxQixxQkFBcUIsTUFBTTtBQUFBLFFBQzNCLG9CQUFvQixNQUFNO0FBQUEsUUFDMUIsWUFBWSxNQUFNO0FBQUEsUUFDbEIsY0FBYyxNQUFNO0FBQUEsUUFDcEIsUUFBUSxDQUFDO0FBQUEsUUFDVCxtQkFBbUI7QUFBQSxNQUNyQjtBQUFBLE1BQ0EsU0FBUyxDQUFDO0FBQUEsTUFDVixRQUFRLENBQUM7QUFBQSxNQUNULFVBQVU7QUFBQSxRQUNSLFNBQVM7QUFBQTtBQUFBLFFBQ1QsU0FBUztBQUFBO0FBQUEsUUFDVCxRQUFRO0FBQUE7QUFBQSxRQUNSLGNBQWM7QUFBQSxRQUNkLFFBQVEsQ0FBQztBQUFBLFFBQ1QsWUFBWSxDQUFDO0FBQUEsUUFDYixTQUFTLENBQUM7QUFBQSxRQUNWLGFBQWE7QUFBQSxNQUNmO0FBQUEsSUFDRjtBQUFBLEVBQ0Y7OztBQzlMTyxXQUFTLFlBQVksUUFBaUIsY0FBa0M7QUFDN0UsVUFBTSxRQUFRLFNBQVM7QUFDdkIsY0FBVSxPQUFPLFVBQVUsQ0FBQyxDQUFDO0FBRTdCLFVBQU0saUJBQWlCLENBQUMsZUFBeUI7QUFDL0MsZ0JBQVUsT0FBTyxVQUFVO0FBQUEsSUFDN0I7QUFFQSxVQUFNLE1BQU07QUFBQSxNQUNWLGNBQWMsQ0FBQztBQUFBLE1BQ2YsVUFBVSxDQUFDO0FBQUEsTUFDWCxRQUFRO0FBQUEsUUFDTixPQUFPO0FBQUEsVUFDTCxRQUFhLEtBQUssTUFBRztBQXpCN0I7QUF5QmdDLCtCQUFNLElBQUksU0FBUyxVQUFuQixtQkFBMEIsT0FBTztBQUFBLFdBQXVCO0FBQUEsUUFDbEY7QUFBQSxRQUNBLE9BQU87QUFBQSxVQUNMLFFBQWEsS0FBSyxNQUFNO0FBQ3RCLGtCQUFNLGFBQTJDLG9CQUFJLElBQUk7QUFDekQsa0JBQU0sVUFBVSxNQUFNLElBQUksU0FBUztBQUNuQyxnQkFBSSxtQ0FBUyxJQUFLLFlBQVcsSUFBSSxPQUFPLFFBQVEsSUFBSSxzQkFBc0IsQ0FBQztBQUMzRSxnQkFBSSxtQ0FBUyxPQUFRLFlBQVcsSUFBSSxVQUFVLFFBQVEsT0FBTyxzQkFBc0IsQ0FBQztBQUNwRixtQkFBTztBQUFBLFVBQ1QsQ0FBQztBQUFBLFVBQ0QsYUFBa0IsS0FBSyxNQUFNO0FBQzNCLGtCQUFNLGtCQUF5QyxvQkFBSSxJQUFJO0FBQ3ZELGtCQUFNLFVBQVUsTUFBTSxJQUFJLFNBQVM7QUFFbkMsZ0JBQUksbUNBQVMsS0FBSztBQUNoQixrQkFBSSxTQUFTLFFBQVEsSUFBSTtBQUN6QixxQkFBTyxRQUFRO0FBQ2Isc0JBQU0sVUFBVSxPQUFPO0FBQ3ZCLHNCQUFNLFFBQVEsRUFBRSxNQUFNLFFBQVEsUUFBUSxPQUFPLFFBQVEsUUFBUTtBQUM3RCxnQ0FBZ0IsSUFBUyxZQUFZLEtBQUssR0FBRyxRQUFRLHNCQUFzQixDQUFDO0FBQzVFLHlCQUFTLE9BQU87QUFBQSxjQUNsQjtBQUFBLFlBQ0Y7QUFDQSxnQkFBSSxtQ0FBUyxRQUFRO0FBQ25CLGtCQUFJLFNBQVMsUUFBUSxPQUFPO0FBQzVCLHFCQUFPLFFBQVE7QUFDYixzQkFBTSxVQUFVLE9BQU87QUFDdkIsc0JBQU0sUUFBUSxFQUFFLE1BQU0sUUFBUSxRQUFRLE9BQU8sUUFBUSxRQUFRO0FBQzdELGdDQUFnQixJQUFTLFlBQVksS0FBSyxHQUFHLFFBQVEsc0JBQXNCLENBQUM7QUFDNUUseUJBQVMsT0FBTztBQUFBLGNBQ2xCO0FBQUEsWUFDRjtBQUNBLG1CQUFPO0FBQUEsVUFDVCxDQUFDO0FBQUEsUUFDSDtBQUFBLE1BQ0Y7QUFBQSxNQUNBLFdBQVc7QUFBQSxNQUNYLFFBQVEsZUFBZSxjQUFjO0FBQUEsTUFDckMsY0FBYyxlQUFlLE1BQU0sZ0JBQWdCLEtBQUssQ0FBQztBQUFBLE1BQ3pELFFBQVEsYUFBYSxLQUFLO0FBQUEsTUFDMUIsZ0JBQWdCLG9CQUFJLElBQUk7QUFBQSxNQUN4QixXQUFXO0FBQUEsSUFDYjtBQUVBLFFBQUksYUFBYyxXQUFVLGNBQWMsS0FBSztBQUUvQyxXQUFPQyxPQUFNLEtBQUs7QUFBQSxFQUNwQjtBQUVBLFdBQVMsZUFBZSxHQUF1RDtBQUM3RSxRQUFJLFlBQVk7QUFDaEIsV0FBTyxJQUFJLFNBQWdCO0FBQ3pCLFVBQUksVUFBVztBQUNmLGtCQUFZO0FBQ1osNEJBQXNCLE1BQU07QUFDMUIsWUFBSTtBQUNGLFlBQUUsR0FBRyxJQUFJO0FBQUEsUUFDWCxVQUFFO0FBQ0Esc0JBQVk7QUFBQSxRQUNkO0FBQUEsTUFDRixDQUFDO0FBQUEsSUFDSDtBQUFBLEVBQ0Y7OztBckJyRkEsTUFBTyxnQkFBUTsiLAogICJuYW1lcyI6IFsibm93IiwgIm1vdmUiLCAicmFua3MiLCAiYnJ1c2hlcyIsICJlbCIsICJtYXJrZXJJZCIsICJkZXN0IiwgInN0YXJ0IiwgImNlbnRlciIsICJjYW5jZWwiLCAibW92ZSIsICJlbmQiLCAidW5zZWxlY3QiLCAicyIsICJjYW5jZWwiLCAiX2EiLCAibW92ZSIsICJlbmQiLCAiY2FuY2VsIiwgInN0YXJ0IiwgInJlbmRlciIsICJhbmltIiwgImsiLCAicmFua3MiLCAiZmlsZXMiLCAicmVuZGVySGFuZCIsICJyZW5kZXIiLCAic3RhcnQiLCAic3RhdGUiLCAiY2FuY2VsIiwgInJlbmRlciIsICJzdGFydCJdCn0K
