// VERTICAL SLICE - NOT FOR PRODUCTION
// Validation Question: 一个从零开始的玩家，能否在3分钟内体验到"我的选择塑造了故事"的核心幻想？
// Date: 2026-06-05

export class ResponsiveLayout {
  constructor() {
    this.breakpoints = { mobile: 600, tablet: 1024 };
    this._current = this._detect();
    this._listeners = [];

    window.addEventListener('resize', () => {
      const newBreakpoint = this._detect();
      if (newBreakpoint !== this._current) {
        this._current = newBreakpoint;
        this._listeners.forEach(fn => fn(newBreakpoint));
      }
    });
  }

  getCurrentBreakpoint() {
    return this._current;
  }

  onBreakpointChange(callback) {
    this._listeners.push(callback);
  }

  _detect() {
    const w = window.innerWidth;
    if (w < this.breakpoints.mobile) return 'mobile';
    if (w < this.breakpoints.tablet) return 'tablet';
    return 'desktop';
  }
}
