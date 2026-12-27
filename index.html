<!DOCTYPE html>
<html lang="en" data-tone="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#020617" />
  <title>KINETA</title>
  <link rel="manifest" href="manifest.json" />
  <link rel="icon" type="image/png" href="icon-192.png" />
  <link rel="apple-touch-icon" href="icon-192.png" />
  <style>
    :root {
      --bg-surface: rgba(15, 23, 42, 0.72);
      --bg-drawer: rgba(15, 23, 42, 0.94);
      --bg-input: rgba(255, 255, 255, 0.08);
      --bg-hover: rgba(255, 255, 255, 0.14);
      --text: #f8fafc;
      --text-muted: rgba(226, 232, 240, 0.72);
      --hairline: rgba(255, 255, 255, 0.14);
      --hairline-strong: rgba(255, 255, 255, 0.24);
      --shadow-glass: 0 14px 36px rgba(2, 6, 23, 0.42);
      --radius-pill: 999px;
      --accent: rgba(59, 130, 246, 0.5);
      --accent-ink: #ffffff;
      --danger: #ef4444;
    }

    html[data-mode="work"] {
      --accent: rgba(239, 68, 68, 0.72);
      --accent-ink: #ffffff;
    }
    html[data-mode="work"] #app-bg-layer::after {
      content: "";
      position: fixed;
      inset: 0;
      background: radial-gradient(circle at 75% 15%, rgba(239, 68, 68, 0.24), transparent 55%),
                  linear-gradient(180deg, rgba(153, 27, 27, 0.26), rgba(69, 10, 10, 0.22));
      pointer-events: none;
    }
    html[data-mode="work"] #today-page .task-card {
      background: rgba(52, 16, 22, 0.76);
    }
    html[data-tone="light"][data-mode="work"] #today-page .task-card {
      background: rgba(254, 226, 226, 0.84);
    }
    html[data-mode="work"] #today-page .task-card.is-important {
      background: rgba(254, 242, 242, 0.88);
    }

    /* Contrast fix for icons/controls on inverted Important task cards */
    html[data-tone="dark"] .task-card.is-important .task-drag-handle,
    html[data-tone="dark"] .task-card.is-important .task-note {
      color: rgba(15, 23, 42, 0.72);
    }
    html[data-tone="dark"] .task-card.is-important .task-check {
      border-color: rgba(15, 23, 42, 0.55);
      color: #0f172a;
    }
    html[data-tone="dark"] .task-card.is-important .task-working-btn,
    html[data-tone="dark"] .task-card.is-important .task-star-btn {
      background: rgba(15, 23, 42, 0.08);
      border-color: rgba(15, 23, 42, 0.28);
      color: #0f172a;
    }
    html[data-tone="dark"] .task-card.is-important .task-working-btn.is-active {
      background: var(--accent);
      border-color: var(--accent);
      color: #ffffff;
    }
    html[data-tone="dark"] .task-card.is-important .task-star-btn.is-favorite {
      background: rgba(15, 23, 42, 0.14);
      border-color: rgba(15, 23, 42, 0.35);
      color: #d97706;
    }

    html[data-tone="light"] .task-card.is-important .task-drag-handle,
    html[data-tone="light"] .task-card.is-important .task-note {
      color: rgba(248, 250, 252, 0.78);
    }
    html[data-tone="light"] .task-card.is-important .task-check {
      border-color: rgba(248, 250, 252, 0.78);
      color: #f8fafc;
    }
    html[data-tone="light"] .task-card.is-important .task-working-btn,
    html[data-tone="light"] .task-card.is-important .task-star-btn {
      background: rgba(255, 255, 255, 0.16);
      border-color: rgba(255, 255, 255, 0.42);
      color: #f8fafc;
    }
    html[data-tone="light"] .task-card.is-important .task-working-btn.is-active {
      background: var(--accent);
      border-color: #ffffff;
      color: #ffffff;
    }
    html[data-tone="light"] .task-card.is-important .task-star-btn.is-favorite {
      background: rgba(255, 255, 255, 0.24);
      border-color: rgba(255, 255, 255, 0.55);
      color: #facc15;
    }

    html[data-tone="light"][data-mode="work"] #today-page .task-card.is-important {
      background: rgba(95, 22, 26, 0.86);
    }
    html[data-mode="work"] .settings-fab {
      border-color: rgba(248, 113, 113, 0.34);
      background: rgba(52, 16, 22, 0.7);
    }
    .work-mode-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-top: 8px;
      padding: 4px 12px;
      border-radius: var(--radius-pill);
      background: rgba(220, 38, 38, 0.24);
      border: 1px solid rgba(248, 113, 113, 0.5);
      color: #fee2e2;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      cursor: pointer;
    }
    html[data-tone="light"] .work-mode-badge {
      color: #991b1b;
      background: rgba(254, 226, 226, 0.9);
      border-color: rgba(220, 38, 38, 0.4);
    }

    html[data-tone="light"] {
      --bg-surface: rgba(255, 255, 255, 0.78);
      --bg-drawer: rgba(248, 250, 252, 0.96);
      --bg-input: rgba(15, 23, 42, 0.06);
      --bg-hover: rgba(15, 23, 42, 0.12);
      --text: #0f172a;
      --text-muted: #475569;
      --hairline: rgba(15, 23, 42, 0.14);
      --hairline-strong: rgba(15, 23, 42, 0.26);
      --shadow-glass: 0 12px 32px rgba(15, 23, 42, 0.14);
    }

    .work-mode-card {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 12px;
      border-radius: 20px;
      background: var(--bg-input);
      border: 1px solid var(--hairline);
    }

    *, *::before, *::after { box-sizing: border-box; }

    html, body {
      margin: 0;
      padding: 0;
      width: 100%;
      height: 100%;
      overflow: hidden;
      font-family: "Inter", "Segoe UI Variable", "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: var(--text);
      background: #020617;
      -webkit-tap-highlight-color: transparent;
    }

    button, input, select, textarea { font-family: inherit; color: inherit; }
    button { cursor: pointer; }
    .is-hidden { display: none !important; }

    #splash-screen {
      position: fixed;
      inset: 0;
      z-index: 120;
      background: #020617;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      transition: opacity 480ms cubic-bezier(0.22, 1, 0.36, 1), visibility 480ms ease;
    }
    #splash-screen::before,
    #splash-screen::after {
      content: "";
      position: absolute;
      width: 140vmax;
      height: 140vmax;
      border-radius: 42%;
      pointer-events: none;
      filter: blur(56px);
      opacity: 0.72;
      mix-blend-mode: screen;
    }
    #splash-screen::before {
      top: -45%;
      left: -35%;
      background: radial-gradient(circle at 30% 35%, rgba(56, 189, 248, 0.65), rgba(129, 140, 248, 0.42) 45%, transparent 72%);
      animation: splashFlowA 9s ease-in-out infinite alternate;
    }
    #splash-screen::after {
      bottom: -50%;
      right: -35%;
      background: radial-gradient(circle at 65% 60%, rgba(232, 121, 249, 0.55), rgba(45, 212, 191, 0.45) 48%, transparent 74%);
      animation: splashFlowB 11s ease-in-out infinite alternate;
    }
    @keyframes splashFlowA {
      0%   { transform: translate3d(-4%, -3%, 0) rotate(0deg) scale(1); }
      50%  { transform: translate3d(8%, 6%, 0) rotate(18deg) scale(1.08); }
      100% { transform: translate3d(3%, -5%, 0) rotate(32deg) scale(0.98); }
    }
    @keyframes splashFlowB {
      0%   { transform: translate3d(5%, 4%, 0) rotate(0deg) scale(1.04); }
      50%  { transform: translate3d(-9%, -5%, 0) rotate(-22deg) scale(1.12); }
      100% { transform: translate3d(-2%, 6%, 0) rotate(-36deg) scale(1); }
    }
    #splash-screen.is-done {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .splash-logo {
      position: relative;
      z-index: 2;
      width: min(82vw, 360px);
      height: auto;
      display: block;
    }
    .splash-logo .logo-wordmark { fill: #f8fafc; }

    .app-page {
      position: relative;
      z-index: 10;
      width: 100%;
      height: 100dvh;
      max-width: 720px;
      margin: 0 auto;
      background: transparent;
      display: flex;
      flex-direction: column;
      padding-left: max(16px, env(safe-area-inset-left, 0px));
      padding-right: max(16px, env(safe-area-inset-right, 0px));
    }

    .header {
      flex-shrink: 0;
      padding-top: calc(20px + env(safe-area-inset-top, 0px));
      padding-bottom: 20px;
      padding-right: 196px;
    }
    .header-date {
      margin: 0;
      font-size: clamp(42px, 8vw, 56px);
      font-weight: 350;
      letter-spacing: -0.04em;
      line-height: 1.04;
      color: var(--text);
    }
    .header-sub {
      margin: 6px 0 0;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-muted);
    }
    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 10px;
    }

    .top-actions-fab {
      position: fixed;
      top: calc(18px + env(safe-area-inset-top, 0px));
      right: max(20px, env(safe-area-inset-right, 0px));
      z-index: 40;
      display: inline-flex;
      align-items: center;
      gap: 12px;
    }
    .settings-fab {
      position: static;
      width: 52px;
      height: 52px;
      border-radius: 50%;
      border: 1px solid var(--hairline-strong);
      background: var(--bg-surface);
      color: var(--text);
      backdrop-filter: blur(18px) saturate(140%);
      -webkit-backdrop-filter: blur(18px) saturate(140%);
      box-shadow: var(--shadow-glass);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: transform 150ms ease, border-color 150ms ease, background 150ms ease;
    }
    .settings-fab:hover { transform: scale(1.04); }

    .text-area { min-height: 84px; resize: vertical; border-radius: 22px; }
    .subtask-list { display: flex; flex-direction: column; gap: 8px; }
    .subtask-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      border-radius: var(--radius-pill);
      background: var(--bg-input);
      border: 1px solid var(--hairline);
    }
    .subtask-check {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1.8px solid var(--hairline-strong);
      background: transparent;
      color: var(--accent-ink);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      padding: 0;
    }
    .subtask-check.is-checked { background: var(--accent); border-color: var(--accent); }
    .subtask-text {
      flex: 1 1 auto;
      min-width: 0;
      border: none;
      outline: none;
      background: transparent;
      color: var(--text);
      font-size: 16px;
    }
    .subtask-text.is-done { text-decoration: line-through; opacity: 0.6; }

    #today-page .task-scroll {
      flex: 1 1 0;
      min-height: 0;
      overflow-y: auto;
      overflow-x: hidden;
      padding-bottom: 84px;
      gap: 18px;
      display: flex;
      flex-direction: column;
    }
    #today-page .pinned-important {
      flex: 0 1 auto;
      min-height: 0;
      max-height: 32dvh;
      overflow-y: auto;
      overflow-x: hidden;
      margin-bottom: 14px;
    }
    #today-page #workingOnSection { flex: 0 0 auto; margin-bottom: 14px; }
    #today-page #todayTasksSection { flex: 0 0 auto; }
    .section-group-label { display: none; }
    .task-stack, #importantSection .task-stack {
      display: flex;
      flex-direction: column;
      background: transparent;
    }
    .task-swipe-wrap { position: relative; background: transparent; }
    .task-swipe-wrap + .task-swipe-wrap { border-top: 1px solid var(--hairline); }
    .task-card {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 12px 14px;
      background: rgba(15, 23, 42, 0.75);
      backdrop-filter: blur(12px) saturate(120%);
      -webkit-backdrop-filter: blur(12px) saturate(120%);
      user-select: none;
      -webkit-user-select: none;
    }
    html[data-tone="light"] .task-card { background: rgba(255, 255, 255, 0.79); }
    .task-card.is-important { background: rgba(248, 250, 252, 0.85); color: #0f172a; }
    html[data-tone="light"] .task-card.is-important { background: rgba(15, 23, 42, 0.85); color: #f8fafc; }
    .task-card.is-important .task-title-input { color: #0f172a; }
    html[data-tone="light"] .task-card.is-important .task-title-input { color: #f8fafc; }
    .task-card.is-selected { background: rgba(148, 163, 184, 0.78); filter: brightness(1.13); }
    .task-card.is-dragging {
      opacity: 0.96;
      z-index: 20;
      touch-action: none;
      transform: scale(1.02) translateY(-2px);
    }
    .task-drag-handle {
      width: 24px;
      height: 30px;
      border: none;
      background: transparent;
      color: var(--text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      touch-action: none;
      padding: 0;
    }
    .task-check {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 1.8px solid var(--hairline-strong);
      background: transparent;
      color: var(--accent-ink);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .task-check.is-checked { background: var(--accent); border-color: var(--accent); }
    .task-check.priority-low { border-color: #38bdf8; }
    .task-check.priority-medium { border-color: #f59e0b; }
    .task-check.priority-high { border-color: var(--danger); }
    .task-body { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 2px; cursor: pointer; }
    .task-title-input { width: 100%; border: none; outline: none; background: transparent; color: var(--text); font-size: 15px; font-weight: 500; padding: 0; }
    .task-card.is-completed .task-title-input { text-decoration: line-through; opacity: 0.72; }
    .task-note { font-size: 12px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .task-meta { display: flex; align-items: center; gap: 6px; margin-top: 2px; }
    .meta-badge { font-size: 11px; font-weight: 600; color: var(--text-muted); padding: 1px 8px; border-radius: var(--radius-pill); background: var(--bg-input); }
    .task-star-btn, .task-working-btn {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      border: 1px solid var(--hairline);
      background: var(--bg-input);
      color: var(--text-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      padding: 0;
    }
    .task-working-btn.is-active { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
    .task-star-btn.is-favorite { color: #facc15; border-color: rgba(250, 204, 21, 0.45); }
    .empty-state { text-align: center; padding: 36px 20px; font-size: 14px; color: var(--text-muted); }

    #today-page .quick-add {
      position: fixed;
      left: 50%;
      bottom: 0;
      transform: translateX(-50%);
      width: calc(100% - 32px);
      max-width: 688px;
      margin: 0 0 calc(16px + env(safe-area-inset-bottom, 0px));
      z-index: 55;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 10px 8px 16px;
      background: #0f172a;
      color: var(--text);
      border: 1px solid var(--hairline-strong);
      backdrop-filter: blur(18px) saturate(140%);
      -webkit-backdrop-filter: blur(18px) saturate(140%);
      box-shadow: var(--shadow-glass);
    }
    html[data-tone="light"] #today-page .quick-add { background: #ffffff; }
    .quick-add-input { flex: 1 1 auto; min-width: 0; border: none; outline: none; background: transparent; color: var(--text); font-size: 15px; }
    .quick-add-icon-btn, .quick-add-star {
      width: 38px; height: 38px; border-radius: 50%; border: 1px solid var(--hairline);
      background: var(--bg-input); color: var(--text); display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
    }
    #quickAddPlusBtn { border: none; }
    .quick-add-star.is-active { background: var(--bg-hover); border-color: var(--hairline-strong); }

    .pill-btn {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      padding: 10px 16px; border-radius: var(--radius-pill); border: 1px solid var(--hairline-strong);
      background: var(--bg-input); color: var(--text); font-size: 14px; font-weight: 600;
    }
    .pill-btn-sm { padding: 6px 12px; font-size: 12px; }
    .pill-btn-danger { color: #fecaca; background: rgba(239, 68, 68, 0.24); border-color: rgba(239, 68, 68, 0.45); }
    #toggleWorkingOnBtn[aria-pressed="false"] { opacity: 0.52; }

    .field-label { display: block; font-size: 12px; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 6px; }
    .text-input, .select-input, .text-area {
      width: 100%; padding: 11px 16px; border-radius: var(--radius-pill);
      border: 1px solid var(--hairline); background: var(--bg-input); color: var(--text); font-size: 14px; outline: none;
    }
    .routine-page { overflow-y: auto; gap: 14px; padding-top: calc(18px + env(safe-area-inset-top, 0px)); padding-bottom: 28px; z-index: 20; }
    #archive-page { padding-top: calc(18px + env(safe-area-inset-top, 0px)); }
    .archive-back-btn { width: 36px; height: 36px; border-radius: 50%; border: none; background: transparent; color: var(--text); display: inline-flex; align-items: center; justify-content: center; padding: 0; }
    .glass-card { display: flex; flex-direction: column; gap: 12px; padding: 16px; border-radius: 28px; background: #0f172a; border: 1px solid var(--hairline); box-shadow: var(--shadow-glass); }
    html[data-tone="light"] .glass-card { background: #ffffff; }
    .routine-item { display: flex; align-items: center; gap: 10px; padding: 10px 14px; border-radius: 20px; background: var(--bg-input); border: 1px solid var(--hairline); }
    .row-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .weekday-row { display: flex; gap: 6px; flex-wrap: wrap; }
    .day-chip { width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--hairline); background: var(--bg-input); font-size: 12px; font-weight: 700; }
    .day-chip.is-active { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
    .cal-trigger-btn { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 11px 16px; border-radius: var(--radius-pill); border: 1px solid var(--hairline); background: var(--bg-input); font-size: 14px; }
    .mini-calendar-popover { margin-top: 8px; padding: 12px; border-radius: 22px; background: var(--bg-drawer); border: 1px solid var(--hairline-strong); }
    .mini-calendar-header { display: flex; align-items: center; justify-content: space-between; font-size: 12px; font-weight: 700; margin-bottom: 8px; }
    .mini-calendar-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; }
    .mini-cal-day { aspect-ratio: 1; border-radius: 50%; border: none; background: transparent; font-size: 12px; }
    .mini-cal-day.is-selected { background: var(--accent); color: var(--accent-ink); font-weight: 700; }

    .drawer-backdrop { position: fixed; inset: 0; z-index: 60; display: flex; justify-content: flex-end; background: rgba(2, 6, 23, 0.45); backdrop-filter: blur(6px); }
    .drawer-panel { width: min(100vw, 420px); height: 100%; overflow-y: auto; padding: calc(20px + env(safe-area-inset-top, 0px)) 18px calc(24px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; gap: 16px; background: var(--bg-drawer); border-left: 1px solid var(--hairline-strong); }
    .drawer-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .drawer-title { margin: 0; font-size: 22px; font-weight: 600; }
    .detail-unboxed-title { width: 100%; border: none; outline: none; background: transparent; font-size: 22px; font-weight: 600; padding: 4px 0; }
    .priority-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 6px; }
    .priority-btn { padding: 8px 6px; border-radius: var(--radius-pill); border: 1px solid var(--hairline); background: var(--bg-input); font-size: 12px; font-weight: 600; }
    .priority-btn.is-active { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
    .preset-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; justify-items: center; }
    .preset-btn { position: relative; width: 68px; height: 68px; border-radius: 50%; border: none; padding: 0; outline: 1.5px solid var(--hairline-strong); outline-offset: -1.5px; }
    .preset-btn.is-active { outline: 2px solid #ffffff; outline-offset: -2px; box-shadow: 0 0 0 2px var(--accent); }
    .sound-theme-grid { display: flex; flex-wrap: wrap; gap: 8px; }
    .sound-theme-btn { padding: 8px 14px; border-radius: var(--radius-pill); border: 1px solid var(--hairline); background: var(--bg-input); font-size: 13px; font-weight: 600; }
    .sound-theme-btn.is-active { background: var(--accent); color: var(--accent-ink); border-color: var(--accent); }
    .link-list { list-style: none; margin: 6px 0 0; padding: 0; display: flex; flex-direction: column; gap: 6px; font-size: 13px; }
    .link-list a { color: #93c5fd; word-break: break-all; }

    #toast {
      position: fixed; left: 50%; bottom: calc(96px + env(safe-area-inset-bottom, 0px));
      transform: translateX(-50%) translateY(12px); z-index: 100; padding: 9px 16px;
      border-radius: var(--radius-pill); background: var(--bg-drawer); color: var(--text);
      border: 1px solid var(--hairline-strong); font-size: 13px; font-weight: 600;
      opacity: 0; pointer-events: none; transition: opacity 200ms ease, transform 200ms ease;
    }
    #toast.is-visible { opacity: 1; transform: translateX(-50%) translateY(0); }
    .flex-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .grow { flex: 1 1 auto; min-width: 0; }

    #app-bg-layer, #app-bg-gamer-grid, #app-bg-clouds, #app-bg-mountains, #bg-accent-ripple {
      position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none;
    }
    #app-bg-layer { z-index: 0; background-size: cover; background-position: center; background-color: #020617; }
    #app-bg-gamer-grid { z-index: 1; top: 66.25%; height: 33.75%; overflow: hidden; }
    #app-bg-clouds { z-index: 2; overflow: hidden; }
    #app-bg-mountains { z-index: 3; top: auto; bottom: 0; height: 320px; background: linear-gradient(to top, #020617 0%, #020617 18%, transparent 100%); }
    #bg-accent-ripple { z-index: 4; overflow: hidden; }
    .accent-ripple-wave {
      position: absolute; border-radius: 50%; transform: translate(-50%, -50%) scale(0);
      background: var(--ripple-color, var(--accent)); opacity: 0.45;
      animation: rippleExpand 680ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
    }
    @keyframes rippleExpand { to { transform: translate(-50%, -50%) scale(1); opacity: 0; } }
    @keyframes auroraDrift { from { background-position: 20% 35%; } to { background-position: 80% 65%; } }
    #app-bg-layer.is-aurora-animated { background-size: 115% 115%; animation: auroraDrift 22s ease-in-out infinite alternate; }
    @keyframes obsidianShift { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
    #app-bg-layer.is-obsidian-animated { background-image: linear-gradient(125deg, #020617, #1e1b4b, #065f46, #1d4ed8); background-size: 300% 300%; animation: obsidianShift 18s ease-in-out infinite alternate; }
    @keyframes forestDrift {
      0%   { background-position: 0% 50%; filter: brightness(0.92) saturate(1.05); }
      50%  { background-position: 100% 50%; filter: brightness(1.18) saturate(1.3); }
      100% { background-position: 0% 50%; filter: brightness(0.92) saturate(1.05); }
    }
    #app-bg-layer.is-forest-animated {
      background-size: 135% 135%;
      animation: forestDrift 10s ease-in-out infinite;
    }
    @keyframes starryDrift { from { background-position: 0 0; } to { background-position: 360px 360px; } }
    #app-bg-layer.is-starry-animated { background-color: #050814; background-size: 360px 360px; background-repeat: repeat; animation: starryDrift 60s linear infinite; }
    @keyframes prismDrift { from { background-position: 0 0; } to { background-position: 320px 320px; } }
    #app-bg-layer.is-prism-animated { background-color: #f1f5f9; background-size: 320px 320px; background-repeat: repeat; animation: prismDrift 36s linear infinite; }
    @keyframes zigzagDrift { from { background-position: 0 0; } to { background-position: 240px 300px; } }
    #app-bg-layer.is-zigzag-animated { background-color: #fff; background-size: 240px 300px; background-repeat: repeat; animation: zigzagDrift 24s linear infinite; }
    .gamer-grid-line { transform-box: fill-box; transform-origin: center top; animation: gamerGridMove 2.5s linear infinite; }
    @keyframes gamerGridMove { 0% { transform: translateY(0) scaleY(0.25); opacity: 0; } 15% { opacity: 0.9; } 100% { transform: translateY(270px) scaleY(1.2); opacity: 0.95; } }
    .cloud-band { position: absolute; left: 0; width: 200%; height: 120px; }
    .cloud-band--slow { top: 10%; animation: cloudDrift 48s linear infinite; }
    .cloud-band--mid { top: 32%; animation: cloudDrift 34s linear infinite reverse; }
    .cloud-band--fast { top: 58%; animation: cloudDrift 24s linear infinite; }
    @keyframes cloudDrift { from { transform: translate3d(0, 0, 0); } to { transform: translate3d(-50%, 0, 0); } }
    .task-scroll, .routine-page, .drawer-panel, .completed-list { scrollbar-width: none; -ms-overflow-style: none; }
    .task-scroll::-webkit-scrollbar, .routine-page::-webkit-scrollbar, .drawer-panel::-webkit-scrollbar { display: none; }
  </style>
</head>
<body>
  <div id="app-bg-layer" aria-hidden="true"></div>
  <div id="app-bg-gamer-grid" class="is-hidden" aria-hidden="true"></div>
  <div id="app-bg-clouds" aria-hidden="true"></div>
  <div id="app-bg-mountains" class="is-hidden" aria-hidden="true"></div>
  <div id="bg-accent-ripple" aria-hidden="true"></div>

  <div id="splash-screen" role="status" aria-label="Loading KINETA" style="opacity:1;visibility:visible;">
    <svg class="splash-logo" viewBox="0 0 280 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <polygon points="106,46 124,31 140,41 157,26 175,46" fill="#f8fafc" />
      <text class="logo-wordmark" x="140" y="76" text-anchor="middle" font-family="Inter, 'Segoe UI Variable', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="0.14em">KINETA</text>
    </svg>
  </div>

  <div class="top-actions-fab" role="group" aria-label="App actions">
    <button id="archiveTopBtn" type="button" class="settings-fab" aria-label="Open Archive" title="Archive">
      <svg class="archive-box-icon" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="21 8 21 21 3 21 3 8"></polyline>
        <rect x="1" y="3" width="22" height="5"></rect>
        <line x1="10" y1="12" x2="14" y2="12"></line>
      </svg>
      <svg class="archive-home-icon is-hidden" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M3 10.5L12 3l9 7.5"></path>
        <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"></path>
      </svg>
    </button>

    <button id="fullscreenTopBtn" type="button" class="settings-fab" aria-label="Enter full screen" title="Full screen">
      <svg class="fullscreen-expand-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
      </svg>
      <svg class="fullscreen-collapse-icon is-hidden" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"></path>
      </svg>
    </button>

    <button id="settingsBtn" type="button" class="settings-fab" aria-label="Open Settings">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="3"></circle>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
      </svg>
    </button>
  </div>

  <main id="today-page" class="app-page">
    <header class="header">
      <h1 id="headerDate" class="header-date">Monday, Dec 21</h1>
      <p id="syncStatusSub" class="header-sub">Local · Offline-ready</p>
      <div id="workModeBadge" class="work-mode-badge is-hidden" aria-live="polite" title="Tap to switch to Personal Mode for 1 minute">Work Mode</div>
      <div id="selectionBar" class="header-actions is-hidden" aria-live="polite">
        <span id="selectionCount" class="meta-badge">0 selected</span>
        <button id="deleteSelectedBtn" type="button" class="pill-btn pill-btn-sm pill-btn-danger">Delete selected</button>
        <button id="clearSelectionBtn" type="button" class="pill-btn pill-btn-sm">Cancel</button>
      </div>
    </header>

    <section id="importantSection" class="pinned-important is-hidden" aria-label="Important tasks">
      <div class="section-group-label">Important</div>
      <div id="importantList" class="task-stack"></div>
    </section>

    <div class="task-scroll" aria-label="Scrollable tasks">
      <div id="workingOnSection" class="is-hidden">
        <div class="section-group-label">Working On</div>
        <div id="workingOnList" class="task-stack"></div>
      </div>
      <div id="todayTasksSection" class="is-hidden">
        <div class="section-group-label">Today</div>
        <div id="taskList" class="task-stack"></div>
      </div>
      <div id="emptyState" class="empty-state is-hidden">All clear for today. Type below and press Enter to add a task.</div>
    </div>

    <form id="quickAddForm" class="quick-add" autocomplete="off">
      <input id="quickAddInput" type="text" class="quick-add-input" placeholder="+ Add a task and press Enter..." />
      <button id="quickAddPlusBtn" type="submit" class="quick-add-icon-btn" aria-label="Add task" title="Add task">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
      </button>
      <button id="quickAddStarBtn" type="button" class="quick-add-star" aria-label="Mark as important" aria-pressed="false" title="Important">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      </button>
      <button id="quickAddBtn" type="button" class="quick-add-icon-btn" aria-label="Make routine" title="Make routine">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="17 1 21 5 17 9"></polyline>
          <path d="M3 11V9a4 4 0 0 1 4-4h14"></path>
          <polyline points="7 23 3 19 7 15"></polyline>
          <path d="M21 13v2a4 4 0 0 1-4 4H3"></path>
        </svg>
      </button>
    </form>
  </main>

  <section id="routine-page" class="app-page routine-page is-hidden" aria-label="Routines">
    <div class="drawer-header">
      <h2 class="drawer-title">Routines</h2>
      <button id="routineBackBtn" type="button" class="pill-btn pill-btn-sm">Back</button>
    </div>

    <form id="routineForm" class="glass-card" autocomplete="off">
      <div>
        <label class="field-label" for="routineTitleInput">Routine Title</label>
        <input id="routineTitleInput" type="text" class="text-input" placeholder="e.g., Morning walk" required />
      </div>
      <div>
        <label class="field-label" for="routineNoteInput">Note (optional)</label>
        <input id="routineNoteInput" type="text" class="text-input" placeholder="Short description" />
      </div>
      <div class="row-2">
        <div>
          <label class="field-label" for="routineFreqSelect">Frequency</label>
          <select id="routineFreqSelect" class="select-input">
            <option value="daily">Daily</option>
            <option value="weekly">Weekly</option>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </div>
        <div id="routineMonthDayWrap" class="is-hidden">
          <label class="field-label" for="routineMonthDayTrigger">Day of Month</label>
          <input id="routineMonthDayInput" type="hidden" value="1" />
          <button id="routineMonthDayTrigger" type="button" class="cal-trigger-btn" aria-expanded="false" aria-controls="miniCalendarPopover">
            <span id="routineMonthDayLabel">Day 1</span>
          </button>
          <div id="miniCalendarPopover" class="mini-calendar-popover is-hidden" role="dialog" aria-label="Select day of month">
            <div class="mini-calendar-header">
              <span>Pick Day (1–31)</span>
              <button id="miniCalCloseBtn" type="button" class="pill-btn pill-btn-sm">Done</button>
            </div>
            <div id="miniCalendarGrid" class="mini-calendar-grid"></div>
          </div>
        </div>
      </div>

      <div id="routineWeekdaysWrap" class="is-hidden">
        <span class="field-label">Days of Week</span>
        <div class="weekday-row" id="routineWeekdays">
          <button type="button" class="day-chip" data-day="0">S</button>
          <button type="button" class="day-chip" data-day="1">M</button>
          <button type="button" class="day-chip" data-day="2">T</button>
          <button type="button" class="day-chip" data-day="3">W</button>
          <button type="button" class="day-chip" data-day="4">T</button>
          <button type="button" class="day-chip" data-day="5">F</button>
          <button type="button" class="day-chip" data-day="6">S</button>
        </div>
      </div>

      <div id="routineYearlyWrap" class="row-2 is-hidden">
        <div>
          <label class="field-label" for="routineYearMonthSelect">Month</label>
          <select id="routineYearMonthSelect" class="select-input"></select>
        </div>
        <div>
          <label class="field-label" for="routineYearDayInput">Day</label>
          <input id="routineYearDayInput" type="number" min="1" max="31" value="1" class="text-input" />
        </div>
      </div>

      <button type="submit" class="pill-btn">Save Routine</button>
    </form>

    <div class="glass-card">
      <div class="field-label" style="margin:0;">Active Routines</div>
      <div id="routineList" style="display:flex;flex-direction:column;gap:8px;"></div>
    </div>
  </section>

  <section id="archive-page" class="app-page routine-page is-hidden" aria-label="Archive">
    <div class="drawer-header">
      <div class="flex-row">
        <button id="archiveBackBtn" type="button" class="archive-back-btn" aria-label="Back to Today" title="Back">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
        </button>
        <h2 id="archiveTitle" class="drawer-title">Archive (0)</h2>
      </div>
      <button id="clearArchivePageBtn" type="button" class="pill-btn pill-btn-sm pill-btn-danger">Clear all</button>
    </div>

    <div class="glass-card">
      <div id="archiveList" style="display:flex;flex-direction:column;gap:8px;"></div>
    </div>
  </section>

  <div id="detail-drawer" class="drawer-backdrop is-hidden" role="dialog" aria-modal="true" aria-label="Task Details">
    <div class="drawer-panel">
      <div class="drawer-header">
        <span class="field-label" style="margin:0;">Task Details</span>
        <div class="flex-row">
          <button id="drawerEditToggleBtn" type="button" class="pill-btn pill-btn-sm">Edit</button>
          <button id="drawerCloseBtn" type="button" class="pill-btn pill-btn-sm">Done</button>
        </div>
      </div>

      <input id="drawerTitleInput" type="text" class="detail-unboxed-title" placeholder="Task title" />

      <div>
        <label class="field-label" for="drawerNoteInput">Notes</label>
        <textarea id="drawerNoteInput" class="text-area" placeholder="Add details..."></textarea>
      </div>

      <div>
        <span class="field-label">Priority</span>
        <div class="priority-row" id="drawerPriorityRow">
          <button type="button" class="priority-btn" data-priority="none">None</button>
          <button type="button" class="priority-btn" data-priority="low">Low</button>
          <button type="button" class="priority-btn" data-priority="medium">Med</button>
          <button type="button" class="priority-btn" data-priority="high">High</button>
        </div>
      </div>

      <div>
        <div class="drawer-header" style="margin-bottom:8px;">
          <span class="field-label" style="margin:0;">Subtasks</span>
          <button id="drawerAddSubtaskBtn" type="button" class="pill-btn pill-btn-sm">+ Add</button>
        </div>
        <div id="drawerSubtaskList" class="subtask-list"></div>
      </div>

      <div id="drawerRoutinePanel" class="glass-card is-hidden" style="box-shadow:none;">
        <div class="field-label" style="margin:0;">Repeat Routine</div>
        <div class="flex-row">
          <button id="drawerOpenRoutinesBtn" type="button" class="pill-btn pill-btn-sm">Open Routines</button>
        </div>
      </div>

      <div style="margin-top:auto;">
        <button id="drawerDeleteTaskBtn" type="button" class="pill-btn pill-btn-danger" style="width:100%;">Delete Task</button>
      </div>
    </div>
  </div>

  <div id="settings-drawer" class="drawer-backdrop is-hidden" role="dialog" aria-modal="true" aria-label="Settings">
    <div class="drawer-panel">
      <div class="drawer-header">
        <h2 class="drawer-title">Settings</h2>
        <button id="settingsCloseBtn" type="button" class="pill-btn pill-btn-sm">Done</button>
      </div>

      <div>
        <button id="openRoutinesFromSettingsBtn" type="button" class="pill-btn" style="width:100%;">Routines</button>
      </div>

      <div>
        <span class="field-label">Background</span>
        <div id="bgPresetGrid" class="preset-grid"></div>
      </div>

      <div>
        <span class="field-label">Custom Wallpaper</span>
        <button id="uploadCustomBgBtn" type="button" class="pill-btn" style="width:100%;">Upload Image</button>
        <input id="uploadCustomBgInput" type="file" accept="image/*" class="is-hidden" />
      </div>

      <div>
        <span class="field-label">Sound Theme</span>
        <div id="soundThemeGrid" class="sound-theme-grid"></div>
      </div>

      <div>
        <button id="toggleWorkingOnBtn" type="button" class="pill-btn" style="width:100%;" aria-pressed="true">Working On: Enabled</button>
      </div>

      <div class="work-mode-card">
        <div class="drawer-header">
          <span class="field-label" style="margin:0;">Work Mode</span>
          <button id="workModeManualBtn" type="button" class="pill-btn pill-btn-sm">Auto</button>
        </div>
        <label class="flex-row" style="justify-content:space-between;font-size:13px;cursor:pointer;">
          <span>Auto-switch on schedule</span>
          <input id="workModeEnabledInput" type="checkbox" style="width:18px;height:18px;accent-color:#ef4444;" />
        </label>
        <div class="row-2">
          <div>
            <label class="field-label" for="workSchedStartInput">Start</label>
            <input id="workSchedStartInput" type="time" class="text-input" value="09:00" />
          </div>
          <div>
            <label class="field-label" for="workSchedEndInput">End</label>
            <input id="workSchedEndInput" type="time" class="text-input" value="17:00" />
          </div>
        </div>
        <div>
          <span class="field-label">Work Days</span>
          <div class="weekday-row" id="workDaysRow">
            <button type="button" class="day-chip" data-day="0">S</button>
            <button type="button" class="day-chip" data-day="1">M</button>
            <button type="button" class="day-chip" data-day="2">T</button>
            <button type="button" class="day-chip" data-day="3">W</button>
            <button type="button" class="day-chip" data-day="4">T</button>
            <button type="button" class="day-chip" data-day="5">F</button>
            <button type="button" class="day-chip" data-day="6">S</button>
          </div>
        </div>
      </div>

      <div>
        <button id="fullscreenBtn" type="button" class="pill-btn" style="width:100%;">Full Screen</button>
      </div>

      <div class="flex-row">
        <button id="exportBackupBtn" type="button" class="pill-btn grow">Export Backup</button>
        <button id="importMenuToggleBtn" type="button" class="pill-btn grow" aria-expanded="false" aria-controls="importSyncMenu">Import &amp; Sync</button>
      </div>

      <div id="importSyncMenu" class="work-mode-card is-hidden">
        <button id="importBackupBtn" type="button" class="pill-btn" style="width:100%;">Import Backup (JSON)</button>
        <input id="importBackupInput" type="file" accept="application/json" class="is-hidden" />

        <div style="height:1px;background:var(--hairline);margin:2px 0;"></div>

        <span class="field-label" style="margin:0;">TODOSYNC KV Cloud Sync</span>
        <div>
          <label class="field-label" for="syncWorkerUrlInput">Worker URL</label>
          <input id="syncWorkerUrlInput" type="url" class="text-input" placeholder="https://your-worker.workers.dev" />
        </div>
        <div class="row-2">
          <div>
            <label class="field-label" for="syncKeyPersonalInput">Personal Key</label>
            <input id="syncKeyPersonalInput" type="text" class="text-input" value="kineta-personal" />
          </div>
          <div>
            <label class="field-label" for="syncKeyWorkInput">Work Key</label>
            <input id="syncKeyWorkInput" type="text" class="text-input" value="kineta-work" />
          </div>
        </div>
        <div>
          <label class="field-label" for="syncTokenInput">Bearer Token (optional)</label>
          <input id="syncTokenInput" type="password" class="text-input" placeholder="Matches Worker SYNC_TOKEN" />
        </div>
        <div class="flex-row">
          <button id="saveSyncConfigBtn" type="button" class="pill-btn pill-btn-sm grow">Save Sync</button>
          <button id="syncNowBtn" type="button" class="pill-btn pill-btn-sm grow">Sync Now</button>
        </div>
      </div>
    </div>
  </div>

  <div id="toast" role="status" aria-live="polite"></div>

  <script>
    (function () {
      "use strict";

      const STORAGE_KEYS = {
        tasks: "kineta.tasks.v1",
        routines: "kineta.routines.v1",
        workTasks: "kineta.workTasks.v1",
        workRoutines: "kineta.workRoutines.v1",
        workSchedule: "kineta.workSchedule.v1",
        accent: "kineta.accent.v1",
        soundTheme: "kineta.soundTheme.v1",
        showWorkingOn: "kineta.showWorkingOn.v1",
        bg: "kineta.bg.v1",
        seededDefaults: "kineta.seededDefaults.v1",
        syncConfig: "kineta.syncConfig.v1",
        syncMeta: "kineta.syncMeta.v1"
      };

      const SOUND_THEMES = [
        { key: "bubble", label: "Bubble" },
        { key: "marimba", label: "Marimba" },
        { key: "bell", label: "Bell" },
        { key: "retro", label: "Retro" },
        { key: "muted", label: "Muted" }
      ];

      const MONTHS = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];

      const BG_PRESETS = [
        { key: "aurora-rift", label: "Aurora Rift", tone: "dark" },
        { key: "obsidian",    label: "Obsidian",    tone: "dark" },
        { key: "deep-forest", label: "Deep Forest", tone: "dark" },
        { key: "starry-sky",  label: "Starry Sky",  tone: "dark" },
        { key: "gamer",       label: "Gamer",       tone: "dark" },
        { key: "zigzag",      label: "ZigZag",      tone: "light" },
        { key: "bauhaus",     label: "Bauhaus",     tone: "light" },
        { key: "prism-grid",  label: "Prism Grid",  tone: "light" }
      ];

      function svgToDataUri(svg) {
        return 'url("data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg) + '")';
      }

      function buildAuroraRiftSvg() {
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1400 900" preserveAspectRatio="xMidYMid slice">' +
          '<defs>' +
          '<linearGradient id="arSky" x1="0" y1="0" x2="0.8" y2="1">' +
          '<stop offset="0%" stop-color="#040814"/>' +
          '<stop offset="48%" stop-color="#0a1630"/>' +
          '<stop offset="100%" stop-color="#170d2e"/>' +
          '</linearGradient>' +
          '<radialGradient id="arPoolTeal" cx="24%" cy="28%" r="42%">' +
          '<stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.34"/>' +
          '<stop offset="55%" stop-color="#0ea5e9" stop-opacity="0.12"/>' +
          '<stop offset="100%" stop-color="#0ea5e9" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<radialGradient id="arPoolViolet" cx="76%" cy="34%" r="46%">' +
          '<stop offset="0%" stop-color="#a855f7" stop-opacity="0.32"/>' +
          '<stop offset="58%" stop-color="#ec4899" stop-opacity="0.1"/>' +
          '<stop offset="100%" stop-color="#ec4899" stop-opacity="0"/>' +
          '</radialGradient>' +
          '<linearGradient id="arRibbonA" x1="0" y1="0" x2="1" y2="0">' +
          '<stop offset="0%" stop-color="#34d399" stop-opacity="0"/>' +
          '<stop offset="28%" stop-color="#2dd4bf" stop-opacity="0.48"/>' +
          '<stop offset="62%" stop-color="#38bdf8" stop-opacity="0.42"/>' +
          '<stop offset="100%" stop-color="#818cf8" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<linearGradient id="arRibbonB" x1="0" y1="0" x2="1" y2="0.2">' +
          '<stop offset="0%" stop-color="#c084fc" stop-opacity="0"/>' +
          '<stop offset="38%" stop-color="#e879f9" stop-opacity="0.34"/>' +
          '<stop offset="76%" stop-color="#60a5fa" stop-opacity="0.26"/>' +
          '<stop offset="100%" stop-color="#2dd4bf" stop-opacity="0"/>' +
          '</linearGradient>' +
          '<filter id="arBlur" x="-25%" y="-25%" width="150%" height="150%">' +
          '<feGaussianBlur stdDeviation="28"/>' +
          '</filter>' +
          '</defs>' +
          '<rect width="1400" height="900" fill="url(#arSky)"/>' +
          '<rect width="1400" height="900" fill="url(#arPoolTeal)"/>' +
          '<rect width="1400" height="900" fill="url(#arPoolViolet)"/>' +
          '<g filter="url(#arBlur)">' +
          '<path d="M-120,330 C160,130 420,460 720,250 C1020,40 1240,340 1520,180 L1520,420 C1230,520 990,260 700,430 C420,590 170,340 -120,500 Z" fill="url(#arRibbonA)"/>' +
          '<path d="M-90,510 C210,360 490,600 810,400 C1070,240 1250,490 1510,380 L1510,560 C1220,640 970,430 690,580 C430,710 170,560 -90,650 Z" fill="url(#arRibbonB)"/>' +
          '</g>' +
          '<g fill="#f8fafc" opacity="0.65">' +
          '<circle cx="140" cy="110" r="1.4"/><circle cx="310" cy="76" r="1.1"/><circle cx="520" cy="148" r="1.3"/>' +
          '<circle cx="760" cy="92" r="1.2"/><circle cx="990" cy="132" r="1.5"/><circle cx="1185" cy="84" r="1.1"/>' +
          '<circle cx="245" cy="240" r="1.0"/><circle cx="640" cy="215" r="1.2"/><circle cx="1090" cy="260" r="1.1"/>' +
          '</g>' +
          '</svg>';
      }

      function buildDeepForestSvg() {
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">' +
          '<defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#052e16"/><stop offset="100%" stop-color="#022c22"/>' +
          '</linearGradient></defs>' +
          '<rect width="1200" height="800" fill="url(#fg)"/>' +
          '<circle cx="920" cy="180" r="180" fill="#10b981" fill-opacity="0.08"/>' +
          '<path d="M0,560 Q300,480 620,560 T1200,520 L1200,800 L0,800 Z" fill="#064e3b" opacity="0.55"/>' +
          '<path d="M0,650 Q380,580 760,660 T1200,620 L1200,800 L0,800 Z" fill="#022c22" opacity="0.85"/>' +
          '</svg>';
      }

      function buildStarrySkySvg() {
        const stars = [
          [42, 38, 1.1, "sg-w"], [118, 92, 0.7, "sg-b"], [210, 44, 1.3, "sg-y"],
          [295, 110, 0.6, "sg-w"], [64, 168, 0.9, "sg-i"], [162, 198, 1.2, "sg-w"],
          [265, 184, 0.5, "sg-b"], [332, 224, 1.4, "sg-y"], [28, 286, 0.8, "sg-w"],
          [112, 310, 1.0, "sg-i"], [196, 276, 0.6, "sg-w"], [288, 326, 1.1, "sg-b"],
          [88, 128, 0.5, "sg-y"], [240, 134, 0.8, "sg-w"], [152, 62, 0.5, "sg-w"],
          [320, 42, 0.7, "sg-i"], [16, 108, 0.6, "sg-b"], [344, 152, 0.5, "sg-w"]
        ];
        const defs =
          '<defs>' +
          '<radialGradient id="sg-w"><stop offset="0%" stop-color="#ffffff" stop-opacity="0.45"/><stop offset="35%" stop-color="#ffffff" stop-opacity="0.16"/><stop offset="70%" stop-color="#ffffff" stop-opacity="0.04"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0"/></radialGradient>' +
          '<radialGradient id="sg-i"><stop offset="0%" stop-color="#e0e7ff" stop-opacity="0.42"/><stop offset="35%" stop-color="#a5b4fc" stop-opacity="0.15"/><stop offset="70%" stop-color="#818cf8" stop-opacity="0.04"/><stop offset="100%" stop-color="#818cf8" stop-opacity="0"/></radialGradient>' +
          '<radialGradient id="sg-b"><stop offset="0%" stop-color="#dbeafe" stop-opacity="0.42"/><stop offset="35%" stop-color="#93c5fd" stop-opacity="0.15"/><stop offset="70%" stop-color="#60a5fa" stop-opacity="0.04"/><stop offset="100%" stop-color="#60a5fa" stop-opacity="0"/></radialGradient>' +
          '<radialGradient id="sg-y"><stop offset="0%" stop-color="#fef9c3" stop-opacity="0.45"/><stop offset="35%" stop-color="#fde047" stop-opacity="0.14"/><stop offset="70%" stop-color="#facc15" stop-opacity="0.03"/><stop offset="100%" stop-color="#facc15" stop-opacity="0"/></radialGradient>' +
          '<filter id="starGlow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="3.4"/></filter>' +
          '</defs>';

        const nodes = stars.map(function (s) {
          const x = s[0], y = s[1], r = s[2], g = s[3];
          return '<circle cx="' + x + '" cy="' + y + '" r="' + (r * 7) + '" fill="url(#' + g + ')" filter="url(#starGlow)"/>' +
                 '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#ffffff" fill-opacity="0.95"/>';
        }).join("");

        return '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="360" viewBox="0 0 360 360">' + defs + nodes + '</svg>';
      }

      function buildStarryMountainsSvg() {
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 320" preserveAspectRatio="xMidYMax slice">' +
          '<defs>' +
          '<radialGradient id="cfHalo" cx="50%" cy="50%" r="50%">' +
          '<stop offset="0%" stop-color="#fb923c" stop-opacity="0.55"/>' +
          '<stop offset="45%" stop-color="#f97316" stop-opacity="0.18"/>' +
          '<stop offset="100%" stop-color="#f97316" stop-opacity="0"/>' +
          '</radialGradient>' +
          '</defs>' +
          '<polygon points="0,320 0,210 170,95 340,215 510,75 680,195 860,65 1040,185 1200,115 1200,320" fill="#1e1b4b"/>' +
          '<polygon points="510,75 568,116 530,112 510,126 490,114 452,120" fill="#c7d2fe" opacity="0.45"/>' +
          '<polygon points="860,65 920,106 882,102 860,118 836,104 800,112" fill="#c7d2fe" opacity="0.45"/>' +
          '<polygon points="0,320 0,255 120,155 290,260 440,185 595,222 725,222 860,165 1020,255 1160,175 1200,205 1200,320" fill="#0f172a"/>' +
          '<polygon points="120,155 168,185 140,182 120,196 102,184 78,190" fill="#94a3b8" opacity="0.32"/>' +
          '<polygon points="0,320 0,285 210,235 420,295 660,255 910,300 1200,248 1200,320" fill="#020617"/>' +
          '<rect x="0" y="300" width="1200" height="20" fill="#020617"/>' +
          '<circle class="cf-glow" cx="628" cy="214" r="46" fill="url(#cfHalo)"/>' +
          '<g transform="translate(650,214)">' +
          '<polygon points="0,10 18,-18 36,10" fill="#1e293b"/>' +
          '<polygon points="0,10 18,-18 12,10" fill="#334155"/>' +
          '<line x1="0" y1="10" x2="18" y2="-18" stroke="#fb923c" stroke-width="1.2" opacity="0.7"/>' +
          '<polygon points="12,10 18,-4 24,10" fill="#f59e0b" opacity="0.35"/>' +
          '<polygon points="15,10 18,1 21,10" fill="#fde047" opacity="0.45"/>' +
          '</g>' +
          '<g transform="translate(628,220)">' +
          '<line x1="-10" y1="3" x2="10" y2="-2" stroke="#78350f" stroke-width="2.6" stroke-linecap="round"/>' +
          '<line x1="-10" y1="-2" x2="10" y2="3" stroke="#92400e" stroke-width="2.6" stroke-linecap="round"/>' +
          '<path class="cf-flame-outer" d="M-6,0 Q0,-18 6,0 Q0,4 -6,0 Z" fill="#f97316"/>' +
          '<path class="cf-flame-inner" d="M-3,0 Q0,-11 3,0 Q0,2 -3,0 Z" fill="#fde047"/>' +
          '<path d="M-1.5,0 Q0,-5 1.5,0 Z" fill="#ffffff" opacity="0.85"/>' +
          '</g></svg>';
      }

      function buildZigZagSvg() {
        const colors = ["#FCA5A5", "#FDE68A", "#93C5FD", "#86EFAC", "#D8B4FE", "#FFFFFF"];
        const stripes = [];
        for (let i = -2; i <= 7; i++) {
          const color = colors[((i % colors.length) + colors.length) % colors.length];
          const y = i * 50;
          const top = [0, y, 120, y + 60, 240, y];
          const bot = [240, y + 51, 120, y + 111, 0, y + 51];
          const pts = top.concat(bot);
          stripes.push('<polygon points="' + pts.join(' ') + '" fill="' + color + '"/>');
        }
        return '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="300" viewBox="0 0 240 300" preserveAspectRatio="none">' +
          '<rect width="240" height="300" fill="#FFFFFF"/>' + stripes.join('') + '</svg>';
      }

      function buildGamerSvg() {
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">' +
          '<defs>' +
          '<linearGradient id="gmSky" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#120428"/><stop offset="52%" stop-color="#2b094d"/><stop offset="100%" stop-color="#ff2a85"/>' +
          '</linearGradient>' +
          '<linearGradient id="gmSun" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#ffe66d"/><stop offset="55%" stop-color="#ff7b00"/><stop offset="100%" stop-color="#ff0055"/>' +
          '</linearGradient>' +
          '<clipPath id="gmSunBand1"><rect x="400" y="240" width="400" height="164"/></clipPath>' +
          '<clipPath id="gmSunBand2"><rect x="400" y="422" width="400" height="32"/></clipPath>' +
          '<clipPath id="gmSunBand3"><rect x="400" y="472" width="400" height="24"/></clipPath>' +
          '<clipPath id="gmSunBand4"><rect x="400" y="520" width="400" height="10"/></clipPath>' +
          '<pattern id="gmScanlines" width="4" height="6" patternUnits="userSpaceOnUse">' +
          '<rect width="4" height="2" fill="#000000" fill-opacity="0.22"/>' +
          '</pattern>' +
          '</defs>' +
          '<rect width="1200" height="800" fill="url(#gmSky)"/>' +
          '<g fill="#fff8d6" opacity="0.8">' +
          '<rect x="120" y="90" width="6" height="6"/><rect x="260" y="150" width="6" height="6"/>' +
          '<rect x="420" y="70" width="6" height="6"/><rect x="790" y="110" width="6" height="6"/>' +
          '<rect x="960" y="170" width="6" height="6"/><rect x="1080" y="84" width="6" height="6"/>' +
          '</g>' +
          '<g>' +
          '<circle cx="600" cy="430" r="175" fill="url(#gmSun)" clip-path="url(#gmSunBand1)"/>' +
          '<circle cx="600" cy="430" r="175" fill="url(#gmSun)" clip-path="url(#gmSunBand2)"/>' +
          '<circle cx="600" cy="430" r="175" fill="url(#gmSun)" clip-path="url(#gmSunBand3)"/>' +
          '<circle cx="600" cy="430" r="175" fill="url(#gmSun)" clip-path="url(#gmSunBand4)"/>' +
          '</g>' +
          '<rect x="0" y="530" width="1200" height="270" fill="#120428"/>' +
          '<line x1="0" y1="530" x2="1200" y2="530" stroke="#0e7490" stroke-width="3"/>' +
          '<g stroke="#ff66c4" stroke-width="2" opacity="0.88">' +
          '<line x1="416" y1="530" x2="-2460" y2="800"/><line x1="442" y1="530" x2="-1980" y2="800"/>' +
          '<line x1="468" y1="530" x2="-1500" y2="800"/><line x1="494" y1="530" x2="-1020" y2="800"/>' +
          '<line x1="520" y1="530" x2="-560" y2="800"/><line x1="546" y1="530" x2="-160" y2="800"/>' +
          '<line x1="573" y1="530" x2="220" y2="800"/><line x1="600" y1="530" x2="600" y2="800"/>' +
          '<line x1="627" y1="530" x2="980" y2="800"/><line x1="654" y1="530" x2="1360" y2="800"/>' +
          '<line x1="680" y1="530" x2="1760" y2="800"/><line x1="706" y1="530" x2="2220" y2="800"/>' +
          '<line x1="732" y1="530" x2="2700" y2="800"/><line x1="758" y1="530" x2="3180" y2="800"/>' +
          '<line x1="784" y1="530" x2="3660" y2="800"/>' +
          '</g>' +
          '<rect width="1200" height="800" fill="url(#gmScanlines)"/>' +
          '</svg>';
      }

      function buildGamerAnimatedGridSvg() {
        const count = 5;
        const duration = 2.5;
        const lines = [];
        for (let i = 0; i < count; i++) {
          const delay = -((duration / count) * i);
          lines.push(
            '<rect class="gamer-grid-line" x="0" y="0" width="1200" height="8" ' +
            'fill="url(#gmCyanDepth)" style="animation-delay:' + delay.toFixed(2) + 's;" />'
          );
        }

        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 270" preserveAspectRatio="none">' +
          '<defs>' +
          '<linearGradient id="gmCyanDepth" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#0e7490"/>' +
          '<stop offset="55%" stop-color="#06b6d4"/>' +
          '<stop offset="100%" stop-color="#67e8f9"/>' +
          '</linearGradient>' +
          '</defs>' +
          '<g opacity="0.9">' + lines.join("") + '</g>' +
          '</svg>';
      }

      function buildBauhausSvg() {
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">' +
          '<rect width="1200" height="800" fill="#f5efe6"/>' +
          '<circle cx="280" cy="240" r="180" fill="#d97757" opacity="0.88"/>' +
          '<rect x="640" y="90" width="380" height="290" rx="18" fill="#e9c46a" opacity="0.85"/>' +
          '<polygon points="120,760 520,420 520,760" fill="#a8c3a0" opacity="0.9"/>' +
          '<rect x="760" y="450" width="320" height="260" fill="#b8a18e" opacity="0.72"/>' +
          '<circle cx="880" cy="560" r="85" fill="#f5efe6"/>' +
          '</svg>';
      }

      function buildPrismGridSvg() {
        return '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" viewBox="0 0 320 320">' +
          '<rect width="320" height="320" fill="#f1f5f9"/>' +
          '<g stroke="#cbd5e1" stroke-width="1.5" fill="none">' +
          '<polygon points="160,0 320,160 160,320 0,160" fill="#e2e8f0" fill-opacity="0.45"/>' +
          '<line x1="0" y1="0" x2="320" y2="320"/>' +
          '<line x1="320" y1="0" x2="0" y2="320"/>' +
          '<line x1="160" y1="0" x2="160" y2="320"/>' +
          '<line x1="0" y1="160" x2="320" y2="160"/>' +
          '</g></svg>';
      }

      function buildCloudsLayerHtml(tone) {
        const fill = tone === "light" ? "#ffffff" : "#cbd5e1";
        const makeSvg = function (cls, width, height, triangles) {
          const polys = triangles.map(function (pts, idx) {
            const opacity = idx % 2 === 0 ? "0.72" : "0.52";
            return '<polygon points="' + pts + '" fill="' + fill + '" fill-opacity="' + opacity + '"/>';
          }).join("");
          return '<svg class="cloud-band ' + cls + '" viewBox="0 0 ' + width + ' ' + height + '" fill="none" xmlns="http://www.w3.org/2000/svg">' + polys + '</svg>';
        };

        const slow = makeSvg("cloud-band--slow", 1400, 120, [
          "130,88 195,36 260,88",
          "190,88 238,48 298,88",
          "750,80 818,32 886,80",
          "815,80 865,46 918,80"
        ]);
        const mid = makeSvg("cloud-band--mid", 1400, 130, [
          "405,96 485,28 565,96",
          "485,96 545,48 612,96",
          "1070,90 1138,38 1206,90",
          "1135,90 1185,54 1236,90"
        ]);
        const fast = makeSvg("cloud-band--fast", 1400, 120, [
          "55,84 118,36 180,84",
          "115,84 162,48 210,84",
          "615,88 686,36 756,88",
          "685,88 732,52 780,88"
        ]);

        return slow + mid + fast;
      }

      let tasks = [];
      let routines = [];
      let personalTasks = [];
      let personalRoutines = [];
      let workTasks = [];
      let workRoutines = [];
      let workSchedule = { enabled: false, start: "09:00", end: "17:00", days: [1, 2, 3, 4, 5] };
      let manualWorkOverride = null;
      let workPauseTimeout = null;
      let isWorkMode = false;
      let activeSoundTheme = "bubble";
      let showWorkingOn = true;
      let bgConfig = { type: "preset", value: "aurora-rift" };
      let syncConfig = {
        workerUrl: "",
        personalKey: "kineta-personal",
        workKey: "kineta-work",
        token: ""
      };
      let syncMeta = {
        personalUpdatedAt: 0,
        workUpdatedAt: 0,
        personalDirty: false,
        workDirty: false
      };

      let selectedTaskIds = new Set();
      let isSelectionMode = false;
      let selectedTaskId = null;
      let isDetailEditing = false;
      let quickAddImportant = false;
      let toastTimer = null;
      let isClearArchiveConfirming = false;
      let syncDebounceTimer = null;

      function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
      function todayIso() {
        const d = new Date();
        return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
      }
      function on(id, event, handler) {
        const el = document.getElementById(id);
        if (el) el.addEventListener(event, handler);
      }
      function showToast(msg) {
        const el = document.getElementById("toast");
        if (!el) return;
        el.textContent = msg;
        el.classList.add("is-visible");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { el.classList.remove("is-visible"); }, 2200);
      }
      function setSyncStatus(msg) {
        const el = document.getElementById("syncStatusSub");
        if (el) el.textContent = msg;
      }

      let audioCtx = null;
      function getAudioContext() {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!audioCtx) audioCtx = new AC();
        if (audioCtx.state === "suspended") {
          audioCtx.resume().catch(function () {});
        }
        return audioCtx;
      }
      function playCheckChime() {
        if (activeSoundTheme === "muted") return;
        try {
          const ctx = getAudioContext();
          if (!ctx) return;
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          if (activeSoundTheme === "marimba") {
            osc.type = "triangle";
            osc.frequency.setValueAtTime(349.23, now);
            osc.frequency.setValueAtTime(523.25, now + 0.06);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.18, now + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(now); osc.stop(now + 0.24);
          } else if (activeSoundTheme === "bell") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(880, now);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.11, now + 0.008);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(now); osc.stop(now + 0.58);
          } else if (activeSoundTheme === "retro") {
            osc.type = "square";
            osc.frequency.setValueAtTime(523.25, now);
            osc.frequency.setValueAtTime(659.25, now + 0.06);
            osc.frequency.setValueAtTime(783.99, now + 0.12);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.06, now + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(now); osc.stop(now + 0.22);
          } else {
            // bubble (default)
            osc.type = "sine";
            osc.frequency.setValueAtTime(480, now);
            osc.frequency.exponentialRampToValueAtTime(860, now + 0.09);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.14, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(now); osc.stop(now + 0.22);
          }
        } catch (e) {}
      }
      function playAddChime() {
        if (activeSoundTheme === "muted") return;
        try {
          const ctx = getAudioContext();
          if (!ctx) return;
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();

          if (activeSoundTheme === "marimba") {
            osc.type = "triangle";
            osc.frequency.setValueAtTime(293.66, now);
            osc.frequency.setValueAtTime(440.0, now + 0.05);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.14, now + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(now); osc.stop(now + 0.2);
          } else if (activeSoundTheme === "bell") {
            osc.type = "sine";
            osc.frequency.setValueAtTime(659.25, now);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.09, now + 0.008);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(now); osc.stop(now + 0.45);
          } else if (activeSoundTheme === "retro") {
            osc.type = "square";
            osc.frequency.setValueAtTime(392.0, now);
            osc.frequency.setValueAtTime(523.25, now + 0.06);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.05, now + 0.01);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(now); osc.stop(now + 0.18);
          } else {
            // bubble (default)
            osc.type = "sine";
            osc.frequency.setValueAtTime(360, now);
            osc.frequency.exponentialRampToValueAtTime(620, now + 0.08);
            gain.gain.setValueAtTime(0.001, now);
            gain.gain.exponentialRampToValueAtTime(0.11, now + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
            osc.connect(gain); gain.connect(ctx.destination);
            osc.start(now); osc.stop(now + 0.18);
          }
        } catch (e) {}
      }
      function playAddChime() {
        if (activeSoundTheme === "muted") return;
        try {
          const ctx = getAudioContext();
          if (!ctx) return;
          const now = ctx.currentTime;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = activeSoundTheme === "retro" ? "square" : "sine";
          osc.frequency.setValueAtTime(392.0, now);
          osc.frequency.exponentialRampToValueAtTime(587.33, now + 0.08);
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.1, now + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
          osc.connect(gain); gain.connect(ctx.destination);
          osc.start(now); osc.stop(now + 0.2);
        } catch (e) {}
      }

      function loadState() {
        try {
          const rawTasks = localStorage.getItem(STORAGE_KEYS.tasks);
          const hasSeededDefaults = localStorage.getItem(STORAGE_KEYS.seededDefaults) === "true";
          if (rawTasks) {
            const parsed = JSON.parse(rawTasks);
            if (Array.isArray(parsed)) personalTasks = parsed;
          } else if (!hasSeededDefaults) {
            personalTasks = [
              { id: uid(), title: "Review priorities for today", note: "Star anything that needs focus first", completed: false, important: true, priority: "high", subtasks: [], routineId: null },
              { id: uid(), title: "Configure TODOSYNC Worker URL in Settings", note: "Enables cross-device KV sync", completed: false, important: false, priority: "medium", subtasks: [], routineId: null }
            ];
            localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(personalTasks));
            localStorage.setItem(STORAGE_KEYS.seededDefaults, "true");
          }
          const rawRoutines = localStorage.getItem(STORAGE_KEYS.routines);
          if (rawRoutines) personalRoutines = JSON.parse(rawRoutines) || [];
          const rawWorkTasks = localStorage.getItem(STORAGE_KEYS.workTasks);
          if (rawWorkTasks) workTasks = JSON.parse(rawWorkTasks) || [];
          const rawWorkRoutines = localStorage.getItem(STORAGE_KEYS.workRoutines);
          if (rawWorkRoutines) workRoutines = JSON.parse(rawWorkRoutines) || [];
          const rawWorkSched = localStorage.getItem(STORAGE_KEYS.workSchedule);
          if (rawWorkSched) {
            const parsed = JSON.parse(rawWorkSched);
            if (parsed && typeof parsed === "object") {
              workSchedule = {
                enabled: !!parsed.enabled,
                start: parsed.start || "09:00",
                end: parsed.end || "17:00",
                days: Array.isArray(parsed.days) ? parsed.days : [1, 2, 3, 4, 5]
              };
            }
          }
          const rawSyncCfg = localStorage.getItem(STORAGE_KEYS.syncConfig);
          if (rawSyncCfg) syncConfig = { ...syncConfig, ...(JSON.parse(rawSyncCfg) || {}) };
          const rawSyncMeta = localStorage.getItem(STORAGE_KEYS.syncMeta);
          if (rawSyncMeta) syncMeta = { ...syncMeta, ...(JSON.parse(rawSyncMeta) || {}) };
          const savedSound = localStorage.getItem(STORAGE_KEYS.soundTheme);
          if (savedSound) activeSoundTheme = savedSound;
          const savedWorkingOn = localStorage.getItem(STORAGE_KEYS.showWorkingOn);
          if (savedWorkingOn !== null) showWorkingOn = savedWorkingOn === "true";
          const rawBg = localStorage.getItem(STORAGE_KEYS.bg);
          if (rawBg) {
            const parsed = JSON.parse(rawBg);
            if (parsed && parsed.type && parsed.value) bgConfig = parsed;
          }
          syncActiveModeArrays();
        } catch (e) {}
      }

      function saveSyncMeta() {
        try { localStorage.setItem(STORAGE_KEYS.syncMeta, JSON.stringify(syncMeta)); } catch (e) {}
      }
      function saveSyncConfig() {
        try { localStorage.setItem(STORAGE_KEYS.syncConfig, JSON.stringify(syncConfig)); } catch (e) {}
      }

      function currentModePrefix() {
        return isWorkMode ? "work" : "personal";
      }

      function saveTasks(markDirty = true) {
        if (isWorkMode) {
          workTasks = tasks;
          try { localStorage.setItem(STORAGE_KEYS.workTasks, JSON.stringify(workTasks)); } catch (e) {}
          if (markDirty) {
            syncMeta.workUpdatedAt = Date.now();
            syncMeta.workDirty = true;
            saveSyncMeta();
            scheduleWorkerSync();
          }
        } else {
          personalTasks = tasks;
          try { localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(personalTasks)); } catch (e) {}
          if (markDirty) {
            syncMeta.personalUpdatedAt = Date.now();
            syncMeta.personalDirty = true;
            saveSyncMeta();
            scheduleWorkerSync();
          }
        }
      }

      function saveRoutines(markDirty = true) {
        if (isWorkMode) {
          workRoutines = routines;
          try { localStorage.setItem(STORAGE_KEYS.workRoutines, JSON.stringify(workRoutines)); } catch (e) {}
          if (markDirty) {
            syncMeta.workUpdatedAt = Date.now();
            syncMeta.workDirty = true;
            saveSyncMeta();
            scheduleWorkerSync();
          }
        } else {
          personalRoutines = routines;
          try { localStorage.setItem(STORAGE_KEYS.routines, JSON.stringify(personalRoutines)); } catch (e) {}
          if (markDirty) {
            syncMeta.personalUpdatedAt = Date.now();
            syncMeta.personalDirty = true;
            saveSyncMeta();
            scheduleWorkerSync();
          }
        }
      }

      function buildWorkerHeaders(withBody) {
        const h = {};
        if (withBody) h["Content-Type"] = "application/json";
        if (syncConfig.token) h["Authorization"] = "Bearer " + syncConfig.token;
        return h;
      }

      function workerEndpoint(key) {
        const base = String(syncConfig.workerUrl || "").trim().replace(/\/+$/, "");
        return base + "/?key=" + encodeURIComponent(key);
      }

      async function syncModeWithWorker(mode, manual) {
        const urlBase = String(syncConfig.workerUrl || "").trim();
        if (!urlBase) {
          setSyncStatus("Local · Offline-ready");
          if (manual) showToast("Set Worker URL in Settings");
          return;
        }

        const isWork = mode === "work";
        const key = isWork ? (syncConfig.workKey || "kineta-work") : (syncConfig.personalKey || "kineta-personal");
        const localTasks = isWork ? workTasks : personalTasks;
        const localRoutines = isWork ? workRoutines : personalRoutines;
        const localUpdatedAt = Number(isWork ? syncMeta.workUpdatedAt : syncMeta.personalUpdatedAt) || 0;
        const isDirty = Boolean(isWork ? syncMeta.workDirty : syncMeta.personalDirty);

        setSyncStatus("Syncing " + key + "...");

        try {
          const getRes = await fetch(workerEndpoint(key), {
            method: "GET",
            cache: "no-store",
            headers: buildWorkerHeaders(false)
          });
          if (!getRes.ok) throw new Error("GET " + getRes.status);
          const remote = await getRes.json();
          const remoteTs = Number(remote && remote.updatedAt) || 0;
          const remoteData = remote && remote.data ? remote.data : null;

          if (isDirty && localUpdatedAt >= remoteTs) {
            const putRes = await fetch(workerEndpoint(key), {
              method: "PUT",
              cache: "no-store",
              headers: buildWorkerHeaders(true),
              body: JSON.stringify({
                updatedAt: localUpdatedAt || Date.now(),
                data: { tasks: localTasks, routines: localRoutines }
              })
            });

            if (putRes.status === 409) {
              const conflict = await putRes.json();
              const serverRec = conflict && conflict.serverRecord ? conflict.serverRecord : null;
              const serverTs = Number(serverRec && serverRec.updatedAt) || 0;
              const serverData = serverRec && serverRec.data ? serverRec.data : null;
              if (serverData && Array.isArray(serverData.tasks) && serverTs > localUpdatedAt) {
                applyRemoteSnapshot(mode, serverData, serverTs);
                setSyncStatus("Resolved conflict from KV");
                if (manual) showToast("Pulled newer KV version");
                return;
              }
            }

            if (!putRes.ok) throw new Error("PUT " + putRes.status);

            if (isWork) { syncMeta.workDirty = false; } else { syncMeta.personalDirty = false; }
            saveSyncMeta();
            setSyncStatus("Synced · " + new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
            if (manual) showToast("Synced to TODOSYNC KV");
          } else if (remoteData && Array.isArray(remoteData.tasks) && remoteTs > localUpdatedAt) {
            applyRemoteSnapshot(mode, remoteData, remoteTs);
            setSyncStatus("Pulled · " + new Date(remoteTs).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
            if (manual) showToast("Pulled updates from KV");
          } else {
            setSyncStatus("Up to date");
            if (manual) showToast("Already up to date");
          }
        } catch (err) {
          setSyncStatus("Offline / queued (" + err.message + ")");
          if (manual) showToast("Sync queued offline");
        }
      }

      function applyRemoteSnapshot(mode, remoteData, remoteTs) {
        const isWork = mode === "work";
        const nextTasks = Array.isArray(remoteData.tasks) ? remoteData.tasks : [];
        const nextRoutines = Array.isArray(remoteData.routines) ? remoteData.routines : [];
        if (isWork) {
          workTasks = nextTasks;
          workRoutines = nextRoutines;
          syncMeta.workUpdatedAt = remoteTs;
          syncMeta.workDirty = false;
          try {
            localStorage.setItem(STORAGE_KEYS.workTasks, JSON.stringify(workTasks));
            localStorage.setItem(STORAGE_KEYS.workRoutines, JSON.stringify(workRoutines));
          } catch (e) {}
          if (isWorkMode) { tasks = workTasks; routines = workRoutines; }
        } else {
          personalTasks = nextTasks;
          personalRoutines = nextRoutines;
          syncMeta.personalUpdatedAt = remoteTs;
          syncMeta.personalDirty = false;
          try {
            localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(personalTasks));
            localStorage.setItem(STORAGE_KEYS.routines, JSON.stringify(personalRoutines));
          } catch (e) {}
          if (!isWorkMode) { tasks = personalTasks; routines = personalRoutines; }
        }
        saveSyncMeta();
        renderTasks();
        renderRoutines();
      }

      function scheduleWorkerSync() {
        clearTimeout(syncDebounceTimer);
        syncDebounceTimer = setTimeout(function () {
          syncModeWithWorker(currentModePrefix(), false);
        }, 900);
      }

      function isWithinWorkSchedule(now) {
        if (!workSchedule.enabled) return false;
        if (!workSchedule.days.includes(now.getDay())) return false;
        const [sh, sm] = String(workSchedule.start || "09:00").split(":").map(Number);
        const [eh, em] = String(workSchedule.end || "17:00").split(":").map(Number);
        const cur = now.getHours() * 60 + now.getMinutes();
        const start = (sh || 0) * 60 + (sm || 0);
        const end = (eh || 0) * 60 + (em || 0);
        return start <= end ? (cur >= start && cur < end) : (cur >= start || cur < end);
      }

      function syncActiveModeArrays() {
        const nextIsWork = manualWorkOverride !== null ? manualWorkOverride : isWithinWorkSchedule(new Date());
        const changed = nextIsWork !== isWorkMode;
        isWorkMode = nextIsWork;
        tasks = isWorkMode ? workTasks : personalTasks;
        routines = isWorkMode ? workRoutines : personalRoutines;
        document.documentElement.setAttribute("data-mode", isWorkMode ? "work" : "personal");
        const badge = document.getElementById("workModeBadge");
        if (badge) badge.classList.toggle("is-hidden", !isWorkMode);
        const manualBtn = document.getElementById("workModeManualBtn");
        if (manualBtn) {
          manualBtn.textContent = manualWorkOverride === null ? "Auto" : (manualWorkOverride ? "Forced: Work" : "Forced: Personal");
        }
        if (changed) {
          selectedTaskIds.clear();
          isSelectionMode = false;
          selectedTaskId = null;
          document.getElementById("detail-drawer").classList.add("is-hidden");
        }
        return changed;
      }

      function renderSyncSettings() {
        const u = document.getElementById("syncWorkerUrlInput");
        const p = document.getElementById("syncKeyPersonalInput");
        const w = document.getElementById("syncKeyWorkInput");
        const t = document.getElementById("syncTokenInput");
        if (u) u.value = syncConfig.workerUrl || "";
        if (p) p.value = syncConfig.personalKey || "kineta-personal";
        if (w) w.value = syncConfig.workKey || "kineta-work";
        if (t) t.value = syncConfig.token || "";
      }

      function renderWorkModeSettings() {
        const enabledInput = document.getElementById("workModeEnabledInput");
        const startInput = document.getElementById("workSchedStartInput");
        const endInput = document.getElementById("workSchedEndInput");
        if (enabledInput) enabledInput.checked = !!workSchedule.enabled;
        if (startInput) startInput.value = workSchedule.start || "09:00";
        if (endInput) endInput.value = workSchedule.end || "17:00";
        document.querySelectorAll("#workDaysRow .day-chip").forEach(function (chip) {
          chip.classList.toggle("is-active", workSchedule.days.includes(Number(chip.dataset.day)));
        });
      }

      function applyBackground(config) {
        bgConfig = config || { type: "preset", value: "aurora-rift" };
        try { localStorage.setItem(STORAGE_KEYS.bg, JSON.stringify(bgConfig)); } catch (e) {}
        const bgLayer = document.getElementById("app-bg-layer");
        const mountainsLayer = document.getElementById("app-bg-mountains");
        const gamerGridLayer = document.getElementById("app-bg-gamer-grid");
        const cloudsLayer = document.getElementById("app-bg-clouds");
        if (!bgLayer) return;

        bgLayer.className = "";
        bgLayer.style.backgroundImage = "";
        bgLayer.style.backgroundColor = "";
        if (mountainsLayer) mountainsLayer.classList.add("is-hidden");
        if (gamerGridLayer) gamerGridLayer.classList.add("is-hidden");

        let tone = "dark";
        if (bgConfig.type === "custom" && bgConfig.value) {
          bgLayer.style.backgroundImage = 'url("' + bgConfig.value.replace(/"/g, '\\"') + '")';
        } else {
          const preset = BG_PRESETS.find(function (p) { return p.key === bgConfig.value; }) || BG_PRESETS[0];
          tone = preset.tone;
          if (preset.key === "aurora-rift") { bgLayer.style.backgroundImage = svgToDataUri(buildAuroraRiftSvg()); bgLayer.classList.add("is-aurora-animated"); }
          else if (preset.key === "obsidian") { bgLayer.classList.add("is-obsidian-animated"); }
          else if (preset.key === "deep-forest") { bgLayer.style.backgroundImage = svgToDataUri(buildDeepForestSvg()); bgLayer.classList.add("is-forest-animated"); }
          else if (preset.key === "starry-sky") {
            bgLayer.style.backgroundImage = svgToDataUri(buildStarrySkySvg()); bgLayer.classList.add("is-starry-animated");
            if (mountainsLayer) { mountainsLayer.innerHTML = buildStarryMountainsSvg(); mountainsLayer.classList.remove("is-hidden"); }
          } else if (preset.key === "gamer") {
            bgLayer.style.backgroundImage = svgToDataUri(buildGamerSvg());
            if (gamerGridLayer) { gamerGridLayer.innerHTML = buildGamerAnimatedGridSvg(); gamerGridLayer.classList.remove("is-hidden"); }
          } else if (preset.key === "zigzag") { bgLayer.style.backgroundImage = svgToDataUri(buildZigZagSvg()); bgLayer.classList.add("is-zigzag-animated"); }
          else if (preset.key === "bauhaus") { bgLayer.style.backgroundImage = svgToDataUri(buildBauhausSvg()); }
          else if (preset.key === "prism-grid") { bgLayer.style.backgroundImage = svgToDataUri(buildPrismGridSvg()); bgLayer.classList.add("is-prism-animated"); }
        }
        document.documentElement.setAttribute("data-tone", tone);
        if (cloudsLayer) {
          const showClouds = bgConfig.type === "preset" && bgConfig.value === "gamer";
          cloudsLayer.classList.toggle("is-hidden", !showClouds);
          cloudsLayer.innerHTML = showClouds ? buildCloudsLayerHtml(tone) : "";
        }
        document.querySelectorAll("#bgPresetGrid .preset-btn").forEach(function (btn) {
          btn.classList.toggle("is-active", bgConfig.type === "preset" && btn.dataset.preset === bgConfig.value);
        });
      }

      function renderPresetGrid() {
        const grid = document.getElementById("bgPresetGrid");
        if (!grid) return;
        grid.innerHTML = "";
        BG_PRESETS.forEach(function (preset) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "preset-btn";
          btn.dataset.preset = preset.key;
          btn.title = preset.label;
          btn.style.backgroundSize = "cover";
          if (preset.key === "aurora-rift") btn.style.backgroundImage = svgToDataUri(buildAuroraRiftSvg());
          else if (preset.key === "obsidian") btn.style.backgroundImage = "linear-gradient(125deg, #020617, #1e1b4b, #065f46, #1d4ed8)";
          else if (preset.key === "deep-forest") btn.style.backgroundImage = svgToDataUri(buildDeepForestSvg());
          else if (preset.key === "starry-sky") { btn.style.backgroundColor = "#050814"; btn.style.backgroundImage = svgToDataUri(buildStarrySkySvg()); }
          else if (preset.key === "gamer") btn.style.backgroundImage = svgToDataUri(buildGamerSvg());
          else if (preset.key === "zigzag") btn.style.backgroundImage = svgToDataUri(buildZigZagSvg());
          else if (preset.key === "bauhaus") btn.style.backgroundImage = svgToDataUri(buildBauhausSvg());
          else if (preset.key === "prism-grid") btn.style.backgroundImage = svgToDataUri(buildPrismGridSvg());
          btn.addEventListener("click", function () { applyBackground({ type: "preset", value: preset.key }); showToast(preset.label); });
          grid.appendChild(btn);
        });
      }

      function renderSoundThemes() {
        const grid = document.getElementById("soundThemeGrid");
        if (!grid) return;
        grid.innerHTML = "";
        SOUND_THEMES.forEach(function (theme) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "sound-theme-btn" + (activeSoundTheme === theme.key ? " is-active" : "");
          btn.textContent = theme.label;
          btn.addEventListener("click", function () {
            activeSoundTheme = theme.key;
            try { localStorage.setItem(STORAGE_KEYS.soundTheme, activeSoundTheme); } catch (e) {}
            renderSoundThemes();
            playCheckChime();
            showToast("Sound: " + theme.label);
          });
          grid.appendChild(btn);
        });
      }

      function updateHeaderDate() {
        const el = document.getElementById("headerDate");
        if (el) el.textContent = new Date().toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" });
      }
      function updateWorkingOnButton() {
        const btn = document.getElementById("toggleWorkingOnBtn");
        if (!btn) return;
        btn.setAttribute("aria-pressed", showWorkingOn ? "true" : "false");
        btn.textContent = showWorkingOn ? "Working On: Enabled" : "Working On: Disabled";
      }
      function updateSelectionBar() {
        const bar = document.getElementById("selectionBar");
        const countEl = document.getElementById("selectionCount");
        if (!bar || !countEl) return;
        if (isSelectionMode && selectedTaskIds.size > 0) {
          bar.classList.remove("is-hidden");
          countEl.textContent = selectedTaskIds.size + " selected";
        } else {
          bar.classList.add("is-hidden");
          isSelectionMode = false;
        }
      }

      function createTaskCard(task) {
        const wrap = document.createElement("div");
        wrap.className = "task-swipe-wrap";
        const card = document.createElement("div");
        card.className = "task-card" + (task.completed ? " is-completed" : "") + (task.important && !task.completed ? " is-important" : "") + (selectedTaskIds.has(task.id) ? " is-selected" : "");

        const handle = document.createElement("button");
        handle.type = "button";
        handle.className = "task-drag-handle";
        handle.setAttribute("aria-label", "Reorder task");
        handle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="5" y1="9" x2="19" y2="9"/><line x1="5" y1="15" x2="19" y2="15"/></svg>';

        const check = document.createElement("button");
        check.type = "button";
        check.className = "task-check" + (task.completed ? " is-checked" : "") + (task.priority && task.priority !== "none" ? " priority-" + task.priority : "");
        check.innerHTML = task.completed ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : "";
        check.addEventListener("click", function (e) {
          e.stopPropagation();
          if (isSelectionMode) { toggleTaskSelection(task.id); return; }
          task.completed = !task.completed;
          if (task.completed) { task.workingOn = false; playCheckChime(); }
          saveTasks(); renderTasks();
        });

        const body = document.createElement("div");
        body.className = "task-body";
        const titleInput = document.createElement("input");
        titleInput.type = "text"; titleInput.className = "task-title-input"; titleInput.value = task.title || ""; titleInput.readOnly = true;
        body.appendChild(titleInput);
        if (task.note) {
          const noteEl = document.createElement("div"); noteEl.className = "task-note"; noteEl.textContent = task.note; body.appendChild(noteEl);
        }

        let holdTimer = null;
        body.addEventListener("pointerdown", function () {
          holdTimer = setTimeout(function () { isSelectionMode = true; toggleTaskSelection(task.id); }, 480);
        });
        body.addEventListener("pointerup", function () { clearTimeout(holdTimer); });
        body.addEventListener("pointerleave", function () { clearTimeout(holdTimer); });
        body.addEventListener("click", function () {
          if (isSelectionMode) toggleTaskSelection(task.id); else openDetailDrawer(task.id);
        });

        card.append(handle, check, body);

        if (!task.completed && showWorkingOn) {
          const workBtn = document.createElement("button");
          workBtn.type = "button";
          workBtn.className = "task-working-btn" + (task.workingOn ? " is-active" : "");
          workBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
          workBtn.addEventListener("click", function (e) { e.stopPropagation(); task.workingOn = !task.workingOn; saveTasks(); renderTasks(); });
          card.appendChild(workBtn);
        }

        if (!task.completed) {
          const starBtn = document.createElement("button");
          starBtn.type = "button";
          starBtn.className = "task-star-btn" + (task.important ? " is-favorite" : "");
          starBtn.innerHTML = '<svg width="15" height="15" viewBox="0 0 24 24" fill="' + (task.important ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>';
          starBtn.addEventListener("click", function (e) { e.stopPropagation(); task.important = !task.important; saveTasks(); renderTasks(); });
          card.appendChild(starBtn);
        }

        wrap.appendChild(card);
        return wrap;
      }

      function toggleTaskSelection(id) {
        if (selectedTaskIds.has(id)) selectedTaskIds.delete(id); else selectedTaskIds.add(id);
        updateSelectionBar(); renderTasks();
      }

      function renderTasks() {
        const importantSection = document.getElementById("importantSection");
        const importantList = document.getElementById("importantList");
        const workingOnSection = document.getElementById("workingOnSection");
        const workingOnList = document.getElementById("workingOnList");
        const todaySection = document.getElementById("todayTasksSection");
        const taskList = document.getElementById("taskList");
        const emptyState = document.getElementById("emptyState");

        const importantTasks = tasks.filter(function (t) { return !t.completed && t.important; });
        const workingTasks = showWorkingOn ? tasks.filter(function (t) { return !t.completed && !t.important && t.workingOn; }) : [];
        const regularTasks = tasks.filter(function (t) { return !t.completed && !t.important && (!showWorkingOn || !t.workingOn); });
        const completedTasks = tasks.filter(function (t) { return t.completed; });

        importantList.innerHTML = "";
        importantTasks.forEach(function (t) { importantList.appendChild(createTaskCard(t)); });
        importantSection.classList.toggle("is-hidden", importantTasks.length === 0);

        workingOnList.innerHTML = "";
        workingTasks.forEach(function (t) { workingOnList.appendChild(createTaskCard(t)); });
        workingOnSection.classList.toggle("is-hidden", workingTasks.length === 0);

        taskList.innerHTML = "";
        regularTasks.forEach(function (t) { taskList.appendChild(createTaskCard(t)); });
        todaySection.classList.toggle("is-hidden", regularTasks.length === 0);

        emptyState.classList.toggle("is-hidden", importantTasks.length + workingTasks.length + regularTasks.length > 0);
        document.getElementById("archiveTitle").textContent = "Archive (" + completedTasks.length + ")";
        if (!document.getElementById("archive-page").classList.contains("is-hidden")) renderArchive();
        updateSelectionBar();
      }

      function renderArchive() {
        const list = document.getElementById("archiveList");
        const clearBtn = document.getElementById("clearArchivePageBtn");
        list.innerHTML = "";
        const completedTasks = tasks.filter(function (t) { return t.completed; });
        if (!completedTasks.length) isClearArchiveConfirming = false;
        clearBtn.classList.toggle("is-hidden", !completedTasks.length);
        clearBtn.textContent = isClearArchiveConfirming ? "Are you sure?" : "Clear all";
        if (!completedTasks.length) {
          list.innerHTML = '<div class="empty-state">No archived tasks yet.</div>';
          return;
        }
        completedTasks.forEach(function (task) {
          const item = document.createElement("div");
          item.className = "routine-item";
          item.innerHTML = '<div class="grow"><div style="font-weight:600;font-size:14px;text-decoration:line-through;opacity:0.8;">' + (task.title || "Untitled") + '</div></div>';
          const restoreBtn = document.createElement("button");
          restoreBtn.type = "button"; restoreBtn.className = "pill-btn pill-btn-sm"; restoreBtn.textContent = "Restore";
          restoreBtn.onclick = function () { task.completed = false; saveTasks(); renderTasks(); renderArchive(); };
          const delBtn = document.createElement("button");
          delBtn.type = "button"; delBtn.className = "pill-btn pill-btn-sm pill-btn-danger"; delBtn.textContent = "Delete";
          delBtn.onclick = function () { tasks = tasks.filter(function (t) { return t.id !== task.id; }); saveTasks(); renderTasks(); renderArchive(); };
          item.append(restoreBtn, delBtn);
          list.appendChild(item);
        });
      }

      function openDetailDrawer(taskId) {
        const task = tasks.find(function (t) { return t.id === taskId; });
        if (!task) return;
        selectedTaskId = task.id;
        isDetailEditing = false;
        document.getElementById("drawerTitleInput").value = task.title || "";
        document.getElementById("drawerNoteInput").value = task.note || "";
        document.getElementById("drawerRoutinePanel").classList.add("is-hidden");
        document.querySelectorAll("#drawerPriorityRow .priority-btn").forEach(function (btn) {
          btn.classList.toggle("is-active", btn.dataset.priority === (task.priority || "none"));
        });
        renderDrawerSubtasks(task);
        document.getElementById("detail-drawer").classList.remove("is-hidden");
      }

      function renderDrawerSubtasks(task) {
        const list = document.getElementById("drawerSubtaskList");
        list.innerHTML = "";
        (task.subtasks || []).forEach(function (sub, idx) {
          const row = document.createElement("div"); row.className = "subtask-row";
          const check = document.createElement("button");
          check.type = "button"; check.className = "subtask-check" + (sub.completed ? " is-checked" : "");
          check.onclick = function () { sub.completed = !sub.completed; saveTasks(); renderDrawerSubtasks(task); renderTasks(); };
          const input = document.createElement("input");
          input.type = "text"; input.className = "subtask-text" + (sub.completed ? " is-done" : ""); input.value = sub.title || "";
          input.oninput = function (e) { sub.title = e.target.value; saveTasks(); renderTasks(); };
          const del = document.createElement("button");
          del.type = "button"; del.className = "pill-btn pill-btn-sm"; del.textContent = "×";
          del.onclick = function () { task.subtasks.splice(idx, 1); saveTasks(); renderDrawerSubtasks(task); renderTasks(); };
          row.append(check, input, del); list.appendChild(row);
        });
      }

      function renderRoutines() {
        const list = document.getElementById("routineList");
        list.innerHTML = "";
        if (!routines.length) { list.innerHTML = '<div class="empty-state">No active routines yet.</div>'; return; }
        routines.forEach(function (r) {
          const item = document.createElement("div"); item.className = "routine-item";
          item.innerHTML = '<div class="grow"><div style="font-weight:600;font-size:14px;">' + r.title + '</div><div style="font-size:12px;color:var(--text-muted);">' + r.freq + '</div></div>';
          const addBtn = document.createElement("button");
          addBtn.type = "button"; addBtn.className = "pill-btn pill-btn-sm"; addBtn.textContent = "Add to Today";
          addBtn.onclick = function () {
            tasks.unshift({ id: uid(), title: r.title, note: r.note || "", completed: false, important: false, workingOn: false, priority: "none", subtasks: [], routineId: r.id });
            saveTasks(); renderTasks(); showToast("Added to Today");
          };
          const delBtn = document.createElement("button");
          delBtn.type = "button"; delBtn.className = "pill-btn pill-btn-sm pill-btn-danger"; delBtn.textContent = "Delete";
          delBtn.onclick = function () { routines = routines.filter(function (x) { return x.id !== r.id; }); saveRoutines(); renderRoutines(); };
          item.append(addBtn, delBtn); list.appendChild(item);
        });
      }

      function populateRoutineCalendar() {
        const monthSel = document.getElementById("routineYearMonthSelect");
        if (monthSel && !monthSel.children.length) {
          MONTHS.forEach(function (m, i) { const opt = document.createElement("option"); opt.value = String(i + 1); opt.textContent = m; monthSel.appendChild(opt); });
        }
        const grid = document.getElementById("miniCalendarGrid");
        const hiddenInput = document.getElementById("routineMonthDayInput");
        const label = document.getElementById("routineMonthDayLabel");
        grid.innerHTML = "";
        for (let d = 1; d <= 31; d++) {
          const btn = document.createElement("button"); btn.type = "button";
          btn.className = "mini-cal-day" + (Number(hiddenInput.value) === d ? " is-selected" : "");
          btn.textContent = String(d);
          btn.onclick = function () { hiddenInput.value = String(d); label.textContent = "Day " + d; populateRoutineCalendar(); };
          grid.appendChild(btn);
        }
      }

      function openRoutinePage() {
        ["settings-drawer", "detail-drawer", "archive-page", "today-page"].forEach(function (id) { document.getElementById(id).classList.add("is-hidden"); });
        document.getElementById("routine-page").classList.remove("is-hidden");
        populateRoutineCalendar(); renderRoutines();
      }
      function closeRoutinePage() {
        ["routine-page", "archive-page"].forEach(function (id) { document.getElementById(id).classList.add("is-hidden"); });
        document.getElementById("today-page").classList.remove("is-hidden");
        document.querySelector(".top-actions-fab").classList.remove("is-hidden");
      }
      function openArchivePage() {
        ["settings-drawer", "detail-drawer", "routine-page", "today-page"].forEach(function (id) { document.getElementById(id).classList.add("is-hidden"); });
        document.getElementById("archive-page").classList.remove("is-hidden");
        document.querySelector(".top-actions-fab").classList.add("is-hidden");
        isClearArchiveConfirming = false; renderArchive();
      }

      on("quickAddForm", "submit", function (e) {
        e.preventDefault();
        const input = document.getElementById("quickAddInput");
        const title = input.value.trim();
        if (!title) return;
        tasks.unshift({ id: uid(), title: title, note: "", completed: false, important: quickAddImportant, workingOn: false, priority: "none", subtasks: [], routineId: null });
        input.value = ""; quickAddImportant = false;
        document.getElementById("quickAddStarBtn").classList.remove("is-active");
        playAddChime(); saveTasks(); renderTasks();
      });
      on("quickAddStarBtn", "click", function () {
        quickAddImportant = !quickAddImportant;
        this.classList.toggle("is-active", quickAddImportant);
        this.setAttribute("aria-pressed", String(quickAddImportant));
      });
      on("quickAddBtn", "click", openRoutinePage);
      on("routineBackBtn", "click", closeRoutinePage);
      on("archiveBackBtn", "click", closeRoutinePage);
      on("openRoutinesFromSettingsBtn", "click", openRoutinePage);
      on("drawerOpenRoutinesBtn", "click", openRoutinePage);
      on("archiveTopBtn", "click", function () {
        if (!document.getElementById("archive-page").classList.contains("is-hidden")) closeRoutinePage(); else openArchivePage();
      });
      on("settingsBtn", "click", function () {
        renderSyncSettings(); renderWorkModeSettings();
        document.getElementById("settings-drawer").classList.remove("is-hidden");
      });
      on("settingsCloseBtn", "click", function () { document.getElementById("settings-drawer").classList.add("is-hidden"); });
      on("settings-drawer", "click", function (e) { if (e.target === e.currentTarget) e.currentTarget.classList.add("is-hidden"); });
      on("clearArchivePageBtn", "click", function () {
        if (!isClearArchiveConfirming) { isClearArchiveConfirming = true; renderArchive(); return; }
        tasks = tasks.filter(function (t) { return !t.completed; });
        isClearArchiveConfirming = false; saveTasks(); renderTasks(); renderArchive();
      });
      on("drawerCloseBtn", "click", function () { document.getElementById("detail-drawer").classList.add("is-hidden"); selectedTaskId = null; });
      on("detail-drawer", "click", function (e) { if (e.target === e.currentTarget) { e.currentTarget.classList.add("is-hidden"); selectedTaskId = null; } });
      on("drawerEditToggleBtn", "click", function () { isDetailEditing = !isDetailEditing; document.getElementById("drawerRoutinePanel").classList.toggle("is-hidden", !isDetailEditing); });
      on("drawerTitleInput", "input", function (e) { const t = tasks.find(function (x) { return x.id === selectedTaskId; }); if (t) { t.title = e.target.value; saveTasks(); renderTasks(); } });
      on("drawerNoteInput", "input", function (e) { const t = tasks.find(function (x) { return x.id === selectedTaskId; }); if (t) { t.note = e.target.value; saveTasks(); renderTasks(); } });
      document.querySelectorAll("#drawerPriorityRow .priority-btn").forEach(function (btn) {
        btn.onclick = function () {
          const t = tasks.find(function (x) { return x.id === selectedTaskId; });
          if (!t) return; t.priority = btn.dataset.priority;
          document.querySelectorAll("#drawerPriorityRow .priority-btn").forEach(function (b) { b.classList.toggle("is-active", b === btn); });
          saveTasks(); renderTasks();
        };
      });
      on("drawerAddSubtaskBtn", "click", function () {
        const t = tasks.find(function (x) { return x.id === selectedTaskId; });
        if (!t) return; t.subtasks = t.subtasks || []; t.subtasks.push({ id: uid(), title: "", completed: false });
        saveTasks(); renderDrawerSubtasks(t); renderTasks();
      });
      on("drawerDeleteTaskBtn", "click", function () {
        tasks = tasks.filter(function (x) { return x.id !== selectedTaskId; });
        selectedTaskId = null; document.getElementById("detail-drawer").classList.add("is-hidden"); saveTasks(); renderTasks();
      });
      on("deleteSelectedBtn", "click", function () { tasks = tasks.filter(function (x) { return !selectedTaskIds.has(x.id); }); selectedTaskIds.clear(); isSelectionMode = false; saveTasks(); renderTasks(); });
      on("clearSelectionBtn", "click", function () { selectedTaskIds.clear(); isSelectionMode = false; renderTasks(); });
      on("toggleWorkingOnBtn", "click", function () { showWorkingOn = !showWorkingOn; localStorage.setItem(STORAGE_KEYS.showWorkingOn, String(showWorkingOn)); updateWorkingOnButton(); renderTasks(); });
      on("saveSyncConfigBtn", "click", function () {
        syncConfig.workerUrl = document.getElementById("syncWorkerUrlInput").value.trim();
        syncConfig.personalKey = document.getElementById("syncKeyPersonalInput").value.trim() || "kineta-personal";
        syncConfig.workKey = document.getElementById("syncKeyWorkInput").value.trim() || "kineta-work";
        syncConfig.token = document.getElementById("syncTokenInput").value;
        saveSyncConfig();
        showToast("Sync settings saved");
        syncModeWithWorker(currentModePrefix(), true);
      });
      on("syncNowBtn", "click", function () { syncModeWithWorker(currentModePrefix(), true); });
      on("workModeEnabledInput", "change", function (e) { workSchedule.enabled = !!e.target.checked; localStorage.setItem(STORAGE_KEYS.workSchedule, JSON.stringify(workSchedule)); syncActiveModeArrays(); renderTasks(); renderRoutines(); });
      on("workSchedStartInput", "change", function (e) { workSchedule.start = e.target.value || "09:00"; localStorage.setItem(STORAGE_KEYS.workSchedule, JSON.stringify(workSchedule)); syncActiveModeArrays(); renderTasks(); renderRoutines(); });
      on("workSchedEndInput", "change", function (e) { workSchedule.end = e.target.value || "17:00"; localStorage.setItem(STORAGE_KEYS.workSchedule, JSON.stringify(workSchedule)); syncActiveModeArrays(); renderTasks(); renderRoutines(); });
      document.querySelectorAll("#workDaysRow .day-chip").forEach(function (chip) {
        chip.addEventListener("click", function () {
          const day = Number(chip.dataset.day);
          const idx = workSchedule.days.indexOf(day);
          if (idx >= 0) workSchedule.days.splice(idx, 1); else workSchedule.days.push(day);
          localStorage.setItem(STORAGE_KEYS.workSchedule, JSON.stringify(workSchedule));
          renderWorkModeSettings(); syncActiveModeArrays(); renderTasks(); renderRoutines();
        });
      });
      on("workModeBadge", "click", function () {
        if (!isWorkMode) return;
        clearTimeout(workPauseTimeout);
        manualWorkOverride = false;
        syncActiveModeArrays(); renderTasks(); renderRoutines();
        showToast("Switched to Personal for 1 minute");
        workPauseTimeout = setTimeout(function () {
          manualWorkOverride = null;
          if (syncActiveModeArrays()) {
            renderTasks(); renderRoutines();
            showToast(isWorkMode ? "Switched back to Work Mode" : "Personal Mode");
          }
        }, 60000);
      });
      on("workModeManualBtn", "click", function () {
        clearTimeout(workPauseTimeout);
        manualWorkOverride = manualWorkOverride === null ? true : (manualWorkOverride ? false : null);
        syncActiveModeArrays(); renderTasks(); renderRoutines();
      });
      on("uploadCustomBgBtn", "click", function () { document.getElementById("uploadCustomBgInput").click(); });
      on("uploadCustomBgInput", "change", function (e) {
        const file = e.target.files && e.target.files[0]; if (!file) return;
        const reader = new FileReader();
        reader.onload = function () { applyBackground({ type: "custom", value: String(reader.result || "") }); };
        reader.readAsDataURL(file); e.target.value = "";
      });
      on("exportBackupBtn", "click", function () {
        const blob = new Blob([JSON.stringify({ personalTasks, personalRoutines, workTasks, workRoutines, bgConfig, syncConfig }, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob); const a = document.createElement("a");
        a.href = url; a.download = "kineta-backup-" + todayIso() + ".json"; a.click(); URL.revokeObjectURL(url);
      });
      on("importBackupBtn", "click", function () { document.getElementById("importBackupInput").click(); });
      on("importMenuToggleBtn", "click", function () {
        const menu = document.getElementById("importSyncMenu");
        if (!menu) return;
        const willOpen = menu.classList.contains("is-hidden");
        menu.classList.toggle("is-hidden", !willOpen);
        this.setAttribute("aria-expanded", String(willOpen));
      });
      on("importBackupInput", "change", function (e) {
        const file = e.target.files && e.target.files[0]; if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const d = JSON.parse(String(reader.result || "{}"));
            if (Array.isArray(d.personalTasks)) personalTasks = d.personalTasks;
            if (Array.isArray(d.personalRoutines)) personalRoutines = d.personalRoutines;
            if (Array.isArray(d.workTasks)) workTasks = d.workTasks;
            if (Array.isArray(d.workRoutines)) workRoutines = d.workRoutines;
            if (d.bgConfig) applyBackground(d.bgConfig);
            if (d.syncConfig) { syncConfig = { ...syncConfig, ...d.syncConfig }; saveSyncConfig(); }
            localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(personalTasks));
            localStorage.setItem(STORAGE_KEYS.routines, JSON.stringify(personalRoutines));
            localStorage.setItem(STORAGE_KEYS.workTasks, JSON.stringify(workTasks));
            localStorage.setItem(STORAGE_KEYS.workRoutines, JSON.stringify(workRoutines));
            syncActiveModeArrays(); renderTasks(); renderRoutines(); showToast("Backup imported");
          } catch (err) { showToast("Invalid backup"); }
        };
        reader.readAsText(file); e.target.value = "";
      });
      on("fullscreenBtn", "click", function () { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () {}); else document.exitFullscreen().catch(function () {}); });
      on("fullscreenTopBtn", "click", function () { if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(function () {}); else document.exitFullscreen().catch(function () {}); });
      document.addEventListener("fullscreenchange", function () {
        const isFs = !!document.fullscreenElement;
        document.querySelectorAll(".fullscreen-expand-icon").forEach(function (el) { el.classList.toggle("is-hidden", isFs); });
        document.querySelectorAll(".fullscreen-collapse-icon").forEach(function (el) { el.classList.toggle("is-hidden", !isFs); });
        const fsBtn = document.getElementById("fullscreenBtn");
        if (fsBtn) fsBtn.textContent = isFs ? "Exit Full Screen" : "Full Screen";
      });
      on("routineFreqSelect", "change", function (e) {
        const v = e.target.value;
        document.getElementById("routineWeekdaysWrap").classList.toggle("is-hidden", v !== "weekly");
        document.getElementById("routineMonthDayWrap").classList.toggle("is-hidden", v !== "monthly");
        document.getElementById("routineYearlyWrap").classList.toggle("is-hidden", v !== "yearly");
      });
      document.querySelectorAll("#routineWeekdays .day-chip").forEach(function (chip) {
        chip.addEventListener("click", function () { chip.classList.toggle("is-active"); });
      });
      on("routineMonthDayTrigger", "click", function () { document.getElementById("miniCalendarPopover").classList.toggle("is-hidden"); });
      on("miniCalCloseBtn", "click", function () { document.getElementById("miniCalendarPopover").classList.add("is-hidden"); });
      on("routineForm", "submit", function (e) {
        e.preventDefault();
        const title = document.getElementById("routineTitleInput").value.trim(); if (!title) return;
        routines.unshift({ id: uid(), title: title, note: document.getElementById("routineNoteInput").value.trim(), freq: document.getElementById("routineFreqSelect").value });
        saveRoutines(); document.getElementById("routineTitleInput").value = ""; document.getElementById("routineNoteInput").value = "";
        renderRoutines(); showToast("Routine saved");
      });

      loadState();
      updateHeaderDate();
      renderPresetGrid();
      renderSoundThemes();
      renderWorkModeSettings();
      renderSyncSettings();
      applyBackground(bgConfig);
      updateWorkingOnButton();
      renderTasks();

      setInterval(function () {
        if (syncActiveModeArrays()) {
          renderTasks(); renderRoutines();
          syncModeWithWorker(currentModePrefix(), false);
        }
      }, 30000);

      window.addEventListener("online", function () { syncModeWithWorker(currentModePrefix(), false); });
      syncModeWithWorker(currentModePrefix(), false);

      const splashEl = document.getElementById("splash-screen");
      function dismissSplash() {
        if (!splashEl || splashEl.classList.contains("is-done")) return;
        splashEl.style.opacity = ""; splashEl.style.visibility = ""; splashEl.classList.add("is-done");
      }
      if (splashEl) { splashEl.addEventListener("click", dismissSplash); setTimeout(dismissSplash, 1600); }
    })();
  </script>
  <script>
    if (typeof navigator.serviceWorker !== "undefined" && (location.protocol === "https:" || location.protocol === "http:")) {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    }
  </script>
</body>
</html>
