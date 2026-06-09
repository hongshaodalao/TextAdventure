/**
 * TextAdventure — MVP 引擎
 * 单文件实现，包含所有核心模块
 */

// ─── 多语言支持 ──────────────────────────────────────────────────────────────

class I18n {
  constructor() {
    this.locale = localStorage.getItem('ta_locale') || 'zh';
    this.translations = {
      zh: {
        'menu.new': '📖 开始新游戏',
        'menu.select': '📚 选择故事',
        'menu.load': '💾 读取存档',
        'menu.resume': '▶️ 继续游戏',
        'menu.stats': '📊 结局统计',
        'menu.settings': '⚙️ 设置',
        'menu.editor': '✏️ 故事编辑器',
        'menu.back': '← 返回主菜单',
        'menu.title': 'TextAdventure',
        'menu.subtitle': 'AI 驱动的互动小说引擎',
        'menu.info': '每一个选择都塑造着叙事的走向',
        'settings.title': '⚙️ 设置',
        'settings.speed': '文字显示速度',
        'settings.sound': '音效',
        'settings.clear': '🗑️ 清除所有存档',
        'settings.lang': '语言',
        'stats.title': '📊 结局统计',
        'stats.endings': '已发现结局',
        'stats.choices': '选择历史',
        'stats.visited': '已访问场景',
        'achievements.title': '🏆 成就',
        'progress': '进度',
        'scenes': '场景',
        'toast.saved': '设置已保存',
        'toast.sound_on': '音效已开启',
        'toast.sound_off': '音效已关闭',
        'toast.cleared': '所有存档已清除',
        'toast.copied': '链接已复制到剪贴板',
        'toast.favorite': '已收藏',
        'toast.unfavorite': '已取消收藏',
        'toast.rated': '已评分',
        'ending.complete': '— 完 —',
        'ending.discovered': '已发现',
        'ending.ending': '个结局',
        'btn.restart': '📖 重新开始',
        'btn.menu': '🏠 回到主菜单',
        'btn.close': '✕ 关闭',
        'btn.share': '📤 分享',
        'search.placeholder': '🔍 搜索故事...',
        'search.no_results': '未找到匹配的故事',
        'filter.tags': '筛选标签',
        'filter.all': '全部',
        'recent.title': '最近游玩',
        'editor.title': '✏️ 故事编辑器',
        'editor.desc': '编写你的故事，然后点击"测试"来预览。',
        'editor.test': '🎮 测试故事',
        'editor.save': '💾 保存故事',
        'confirm.clear': '确定要清除所有存档吗？此操作不可撤销。',
        'error.not_found': '不存在',
        'error.load_failed': '加载失败',
        'error.parse_error': '解析错误',
      },
      en: {
        'menu.new': '📖 New Game',
        'menu.select': '📚 Select Story',
        'menu.load': '💾 Load Save',
        'menu.resume': '▶️ Continue',
        'menu.stats': '📊 Statistics',
        'menu.settings': '⚙️ Settings',
        'menu.editor': '✏️ Story Editor',
        'menu.back': '← Back to Menu',
        'menu.title': 'TextAdventure',
        'menu.subtitle': 'AI-Powered Interactive Fiction Engine',
        'menu.info': 'Every choice shapes the narrative',
        'settings.title': '⚙️ Settings',
        'settings.speed': 'Text Speed',
        'settings.sound': 'Sound',
        'settings.clear': '🗑️ Clear All Saves',
        'settings.lang': 'Language',
        'stats.title': '📊 Statistics',
        'stats.endings': 'Endings Discovered',
        'stats.choices': 'Choices Made',
        'stats.visited': 'Scenes Visited',
        'achievements.title': '🏆 Achievements',
        'progress': 'Progress',
        'scenes': 'scenes',
        'toast.saved': 'Settings saved',
        'toast.sound_on': 'Sound enabled',
        'toast.sound_off': 'Sound disabled',
        'toast.cleared': 'All saves cleared',
        'toast.copied': 'Link copied to clipboard',
        'toast.favorite': 'Added to favorites',
        'toast.unfavorite': 'Removed from favorites',
        'toast.rated': 'Rated',
        'ending.complete': '— The End —',
        'ending.discovered': 'Discovered',
        'ending.ending': 'endings',
        'btn.restart': '📖 Restart',
        'btn.menu': '🏠 Back to Menu',
        'btn.close': '✕ Close',
        'btn.share': '📤 Share',
        'search.placeholder': '🔍 Search stories...',
        'search.no_results': 'No stories found',
        'filter.tags': 'Filter by tag',
        'filter.all': 'All',
        'recent.title': 'Recently Played',
        'editor.title': '✏️ Story Editor',
        'editor.desc': 'Write your story, then click "Test" to preview.',
        'editor.test': '🎮 Test Story',
        'editor.save': '💾 Save Story',
        'confirm.clear': 'Are you sure you want to clear all saves? This cannot be undone.',
        'error.not_found': 'not found',
        'error.load_failed': 'Load failed',
        'error.parse_error': 'Parse error',
      },
      ja: {
        'menu.new': '📖 新しいゲーム',
        'menu.select': '📚 ストーリー選択',
        'menu.load': '💾 セーブ読込',
        'menu.resume': '▶️ 続きから',
        'menu.stats': '📊 統計',
        'menu.settings': '⚙️ 設定',
        'menu.editor': '✏️ ストーリーエディター',
        'menu.back': '← メインメニューに戻る',
        'menu.title': 'TextAdventure',
        'menu.subtitle': 'AI搭載インタラクティブフィクションエンジン',
        'menu.info': 'すべての選択が物語を形作る',
        'settings.title': '⚙️ 設定',
        'settings.speed': 'テキスト速度',
        'settings.sound': 'サウンド',
        'settings.clear': '🗑️ 全セーブ削除',
        'settings.lang': '言語',
        'stats.title': '📊 統計',
        'stats.endings': '発見済みエンディング',
        'stats.choices': '選択履歴',
        'stats.visited': '訪問済みシーン',
        'achievements.title': '🏆 実績',
        'progress': '進捗',
        'scenes': 'シーン',
        'toast.saved': '設定保存済み',
        'toast.sound_on': 'サウンドON',
        'toast.sound_off': 'サウンドOFF',
        'toast.cleared': '全セーブ削除済み',
        'toast.copied': 'リンクコピー済み',
        'toast.favorite': 'お気に入り追加',
        'toast.unfavorite': 'お気に入り解除',
        'toast.rated': '評価済み',
        'ending.complete': '— 終 —',
        'ending.discovered': '発見',
        'ending.ending': 'エンディング',
        'btn.restart': '📖 リスタート',
        'btn.menu': '🏠 メインメニュー',
        'btn.close': '✕ 閉じる',
        'btn.share': '📤 共有',
        'search.placeholder': '🔍 ストーリー検索...',
        'search.no_results': 'ストーリーが見つかりません',
        'filter.tags': 'タグで絞り込み',
        'filter.all': 'すべて',
        'recent.title': '最近プレイ',
        'editor.title': '✏️ ストーリーエディター',
        'editor.desc': 'ストーリーを書いて「テスト」でプレビュー',
        'editor.test': '🎮 テスト',
        'editor.save': '💾 保存',
        'confirm.clear': '全セーブを削除しますか？元に戻せません。',
        'error.not_found': '見つかりません',
        'error.load_failed': '読込失敗',
        'error.parse_error': '解析エラー',
      }
    };
  }

  t(key) {
    return this.translations[this.locale]?.[key] || key;
  }

  setLocale(locale) {
    this.locale = locale;
    localStorage.setItem('ta_locale', locale);
  }

  getLocale() {
    return this.locale;
  }
}

// ─── 故事加载器 ──────────────────────────────────────────────────────────────

class StoryLoader {
  constructor(storiesPath = 'stories/') {
    this.storiesPath = storiesPath;
    this.cache = new Map();
    this.manifestCache = null;
  }

  async loadStory(storyId) {
    // 检查缓存
    if (this.cache.has(storyId)) {
      return this.cache.get(storyId);
    }

    const response = await fetch(`${this.storiesPath}${storyId}.md`);
    if (!response.ok) throw new Error(`故事 "${storyId}" 不存在`);
    const raw = await response.text();
    const metadata = this._parseFrontmatter(raw, storyId);
    const story = { id: storyId, raw, metadata };

    // 缓存故事
    this.cache.set(storyId, story);
    return story;
  }

  async listStories() {
    // 检查缓存
    if (this.manifestCache) {
      return this.manifestCache;
    }

    try {
      const response = await fetch(`${this.storiesPath}stories.json`);
      this.manifestCache = await response.json();
      return this.manifestCache;
    } catch { return []; }
  }

  _parseFrontmatter(raw, storyId) {
    const match = raw.match(/^---\n([\s\S]*?)\n---/);
    if (!match) return { id: storyId, title: storyId };
    const meta = { id: storyId, title: storyId };
    for (const line of match[1].split('\n')) {
      const [key, ...val] = line.split(':');
      if (key && val.length) meta[key.trim()] = val.join(':').trim();
    }
    return meta;
  }

  // 清除缓存
  clearCache() {
    this.cache.clear();
    this.manifestCache = null;
  }
}

// ─── Markdown 解析器 ─────────────────────────────────────────────────────────

class MarkdownParser {
  parse(markdown) {
    const scenes = {};
    const content = markdown.replace(/^---\n[\s\S]*?\n---\n?/, '');
    const lines = content.split('\n');
    let current = null, body = [];

    for (const line of lines) {
      const match = line.match(/^## (场景|结局): (\S+)/);
      if (match) {
        if (current) scenes[current.id] = this._parseScene(current.id, body.join('\n').trim(), current.isEnding);
        current = { id: match[2], isEnding: match[1] === '结局' };
        body = [];
      } else if (current) {
        body.push(line);
      }
    }
    if (current) scenes[current.id] = this._parseScene(current.id, body.join('\n').trim(), current.isEnding);

    return { scenes, rootSceneId: scenes['start'] ? 'start' : Object.keys(scenes)[0] };
  }

  _parseScene(id, body, isEnding) {
    const textLines = [], choices = [], variableSets = [];
    for (const line of body.split('\n')) {
      const t = line.trim();
      const cm = t.match(/^- \[(.+?)\]\(#([\w-]+)\)/);
      if (cm) {
        const c = { text: cm[1], target: cm[2] };
        const cond = t.match(/<!-- if (.+?) -->/);
        if (cond) c.condition = cond[1].trim();
        choices.push(c);
        continue;
      }
      const sm = t.match(/^<!-- set (\w+)\s*=\s*(.+?) -->$/);
      if (sm) { variableSets.push({ key: sm[1], value: this._parseValue(sm[2].trim()) }); continue; }
      if (t && !t.startsWith('<!--')) textLines.push(t);
    }
    return { id, text: textLines.join('\n'), choices, isEnding, variableSets };
  }

  _parseValue(v) {
    if (v === 'true') return true;
    if (v === 'false') return false;
    if (/^\d+$/.test(v)) return parseInt(v);
    if (v.startsWith('"') && v.endsWith('"')) return v.slice(1, -1);
    return v;
  }
}

// ─── 状态管理器 ──────────────────────────────────────────────────────────────

class StateManager {
  constructor() { this.reset(); }
  reset() { this.history = []; this.visited = new Set(); this.endings = new Set(); this.vars = {}; }
  recordChoice(scene, choice, target) { this.history.push({ scene, choice, target, ts: Date.now() }); }
  recordVisit(id) { this.visited.add(id); }
  recordEnding(id) { this.endings.add(id); }
  setVar(k, v) { v === undefined ? delete this.vars[k] : this.vars[k] = v; }
  getVar(k) { return this.vars[k]; }
  hasVisited(id) { return this.visited.has(id); }
  getSnapshot() { return { h: [...this.history], v: [...this.visited], e: [...this.endings], vars: {...this.vars} }; }
  loadSnapshot(s) { this.history = s.h||[]; this.visited = new Set(s.v||[]); this.endings = new Set(s.e||[]); this.vars = s.vars||{}; }
}

// ─── 选择系统 ────────────────────────────────────────────────────────────────

class ChoiceSystem {
  constructor(state) { this.state = state; }
  getAvailable(scene) {
    return (scene?.choices||[]).filter(c => !c.condition || this._eval(c.condition));
  }
  _eval(cond) {
    try {
      if (cond.includes(' AND ')) return cond.split(' AND ').every(p => this._eval(p.trim()));
      if (cond.includes(' OR ')) return cond.split(' OR ').some(p => this._eval(p.trim()));
      if (cond.startsWith('NOT ')) return !this._eval(cond.slice(4));
      const vm = cond.match(/^visited\((\w+)\)$/);
      if (vm) return this.state.hasVisited(vm[1]);
      const cm = cond.match(/^(\w+)\s*(>|<|>=|<=|==|!=)\s*(\d+)$/);
      if (cm) { const v = this.state.getVar(cm[1])||0; return eval(`${v}${cm[2]}${cm[3]}`); }
      if (/^[a-zA-Z_]\w*$/.test(cond)) return !!this.state.getVar(cond);
      return true;
    } catch { return true; }
  }
}

// ─── 存档系统 ────────────────────────────────────────────────────────────────

class SaveSystem {
  constructor(state) { this.state = state; this.prefix = 'ta_save_'; }
  save(slot, storyId, sceneId) {
    const data = { v:1, storyId, state:this.state.getSnapshot(), savedAt:Date.now(), scene:sceneId };
    try { localStorage.setItem(this.prefix+slot, JSON.stringify(data)); } catch(e) { throw new Error('存储不可用'); }
  }
  load(slot) {
    const raw = localStorage.getItem(this.prefix+slot);
    if (!raw) return null;
    try { return JSON.parse(raw); } catch { localStorage.removeItem(this.prefix+slot); return null; }
  }
  list() {
    const list = [];
    for (let i = 0; i <= 3; i++) { const d = this.load(i); list.push({ slot:i, empty:!d, data:d }); }
    return list;
  }
}

// ─── 音效系统 ──────────────────────────────────────────────────────────────

class SoundSystem {
  constructor() {
    this.enabled = localStorage.getItem('ta_sound') !== 'off';
    this.audioContext = null;
  }

  _getContext() {
    if (!this.audioContext) {
      this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    return this.audioContext;
  }

  playClick() {
    if (!this.enabled) return;
    const ctx = this._getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 800;
    gain.gain.value = 0.1;
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.1);
  }

  playTransition() {
    if (!this.enabled) return;
    const ctx = this._getContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 400;
    osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.3);
    gain.gain.value = 0.05;
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.3);
  }

  toggle() {
    this.enabled = !this.enabled;
    localStorage.setItem('ta_sound', this.enabled ? 'on' : 'off');
    return this.enabled;
  }
}

// ─── 主应用 ──────────────────────────────────────────────────────────────────

class App {
  constructor() {
    this.i18n = new I18n();
    this.storyLoader = new StoryLoader();
    this.parser = new MarkdownParser();
    this.state = new StateManager();
    this.choices = new ChoiceSystem(this.state);
    this.saves = new SaveSystem(this.state);
    this.sound = new SoundSystem();

    this.storyData = null;
    this.currentScene = null;
    this.currentStoryId = 'dark-room';

    this.els = {
      menu: document.getElementById('main-menu'),
      menuBtns: document.getElementById('menu-buttons'),
      game: document.getElementById('game'),
      text: document.getElementById('story-text'),
      choices: document.getElementById('choices'),
      btnMenu: document.getElementById('btn-menu'),
    };

    this._bind();
  }

  async init() {
    // 检查 URL 参数
    const params = new URLSearchParams(window.location.search);
    const storyId = params.get('story');
    if (storyId) {
      await this._startStory(storyId);
    } else {
      const stories = await this.storyLoader.listStories();
      this._showMenu(stories.length);
    }
  }

  _bind() {
    this.els.btnMenu.onclick = () => this._showMenu();

    // 分享按钮
    document.getElementById('btn-share')?.addEventListener('click', () => {
      this._shareStory();
    });

    this.els.choices.addEventListener('click', (e) => {
      const btn = e.target.closest('.choice-btn');
      if (!btn || btn.classList.contains('disabled')) return;
      this._onChoice(btn.dataset.target, btn.textContent);
    });

    // 键盘快捷键
    document.addEventListener('keydown', (e) => {
      // 游戏中的快捷键
      if (this.els.game.style.display === 'block') {
        // 数字键选择选项
        if (e.key >= '1' && e.key <= '9') {
          const idx = parseInt(e.key) - 1;
          const btns = this.els.choices.querySelectorAll('.choice-btn:not(.disabled)');
          if (btns[idx]) btns[idx].click();
        }
        // R 键重新开始
        if (e.key === 'r' || e.key === 'R') {
          if (this.currentStoryId) this._startStory(this.currentStoryId);
        }
        // S 键保存
        if (e.key === 's' || e.key === 'S') {
          if (this.currentStoryId && this.currentScene) {
            this.saves.save(1, this.currentStoryId, this.currentScene.id);
            this._toast('已保存', 'success');
          }
        }
        // L 键加载
        if (e.key === 'l' || e.key === 'L') {
          const data = this.saves.load(1);
          if (data) {
            this.state.loadSnapshot(data.state);
            this._startStory(data.storyId).then(() => {
              const scene = this.storyData.scenes[data.scene];
              if (scene) this._showScene(scene);
            });
          }
        }
      }
      // Escape 键返回主菜单
      if (e.key === 'Escape') this._showMenu();
    });

    // 深色模式切换
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      const savedTheme = localStorage.getItem('ta_theme');
      if (savedTheme === 'dark') document.body.classList.add('dark');
      themeBtn.onclick = () => {
        document.body.classList.toggle('dark');
        localStorage.setItem('ta_theme', document.body.classList.contains('dark') ? 'dark' : 'light');
        themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
      };
      themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
    }

    // 移动端手势支持
    this._setupTouchGestures();
  }

  _setupTouchGestures() {
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;

    const gameContainer = document.getElementById('game-container');
    if (!gameContainer) return;

    gameContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    gameContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      touchEndY = e.changedTouches[0].screenY;
      this._handleSwipe(touchStartX, touchStartY, touchEndX, touchEndY);
    }, { passive: true });
  }

  _handleSwipe(startX, startY, endX, endY) {
    const diffX = endX - startX;
    const diffY = endY - startY;
    const minSwipeDistance = 50;

    // 水平滑动
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > minSwipeDistance) {
      if (diffX > 0) {
        // 右滑 - 返回
        if (this.els.game.style.display === 'block') {
          this._showMenu();
        }
      }
    }
  }

  _shareStory() {
    const url = window.location.origin + window.location.pathname + '?story=' + this.currentStoryId;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(() => {
        this._toast('链接已复制到剪贴板', 'success');
      }).catch(() => {
        this._toast('复制失败，请手动复制: ' + url);
      });
    } else {
      this._toast('分享链接: ' + url);
    }
  }

  _showMenu(storyCount) {
    this.els.menu.style.display = 'flex';
    this.els.game.style.display = 'none';

    const hasAutoSave = !!this.saves.load(0);
    const endings = this.state.endings.size;
    const recent = this._getRecentPlays();
    const t = (key) => this.i18n.t(key);

    let recentHtml = '';
    if (recent.length > 0) {
      recentHtml = `
        <div style="margin-bottom:16px;padding:12px;background:rgba(255,255,255,0.6);border-radius:8px;">
          <p style="font-size:0.85rem;color:#8B7D6B;margin-bottom:8px;">${t('recent.title')}:</p>
          ${recent.map(r => `<button class="menu-btn" data-recent="${r.id}" style="font-size:0.9rem;padding:8px 12px;margin-bottom:4px;">📖 ${r.title} (${r.time})</button>`).join('')}
        </div>
      `;
    }

    this.els.menuBtns.innerHTML = `
      <button class="menu-btn primary" data-action="new">${t('menu.new')}</button>
      <button class="menu-btn" data-action="select">${t('menu.select')}</button>
      <button class="menu-btn" data-action="load">${t('menu.load')}</button>
      ${hasAutoSave ? `<button class="menu-btn" data-action="resume">${t('menu.resume')}</button>` : ''}
      ${recentHtml}
      <button class="menu-btn" data-action="stats">${t('menu.stats')} (${endings} ${t('ending.discovered')})</button>
      <button class="menu-btn" data-action="favorites">❤️ 我的收藏</button>
      <button class="menu-btn" data-action="reading-history">📖 阅读历史</button>
      <button class="menu-btn" data-action="editor">${t('menu.editor')}</button>
      <button class="menu-btn" data-action="import-export">📥 导入/导出</button>
      <button class="menu-btn" data-action="story-stats">📈 故事统计</button>
      <button class="menu-btn" data-action="settings">${t('menu.settings')}</button>
    `;

    this.els.menuBtns.onclick = (e) => {
      const action = e.target.dataset.action;
      if (e.target.dataset.recent) {
        this._startStory(e.target.dataset.recent);
        return;
      }
      if (!action) return;
      if (action === 'new') this._startStory('dark-room');
      else if (action === 'select') this._showStoryList();
      else if (action === 'load') this._showSaveList('load');
      else if (action === 'resume') this._resume();
      else if (action === 'stats') this._showStats();
      else if (action === 'settings') this._showSettings();
      else if (action === 'editor') this._showEditor();
      else if (action === 'import-export') this._showImportExport();
      else if (action === 'story-stats') this._showStoryStats();
      else if (action === 'favorites') this._showFavorites();
      else if (action === 'reading-history') this._showReadingHistory();
    };
  }

  _showReadingHistory() {
    const recent = JSON.parse(localStorage.getItem('ta_recent') || '[]');
    const storyStats = JSON.parse(localStorage.getItem('ta_story_stats') || '{}');

    if (recent.length === 0) {
      this._toast('还没有阅读历史');
      return;
    }

    // 移除已存在的覆盖层
    document.querySelectorAll('#history-overlay').forEach(el => el.remove());

    const overlay = document.createElement('div');
    overlay.id = 'history-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:linear-gradient(135deg,#FAF6F0,#F0E8DA,#E8DCC8);z-index:300;display:flex;flex-direction:column;';

    // 固定头部
    const header = document.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;padding:12px 16px;background:rgba(250,246,240,0.95);border-bottom:1px solid #E8DFD4;flex-shrink:0;';

    const backBtn = document.createElement('button');
    backBtn.textContent = '← 返回';
    backBtn.style.cssText = 'padding:8px 14px;font-size:0.85rem;background:#fff;border:1px solid #E8DFD4;border-radius:8px;cursor:pointer;font-family:inherit;';
    backBtn.onclick = () => overlay.remove();

    const title = document.createElement('span');
    title.style.cssText = 'flex:1;text-align:center;font-size:1.1rem;font-weight:600;color:#2C2417;';
    title.textContent = '📖 阅读历史';

    header.appendChild(backBtn);
    header.appendChild(title);
    overlay.appendChild(header);

    // 可滚动内容区
    const scrollArea = document.createElement('div');
    scrollArea.style.cssText = 'flex:1;overflow-y:auto;padding:16px;';
    const content = document.createElement('div');
    content.style.cssText = 'max-width:500px;margin:0 auto;';
    scrollArea.appendChild(content);
    overlay.appendChild(scrollArea);

    // 显示阅读历史
    recent.forEach((item, idx) => {
      const stats = storyStats[item.id] || { plays: 0, completions: 0 };
      const card = document.createElement('div');
      card.style.cssText = 'background:rgba(255,255,255,0.8);border-radius:10px;padding:14px;margin-bottom:12px;';
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <span style="font-weight:600;color:#2C2417;">📖 ${item.title}</span>
          <span style="font-size:0.8rem;color:#8B7D6B;">${item.time}</span>
        </div>
        <div style="font-size:0.85rem;color:#8B7D6B;">
          游玩 ${stats.plays} 次 | 完成 ${stats.completions} 次
        </div>
      `;
      card.onclick = () => {
        overlay.remove();
        this._startStory(item.id);
      };
      card.style.cursor = 'pointer';
      card.onmouseover = () => card.style.borderColor = '#C49B2A';
      card.onmouseout = () => card.style.borderColor = 'transparent';
      card.style.border = '1.5px solid transparent';
      content.appendChild(card);
    });

    // 返回按钮
    const backBtnBottom = document.createElement('button');
    backBtnBottom.textContent = '← 返回主菜单';
    backBtnBottom.style.cssText = 'display:block;width:100%;padding:12px;font-size:0.9rem;background:#fff;border:1.5px solid #E8DFD4;border-radius:8px;cursor:pointer;font-family:inherit;margin-top:16px;';
    backBtnBottom.onclick = () => overlay.remove();
    content.appendChild(backBtnBottom);

    document.body.appendChild(overlay);
  }

  _showFavorites() {
    const favorites = JSON.parse(localStorage.getItem('ta_favorites') || '[]');

    if (favorites.length === 0) {
      this._toast('还没有收藏的故事');
      return;
    }

    // 移除已存在的覆盖层
    document.querySelectorAll('#favorites-overlay').forEach(el => el.remove());

    const overlay = document.createElement('div');
    overlay.id = 'favorites-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:linear-gradient(135deg,#FAF6F0,#F0E8DA,#E8DCC8);z-index:300;display:flex;flex-direction:column;';

    // 固定头部
    const header = document.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;padding:12px 16px;background:rgba(250,246,240,0.95);border-bottom:1px solid #E8DFD4;flex-shrink:0;';

    const backBtn = document.createElement('button');
    backBtn.textContent = '← 返回';
    backBtn.style.cssText = 'padding:8px 14px;font-size:0.85rem;background:#fff;border:1px solid #E8DFD4;border-radius:8px;cursor:pointer;font-family:inherit;';
    backBtn.onclick = () => overlay.remove();

    const title = document.createElement('span');
    title.style.cssText = 'flex:1;text-align:center;font-size:1.1rem;font-weight:600;color:#2C2417;';
    title.textContent = '❤️ 我的收藏';

    header.appendChild(backBtn);
    header.appendChild(title);
    overlay.appendChild(header);

    // 可滚动内容区
    const scrollArea = document.createElement('div');
    scrollArea.style.cssText = 'flex:1;overflow-y:auto;padding:16px;';
    const content = document.createElement('div');
    content.style.cssText = 'max-width:500px;margin:0 auto;';
    scrollArea.appendChild(content);
    overlay.appendChild(scrollArea);

    // 加载收藏的故事
    this.storyLoader.listStories().then(stories => {
      const favoriteStories = stories.filter(s => favorites.includes(s.id));
      const ratings = JSON.parse(localStorage.getItem('ta_ratings') || '{}');

      if (favoriteStories.length === 0) {
        content.innerHTML = '<p style="text-align:center;color:#8B7D6B;padding:24px;">没有找到收藏的故事</p>';
        return;
      }

      favoriteStories.forEach(s => {
        const rating = ratings[s.id] || 0;
        const stars = '★'.repeat(rating) + '☆'.repeat(5-rating);

        const btn = document.createElement('button');
        btn.style.cssText = 'display:block;width:100%;padding:12px 14px;margin-bottom:8px;font-size:0.9rem;font-family:inherit;color:#2C2417;background:#fff;border:1.5px solid #E8DFD4;border-radius:10px;cursor:pointer;text-align:left;transition:border-color 0.2s;';
        btn.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;">
            <span style="font-weight:600;">❤️ ${s.title}</span>
            <span style="font-size:0.8rem;color:#C49B2A;">${stars}</span>
          </div>
          <div style="font-size:0.75rem;color:#8B7D6B;">${s.description || ''}</div>
        `;
        btn.onmouseover = () => btn.style.borderColor = '#C49B2A';
        btn.onmouseout = () => btn.style.borderColor = '#E8DFD4';
        btn.onclick = () => {
          overlay.remove();
          this._startStory(s.id);
        };
        content.appendChild(btn);
      });

      // 返回按钮
      const backBtnBottom = document.createElement('button');
      backBtnBottom.textContent = '← 返回主菜单';
      backBtnBottom.style.cssText = 'display:block;width:100%;padding:12px;font-size:0.9rem;background:#fff;border:1.5px solid #E8DFD4;border-radius:8px;cursor:pointer;font-family:inherit;margin-top:16px;';
      backBtnBottom.onclick = () => overlay.remove();
      content.appendChild(backBtnBottom);
    });

    document.body.appendChild(overlay);
  }

  async _startStory(storyId) {
    try {
      // 显示加载动画
      this._showLoading();

      this.state.reset();
      this.currentStoryId = storyId;
      const story = await this.storyLoader.loadStory(storyId);
      this.storyData = this.parser.parse(story.raw);
      this._recordRecentPlay(storyId, story.metadata.title || storyId);
      this._recordStoryPlay(storyId);

      // 隐藏加载动画
      this._hideLoading();

      this.els.menu.style.display = 'none';
      this.els.game.style.display = 'block';
      this._showScene(this.storyData.scenes[this.storyData.rootSceneId]);
    } catch(e) {
      this._hideLoading();
      this._toast(e.message);
    }
  }

  _showLoading() {
    let loading = document.getElementById('loading-overlay');
    if (!loading) {
      loading = document.createElement('div');
      loading.id = 'loading-overlay';
      loading.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(250,246,240,0.95);z-index:500;display:flex;flex-direction:column;align-items:center;justify-content:center;';
      loading.innerHTML = `
        <div style="font-size:2rem;margin-bottom:16px;">📖</div>
        <div style="font-size:1rem;color:#8B7D6B;">加载中...</div>
        <div style="width:60px;height:4px;background:#E8DFD4;border-radius:2px;margin-top:16px;overflow:hidden;">
          <div id="loading-bar" style="width:0%;height:100%;background:#C49B2A;border-radius:2px;transition:width 0.3s;"></div>
        </div>
      `;
      document.body.appendChild(loading);
    }
    loading.style.display = 'flex';

    // 模拟加载进度
    const bar = document.getElementById('loading-bar');
    if (bar) {
      bar.style.width = '0%';
      setTimeout(() => bar.style.width = '30%', 100);
      setTimeout(() => bar.style.width = '60%', 200);
      setTimeout(() => bar.style.width = '90%', 300);
    }
  }

  _hideLoading() {
    const loading = document.getElementById('loading-overlay');
    if (loading) {
      const bar = document.getElementById('loading-bar');
      if (bar) bar.style.width = '100%';
      setTimeout(() => loading.style.display = 'none', 200);
    }
  }

  _showScene(scene) {
    this.currentScene = scene;
    this.state.recordVisit(scene.id);
    for (const vs of scene.variableSets||[]) this.state.setVar(vs.key, vs.value);

    // 进度条
    const totalScenes = Object.keys(this.storyData.scenes).length;
    const visitedCount = this.state.visited.size;
    const progress = Math.round((visitedCount / totalScenes) * 100);
    const progressHtml = `
      <div style="margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;font-size:0.8rem;color:#8B7D6B;margin-bottom:4px;">
          <span>📊 探索进度</span>
          <span>${progress}% (${visitedCount}/${totalScenes})</span>
        </div>
        <div style="width:100%;height:6px;background:#E8DFD4;border-radius:3px;overflow:hidden;">
          <div style="width:${progress}%;height:100%;background:linear-gradient(90deg,#C49B2A,#E8B84B);border-radius:3px;transition:width 0.5s ease;"></div>
        </div>
      </div>
    `;

    this.els.text.innerHTML = progressHtml + scene.text.split('\n').filter(l=>l.trim()).map(l => `<p>${l}</p>`).join('');

    // 平滑滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (scene.isEnding) {
      this.state.recordEnding(scene.id);
      this._recordStoryCompletion(this.currentStoryId);
      this.els.text.innerHTML += `<p class="ending-label">— 完 — (已发现 ${this.state.endings.size} 个结局)</p>`;
      this.els.choices.innerHTML = `
        <button class="choice-btn" data-action="restart">📖 重新开始</button>
        <button class="choice-btn" data-action="menu">🏠 回到主菜单</button>
      `;
      this.els.choices.onclick = (e) => {
        if (e.target.dataset.action === 'restart') this._startStory(this.currentStoryId);
        else if (e.target.dataset.action === 'menu') this._showMenu();
      };
      return;
    }

    const available = this.choices.getAvailable(scene);
    this.els.choices.innerHTML = scene.choices.map(c => {
      const disabled = !available.find(a => a.target === c.target);
      return `<button class="choice-btn${disabled?' disabled':''}" data-target="${c.target}">${c.text}</button>`;
    }).join('');
  }

  async _onChoice(target, text) {
    this.sound.playClick();
    this.state.recordChoice(this.currentScene.id, text, target);

    // 自动保存
    this.saves.save(0, this.currentStoryId, this.currentScene.id);
    this._showAutoSaveIndicator();

    const next = this.storyData.scenes[target];
    if (!next) { this._toast(`场景 "${target}" 不存在`); return; }
    this.sound.playTransition();
    this._showScene(next);
  }

  _showAutoSaveIndicator() {
    // 移除已存在的指示器
    const existing = document.getElementById('autosave-indicator');
    if (existing) existing.remove();

    const indicator = document.createElement('div');
    indicator.id = 'autosave-indicator';
    indicator.style.cssText = 'position:fixed;bottom:20px;right:20px;padding:8px 12px;background:rgba(76,175,80,0.9);color:white;font-size:0.8rem;border-radius:6px;z-index:100;opacity:0;transition:opacity 0.3s;';
    indicator.textContent = '✓ 已自动保存';
    document.body.appendChild(indicator);

    // 显示
    setTimeout(() => indicator.style.opacity = '1', 10);

    // 隐藏
    setTimeout(() => {
      indicator.style.opacity = '0';
      setTimeout(() => indicator.remove(), 300);
    }, 1500);
  }

  _showStoryList() {
    // 移除已存在的覆盖层
    document.querySelectorAll('#story-overlay').forEach(el => el.remove());

    // 创建全屏覆盖
    const overlay = document.createElement('div');
    overlay.id = 'story-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:linear-gradient(135deg,#FAF6F0,#F0E8DA,#E8DCC8);z-index:300;display:flex;flex-direction:column;';

    // 固定头部
    const header = document.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;padding:12px 16px;background:rgba(250,246,240,0.95);border-bottom:1px solid #E8DFD4;flex-shrink:0;';

    const backBtn = document.createElement('button');
    backBtn.textContent = '← 返回';
    backBtn.style.cssText = 'padding:8px 14px;font-size:0.85rem;background:#fff;border:1px solid #E8DFD4;border-radius:8px;cursor:pointer;font-family:inherit;';
    backBtn.onclick = () => overlay.remove();

    const title = document.createElement('span');
    title.style.cssText = 'flex:1;text-align:center;font-size:1.1rem;font-weight:600;color:#2C2417;';

    header.appendChild(backBtn);
    header.appendChild(title);
    overlay.appendChild(header);

    // 可滚动内容区
    const scrollArea = document.createElement('div');
    scrollArea.style.cssText = 'flex:1;overflow-y:auto;padding:16px;';
    const content = document.createElement('div');
    content.style.cssText = 'max-width:500px;margin:0 auto;';
    scrollArea.appendChild(content);
    overlay.appendChild(scrollArea);

    // 搜索栏
    const searchBar = document.createElement('div');
    searchBar.style.cssText = 'display:flex;gap:8px;margin-bottom:12px;';
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = '🔍 搜索故事...';
    searchInput.style.cssText = 'flex:1;padding:10px 14px;border:1.5px solid #E8DFD4;border-radius:8px;font-family:inherit;font-size:0.9rem;outline:none;box-sizing:border-box;';
    searchInput.onfocus = () => searchInput.style.borderColor = '#C49B2A';
    searchInput.onblur = () => searchInput.style.borderColor = '#E8DFD4';
    const sortSelect = document.createElement('select');
    sortSelect.style.cssText = 'padding:10px;border:1.5px solid #E8DFD4;border-radius:8px;font-family:inherit;font-size:0.9rem;outline:none;background:#fff;';
    sortSelect.innerHTML = '<option value="default">默认排序</option><option value="plays">按游玩量</option><option value="rating">按评分</option><option value="favorites">按收藏</option>';
    searchBar.appendChild(searchInput);
    searchBar.appendChild(sortSelect);
    content.appendChild(searchBar);

    // 标签筛选栏
    const tagBar = document.createElement('div');
    tagBar.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px;';
    content.appendChild(tagBar);

    // 推荐区域
    const recommendArea = document.createElement('div');
    recommendArea.style.cssText = 'margin-bottom:16px;';
    content.appendChild(recommendArea);

    // 故事列表容器
    const storyList = document.createElement('div');
    content.appendChild(storyList);

    // 加载故事列表
    this.storyLoader.listStories().then(stories => {
      title.textContent = `📚 选择故事 (${stories.length})`;

      const ratings = JSON.parse(localStorage.getItem('ta_ratings') || '{}');
      const favorites = JSON.parse(localStorage.getItem('ta_favorites') || '[]');
      const allTags = [...new Set(stories.flatMap(s => s.tags || []))];
      let currentTag = null;
      let searchText = '';

      // 推荐系统
      const renderRecommendations = () => {
        recommendArea.innerHTML = '';

        // 收集用户偏好的标签
        const preferredTags = new Map();
        stories.forEach(s => {
          const rating = ratings[s.id] || 0;
          const isFav = favorites.includes(s.id);
          if (rating >= 4 || isFav) {
            (s.tags || []).forEach(tag => {
              preferredTags.set(tag, (preferredTags.get(tag) || 0) + (rating >= 4 ? 2 : 1));
            });
          }
        });

        // 按偏好分数排序标签
        const sortedTags = [...preferredTags.entries()]
          .sort((a, b) => b[1] - a[1])
          .map(([tag]) => tag)
          .slice(0, 3);

        if (sortedTags.length === 0) return;

        // 推荐未评分但符合偏好的故事
        const recommended = stories.filter(s => {
          if (ratings[s.id] || favorites.includes(s.id)) return false;
          return (s.tags || []).some(tag => sortedTags.includes(tag));
        }).slice(0, 3);

        if (recommended.length === 0) return;

        const recommendCard = document.createElement('div');
        recommendCard.style.cssText = 'background:linear-gradient(135deg,#C49B2A20,#E8DFD420);border-radius:10px;padding:14px;margin-bottom:12px;border:1px solid #C49B2A40;';
        recommendCard.innerHTML = `
          <div style="font-size:0.85rem;color:#C49B2A;margin-bottom:8px;">⭐ 为你推荐</div>
          <div style="font-size:0.75rem;color:#8B7D6B;margin-bottom:8px;">基于你喜欢的标签: ${sortedTags.join(', ')}</div>
        `;

        recommended.forEach(s => {
          const btn = document.createElement('button');
          btn.style.cssText = 'display:block;width:100%;padding:8px 10px;margin-bottom:6px;font-size:0.85rem;font-family:inherit;color:#2C2417;background:rgba(255,255,255,0.7);border:1px solid #E8DFD4;border-radius:8px;cursor:pointer;text-align:left;';
          btn.textContent = `📖 ${s.title}`;
          btn.onclick = () => {
            overlay.remove();
            this._startStory(s.id);
          };
          recommendCard.appendChild(btn);
        });

        recommendArea.appendChild(recommendCard);
      };

      // 渲染标签按钮
      const renderTags = () => {
        tagBar.innerHTML = '';
        const allBtn = document.createElement('span');
        allBtn.textContent = '全部';
        allBtn.style.cssText = `padding:6px 12px;font-size:0.8rem;border-radius:16px;cursor:pointer;border:1px solid ${!currentTag ? '#C49B2A' : '#E8DFD4'};background:${!currentTag ? '#C49B2A' : 'rgba(0,0,0,0.04)'};color:${!currentTag ? '#fff' : '#2C2417'};`;
        allBtn.onclick = () => { currentTag = null; renderTags(); renderStories(); };
        tagBar.appendChild(allBtn);

        allTags.forEach(tag => {
          const btn = document.createElement('span');
          btn.textContent = tag;
          const active = currentTag === tag;
          btn.style.cssText = `padding:6px 12px;font-size:0.8rem;border-radius:16px;cursor:pointer;border:1px solid ${active ? '#C49B2A' : '#E8DFD4'};background:${active ? '#C49B2A' : 'rgba(0,0,0,0.04)'};color:${active ? '#fff' : '#2C2417'};`;
          btn.onclick = () => { currentTag = tag; renderTags(); renderStories(); };
          tagBar.appendChild(btn);
        });
      };

      // 渲染故事列表
      const renderStories = () => {
        storyList.innerHTML = '';
        let filtered = currentTag ? stories.filter(s => (s.tags||[]).includes(currentTag)) : stories;
        if (searchText) {
          const q = searchText.toLowerCase();
          filtered = filtered.filter(s =>
            (s.title||'').toLowerCase().includes(q) ||
            (s.description||'').toLowerCase().includes(q)
          );
        }

        // 排序
        const sortBy = sortSelect.value;
        const storyStats = JSON.parse(localStorage.getItem('ta_story_stats') || '{}');
        if (sortBy === 'plays') {
          filtered.sort((a, b) => (storyStats[b.id]?.plays || 0) - (storyStats[a.id]?.plays || 0));
        } else if (sortBy === 'rating') {
          filtered.sort((a, b) => (ratings[b.id] || 0) - (ratings[a.id] || 0));
        } else if (sortBy === 'favorites') {
          filtered.sort((a, b) => (favorites.includes(b.id) ? 1 : 0) - (favorites.includes(a.id) ? 1 : 0));
        }

        if (filtered.length === 0) {
          storyList.innerHTML = '<p style="text-align:center;color:#8B7D6B;padding:24px;">未找到匹配的故事</p>';
          return;
        }

        filtered.forEach(s => {
          const isFav = favorites.includes(s.id);
          const rating = ratings[s.id] || 0;
          const stars = '★'.repeat(rating) + '☆'.repeat(5-rating);
          const tags = (s.tags||[]).join(', ');
          const comments = JSON.parse(localStorage.getItem('ta_comments') || '{}');
          const commentCount = (comments[s.id] || []).length;
          const plays = storyStats[s.id]?.plays || 0;

          const btn = document.createElement('button');
          btn.style.cssText = 'display:block;width:100%;padding:12px 14px;margin-bottom:8px;font-size:0.9rem;font-family:inherit;color:#2C2417;background:#fff;border:1.5px solid #E8DFD4;border-radius:10px;cursor:pointer;text-align:left;transition:border-color 0.2s;';
          btn.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;">
              <span style="font-weight:600;">${isFav ? '❤️' : '📖'} ${s.title}</span>
              <div style="display:flex;align-items:center;gap:8px;">
                <span style="font-size:0.7rem;color:#8B7D6B;">▶ ${plays}</span>
                <span class="comment-btn" data-story-id="${s.id}" style="font-size:0.75rem;color:#8B7D6B;cursor:pointer;">💬 ${commentCount}</span>
                <span class="rate-stars" data-story-id="${s.id}" style="font-size:0.8rem;color:#C49B2A;cursor:pointer;letter-spacing:1px;">${stars}</span>
              </div>
            </div>
            <div style="font-size:0.75rem;color:#8B7D6B;">${s.description || ''}${tags ? ' | ' + tags : ''}</div>
          `;
          btn.onmouseover = () => btn.style.borderColor = '#C49B2A';
          btn.onmouseout = () => btn.style.borderColor = '#E8DFD4';
          btn.onclick = (e) => {
            // 检查是否点击了星星
            const rateEl = e.target.closest('.rate-stars');
            if (rateEl) {
              e.stopPropagation();
              this._showRatingDialog(rateEl.dataset.storyId);
              return;
            }
            // 检查是否点击了评论按钮
            const commentEl = e.target.closest('.comment-btn');
            if (commentEl) {
              e.stopPropagation();
              this._showCommentDialog(commentEl.dataset.storyId);
              return;
            }
            overlay.remove();
            this._startStory(s.id);
          };
          storyList.appendChild(btn);
        });
      };

      // 搜索和排序事件
      searchInput.oninput = (e) => {
        searchText = e.target.value;
        renderStories();
      };
      sortSelect.onchange = () => renderStories();

      // 初始渲染
      renderTags();
      renderStories();
      renderRecommendations();
    });

    document.body.appendChild(overlay);
  }

  _showSaveList(mode) {
    const saves = this.saves.list();
    this.els.menuBtns.innerHTML = saves.map(s => {
      const label = s.slot === 0 ? '自动存档' : `存档 ${s.slot}`;
      const info = s.empty ? '— 空 —' : `${s.data.storyId} — ${new Date(s.data.savedAt).toLocaleString()}`;
      return `<button class="menu-btn${s.empty?' disabled':''}" data-slot="${s.slot}">${label}: ${info}</button>`;
    }).join('') + '<button class="menu-btn" data-action="back">← 返回</button>';

    this.els.menuBtns.onclick = (e) => {
      if (e.target.dataset.action === 'back') { this._showMenu(); return; }
      const slot = parseInt(e.target.dataset.slot);
      if (isNaN(slot)) return;
      const data = this.saves.load(slot);
      if (data) {
        this.state.loadSnapshot(data.state);
        this._startStory(data.storyId || 'dark-room').then(() => {
          const scene = this.storyData.scenes[data.scene];
          if (scene) this._showScene(scene);
        });
      }
    };
  }

  _resume() {
    const data = this.saves.load(0);
    if (data) {
      this.state.loadSnapshot(data.state);
      this._startStory(data.storyId || 'dark-room').then(() => {
        const scene = this.storyData.scenes[data.scene];
        if (scene) this._showScene(scene);
      });
    }
  }

  _showStats() {
    const endings = this.state.endings;
    const achievements = this._getAchievements();
    this.els.menuBtns.innerHTML = `
      <div style="text-align:left;padding:16px;background:rgba(255,255,255,0.8);border-radius:10px;margin-bottom:16px;">
        <h3 style="margin-bottom:12px;color:#2C2417;">📊 结局统计</h3>
        <p>已发现结局: ${endings.size} 个</p>
        <p>选择历史: ${this.state.history.length} 次选择</p>
        <p>已访问场景: ${this.state.visited.size} 个</p>
        ${endings.size > 0 ? `<p style="margin-top:8px;font-size:0.9rem;color:#8B7D6B;">${[...endings].join(', ')}</p>` : ''}
      </div>
      <div style="text-align:left;padding:16px;background:rgba(255,255,255,0.8);border-radius:10px;margin-bottom:16px;">
        <h3 style="margin-bottom:12px;color:#2C2417;">🏆 成就</h3>
        ${achievements.map(a => `<p style="margin-bottom:4px;">${a.unlocked ? '✅' : '🔒'} ${a.name} — ${a.desc}</p>`).join('')}
      </div>
      <button class="menu-btn" data-action="back">← 返回主菜单</button>
    `;
    this.els.menuBtns.onclick = (e) => {
      if (e.target.dataset.action === 'back') this._showMenu();
    };
  }

  _getAchievements() {
    const endings = this.state.endings;
    const history = this.state.history;
    const storyStats = JSON.parse(localStorage.getItem('ta_story_stats') || '{}');
    const ratings = JSON.parse(localStorage.getItem('ta_ratings') || '{}');
    const favorites = JSON.parse(localStorage.getItem('ta_favorites') || '[]');
    const comments = JSON.parse(localStorage.getItem('ta_comments') || '{}');

    const totalPlays = Object.values(storyStats).reduce((sum, s) => sum + (s.plays || 0), 0);
    const totalCompletions = Object.values(storyStats).reduce((sum, s) => sum + (s.completions || 0), 0);
    const totalComments = Object.values(comments).reduce((sum, c) => sum + c.length, 0);
    const ratedStories = Object.keys(ratings).length;

    return [
      // 基础成就
      { name: '初次选择', desc: '做出第一个选择', unlocked: history.length >= 1 },
      { name: '探索者', desc: '访问 10 个场景', unlocked: this.state.visited.size >= 10 },
      { name: '结局猎人', desc: '发现 3 个结局', unlocked: endings.size >= 3 },

      // 故事成就
      { name: '自由之路', desc: '达成"自由之路"结局', unlocked: endings.has('ending-freedom') },
      { name: '命运之子', desc: '达成"命运的相遇"结局', unlocked: endings.has('destiny') },
      { name: '镜中人', desc: '达成"镜中之影"结局', unlocked: endings.has('mirror-shadow') },
      { name: '花园居民', desc: '达成"花园的居民"结局', unlocked: endings.has('garden-resident') },
      { name: '时间旅人', desc: '达成"3:34"结局', unlocked: endings.has('time-334') },

      // 游玩成就
      { name: '故事爱好者', desc: '游玩 5 次', unlocked: totalPlays >= 5 },
      { name: '故事狂热者', desc: '游玩 20 次', unlocked: totalPlays >= 50 },
      { name: '通关达人', desc: '完成 3 个故事', unlocked: totalCompletions >= 3 },
      { name: '通关大师', desc: '完成 10 个故事', unlocked: totalCompletions >= 10 },

      // 社交成就
      { name: '收藏家', desc: '收藏 3 个故事', unlocked: favorites.length >= 3 },
      { name: '评分达人', desc: '评分 3 个故事', unlocked: ratedStories >= 3 },
      { name: '评论达人', desc: '发表 3 条评论', unlocked: totalComments >= 3 },

      // 探索成就
      { name: '全能探索者', desc: '访问 50 个场景', unlocked: this.state.visited.size >= 50 },
      { name: '结局收藏家', desc: '发现所有结局', unlocked: endings.size >= 8 },
    ];
  }

  _showSettings() {
    const speed = localStorage.getItem('ta_speed') || '1';
    const soundOn = this.sound.enabled;
    const currentLang = this.i18n.getLocale();
    const t = (key) => this.i18n.t(key);

    this.els.menuBtns.innerHTML = `
      <div style="text-align:left;padding:16px;background:rgba(255,255,255,0.8);border-radius:10px;margin-bottom:16px;">
        <h3 style="margin-bottom:12px;color:#2C2417;">${t('settings.title')}</h3>
        <div style="margin-bottom:12px;">
          <label style="display:block;margin-bottom:4px;font-size:0.9rem;color:#8B7D6B;">${t('settings.speed')}</label>
          <select id="setting-speed" style="width:100%;padding:8px;border:1px solid #E8DFD4;border-radius:6px;font-family:inherit;">
            <option value="0.5" ${speed==='0.5'?'selected':''}>0.5x</option>
            <option value="1" ${speed==='1'?'selected':''}>1x</option>
            <option value="2" ${speed==='2'?'selected':''}>2x</option>
          </select>
        </div>
        <div style="margin-bottom:12px;">
          <label style="display:block;margin-bottom:4px;font-size:0.9rem;color:#8B7D6B;">${t('settings.lang')}</label>
          <select id="setting-lang" style="width:100%;padding:8px;border:1px solid #E8DFD4;border-radius:6px;font-family:inherit;">
            <option value="zh" ${currentLang==='zh'?'selected':''}>中文</option>
            <option value="en" ${currentLang==='en'?'selected':''}>English</option>
            <option value="ja" ${currentLang==='ja'?'selected':''}>日本語</option>
          </select>
        </div>
        <div style="margin-bottom:12px;">
          <button class="menu-btn" data-action="toggle-sound">
            ${soundOn ? '🔊 ' + t('settings.sound') + ' ON' : '🔇 ' + t('settings.sound') + ' OFF'}
          </button>
        </div>
        <div style="margin-bottom:12px;">
          <button class="menu-btn" data-action="clear-saves" style="background:#B85C38;color:white;border-color:#B85C38;">${t('settings.clear')}</button>
        </div>
      </div>
      <button class="menu-btn" data-action="back">${t('menu.back')}</button>
    `;
    this.els.menuBtns.onclick = (e) => {
      if (e.target.dataset.action === 'back') { this._showMenu(); return; }
      if (e.target.dataset.action === 'toggle-sound') {
        const on = this.sound.toggle();
        this._toast(on ? t('toast.sound_on') : t('toast.sound_off'), 'success');
        this._showSettings();
      }
      if (e.target.dataset.action === 'clear-saves') {
        if (confirm(t('confirm.clear'))) {
          for (let i = 0; i <= 3; i++) localStorage.removeItem('ta_save_' + i);
          this._toast(t('toast.cleared'));
          this._showMenu();
        }
      }
    };
    document.getElementById('setting-speed')?.addEventListener('change', (e) => {
      localStorage.setItem('ta_speed', e.target.value);
      this._toast(t('toast.saved'), 'success');
    });
    document.getElementById('setting-lang')?.addEventListener('change', (e) => {
      this.i18n.setLocale(e.target.value);
      this._toast(t('toast.saved'), 'success');
      this._showSettings();
    });
  }

  _showEditor() {
    const defaultTemplate = `---
title: 新故事
author: 作者
description: 故事描述...
estimatedTime: 5min
---

## 场景: start

这是故事的开始。

- [选择一](#choice-1)
- [选择二](#choice-2)

## 场景: choice-1

你选择了第一个选项。

**结局：结局一**

## 场景: choice-2

你选择了第二个选项。

**结局：结局二**
`;

    this.els.menuBtns.innerHTML = `
      <div style="text-align:left;padding:16px;background:rgba(255,255,255,0.8);border-radius:10px;margin-bottom:16px;">
        <h3 style="margin-bottom:12px;color:#2C2417;">✏️ 故事编辑器</h3>
        <p style="font-size:0.85rem;color:#8B7D6B;margin-bottom:12px;">
          编写你的故事，然后点击"测试"来预览。
        </p>
        <textarea id="editor-content" style="width:100%;height:300px;padding:12px;border:1px solid #E8DFD4;border-radius:8px;font-family:monospace;font-size:0.9rem;resize:vertical;">${defaultTemplate}</textarea>
        <div style="display:flex;gap:8px;margin-top:12px;">
          <button class="menu-btn primary" data-action="test-story" style="flex:1;margin:0;">🎮 测试故事</button>
          <button class="menu-btn" data-action="save-story" style="flex:1;margin:0;">💾 保存故事</button>
        </div>
        <div style="display:flex;gap:8px;margin-top:8px;">
          <button class="menu-btn" data-action="import-story" style="flex:1;margin:0;">📥 导入文件</button>
          <button class="menu-btn" data-action="my-stories" style="flex:1;margin:0;">📚 我的故事</button>
        </div>
      </div>
      <button class="menu-btn" data-action="back">← 返回主菜单</button>
    `;

    this.els.menuBtns.onclick = (e) => {
      if (e.target.dataset.action === 'back') { this._showMenu(); return; }
      if (e.target.dataset.action === 'test-story') {
        const content = document.getElementById('editor-content')?.value;
        if (content) this._testEditorStory(content);
      }
      if (e.target.dataset.action === 'save-story') {
        const content = document.getElementById('editor-content')?.value;
        if (content) this._saveEditorStory(content);
      }
      if (e.target.dataset.action === 'import-story') {
        this._importStoryFile();
      }
      if (e.target.dataset.action === 'my-stories') {
        this._showMyStories();
      }
    };
  }

  _testEditorStory(content) {
    try {
      this.storyData = this.parser.parse(content);
      this.state.reset();
      this.currentStoryId = 'editor-test';
      this.els.menu.style.display = 'none';
      this.els.game.style.display = 'block';
      this._showScene(this.storyData.scenes[this.storyData.rootSceneId]);
      this._toast('测试模式 — 故事未保存', 'success');
    } catch(e) { this._toast('解析错误: ' + e.message); }
  }

  _saveEditorStory(content) {
    try {
      // 验证解析
      this.parser.parse(content);

      // 生成 ID
      const titleMatch = content.match(/title:\s*(.+)/);
      const title = titleMatch ? titleMatch[1].trim() : '未命名故事';
      const id = title.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-');

      // 保存到 localStorage
      const customStories = JSON.parse(localStorage.getItem('ta_custom_stories') || '{}');

      // 保存版本历史
      const versions = JSON.parse(localStorage.getItem('ta_story_versions') || '{}');
      if (!versions[id]) versions[id] = [];
      versions[id].unshift({ content, time: Date.now() });
      if (versions[id].length > 10) versions[id] = versions[id].slice(0, 10); // 最多保存 10 个版本
      localStorage.setItem('ta_story_versions', JSON.stringify(versions));

      customStories[id] = { content, title, savedAt: Date.now() };
      localStorage.setItem('ta_custom_stories', JSON.stringify(customStories));

      this._toast(`故事 "${title}" 已保存`, 'success');
    } catch(e) { this._toast('保存失败: ' + e.message); }
  }

  _importStoryFile() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.md,.txt';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target.result;
        const textarea = document.getElementById('editor-content');
        if (textarea) {
          textarea.value = content;
          this._toast(`已导入: ${file.name}`, 'success');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  }

  _showMyStories() {
    const customStories = JSON.parse(localStorage.getItem('ta_custom_stories') || '{}');
    const stories = Object.entries(customStories);

    if (stories.length === 0) {
      this._toast('还没有保存的故事');
      return;
    }

    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:400;display:flex;align-items:center;justify-content:center;';

    const dialog = document.createElement('div');
    dialog.style.cssText = 'background:#FAF6F0;border-radius:12px;padding:20px;max-width:400px;width:90%;max-height:70vh;overflow-y:auto;';

    const h3 = document.createElement('h3');
    h3.style.cssText = 'margin-bottom:16px;color:#2C2417;';
    h3.textContent = '📚 我的故事';

    dialog.appendChild(h3);

    stories.forEach(([id, story]) => {
      const card = document.createElement('div');
      card.style.cssText = 'background:rgba(255,255,255,0.8);border-radius:8px;padding:12px;margin-bottom:8px;';

      const title = document.createElement('div');
      title.style.cssText = 'font-weight:600;color:#2C2417;margin-bottom:4px;';
      title.textContent = story.title;

      const time = document.createElement('div');
      time.style.cssText = 'font-size:0.8rem;color:#8B7D6B;margin-bottom:8px;';
      time.textContent = new Date(story.savedAt).toLocaleString();

      const actions = document.createElement('div');
      actions.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;';

      const loadBtn = document.createElement('button');
      loadBtn.textContent = '📖 加载';
      loadBtn.style.cssText = 'padding:6px 12px;font-size:0.8rem;background:#fff;border:1px solid #E8DFD4;border-radius:6px;cursor:pointer;';
      loadBtn.onclick = () => {
        const textarea = document.getElementById('editor-content');
        if (textarea) textarea.value = story.content;
        overlay.remove();
        this._toast(`已加载: ${story.title}`, 'success');
      };

      const versionBtn = document.createElement('button');
      versionBtn.textContent = '📋 版本';
      versionBtn.style.cssText = 'padding:6px 12px;font-size:0.8rem;background:#fff;border:1px solid #E8DFD4;border-radius:6px;cursor:pointer;';
      versionBtn.onclick = () => {
        this._showStoryVersions(id, story.title);
      };

      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = '🗑️ 删除';
      deleteBtn.style.cssText = 'padding:6px 12px;font-size:0.8rem;background:#B85C38;color:white;border:1px solid #B85C38;border-radius:6px;cursor:pointer;';
      deleteBtn.onclick = () => {
        if (confirm(`确定删除 "${story.title}"？`)) {
          delete customStories[id];
          localStorage.setItem('ta_custom_stories', JSON.stringify(customStories));
          card.remove();
          this._toast('已删除');
        }
      };

      actions.appendChild(loadBtn);
      actions.appendChild(versionBtn);
      actions.appendChild(deleteBtn);
      card.appendChild(title);
      card.appendChild(time);
      card.appendChild(actions);
      dialog.appendChild(card);
    });

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '关闭';
    closeBtn.style.cssText = 'display:block;width:100%;padding:10px;font-size:0.9rem;background:#fff;border:1.5px solid #E8DFD4;border-radius:8px;cursor:pointer;font-family:inherit;margin-top:12px;';
    closeBtn.onclick = () => overlay.remove();
    dialog.appendChild(closeBtn);

    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);
  }

  _showStoryVersions(storyId, storyTitle) {
    const versions = JSON.parse(localStorage.getItem('ta_story_versions') || '{}');
    const storyVersions = versions[storyId] || [];

    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:500;display:flex;align-items:center;justify-content:center;';

    const dialog = document.createElement('div');
    dialog.style.cssText = 'background:#fff;border-radius:16px;padding:24px;max-width:400px;width:90%;max-height:70vh;display:flex;flex-direction:column;';

    const h3 = document.createElement('h3');
    h3.textContent = `📋 ${storyTitle} - 版本历史`;
    h3.style.cssText = 'margin-bottom:16px;color:#2C2417;font-size:1rem;';

    const versionList = document.createElement('div');
    versionList.style.cssText = 'flex:1;overflow-y:auto;margin-bottom:16px;max-height:300px;';

    if (storyVersions.length === 0) {
      versionList.innerHTML = '<p style="text-align:center;color:#8B7D6B;padding:16px;">暂无版本历史</p>';
    } else {
      storyVersions.forEach((version, idx) => {
        const card = document.createElement('div');
        card.style.cssText = 'background:rgba(250,246,240,0.8);border-radius:8px;padding:10px;margin-bottom:8px;';

        const time = document.createElement('div');
        time.style.cssText = 'font-size:0.85rem;color:#2C2417;margin-bottom:4px;';
        time.textContent = `版本 ${storyVersions.length - idx} - ${new Date(version.time).toLocaleString()}`;

        const actions = document.createElement('div');
        actions.style.cssText = 'display:flex;gap:8px;margin-top:8px;';

        const loadBtn = document.createElement('button');
        loadBtn.textContent = '📖 加载此版本';
        loadBtn.style.cssText = 'padding:4px 10px;font-size:0.8rem;background:#fff;border:1px solid #E8DFD4;border-radius:6px;cursor:pointer;';
        loadBtn.onclick = () => {
          const textarea = document.getElementById('editor-content');
          if (textarea) textarea.value = version.content;
          overlay.remove();
          this._toast(`已加载版本`, 'success');
        };

        actions.appendChild(loadBtn);
        card.appendChild(time);
        card.appendChild(actions);
        versionList.appendChild(card);
      });
    }

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '关闭';
    closeBtn.style.cssText = 'display:block;width:100%;padding:10px;font-size:0.9rem;background:#fff;border:1.5px solid #E8DFD4;border-radius:8px;cursor:pointer;font-family:inherit;';
    closeBtn.onclick = () => overlay.remove();

    dialog.appendChild(h3);
    dialog.appendChild(versionList);
    dialog.appendChild(closeBtn);
    overlay.appendChild(dialog);

    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };
    document.body.appendChild(overlay);
  }

  _toggleFavorite(storyId) {
    const favorites = JSON.parse(localStorage.getItem('ta_favorites') || '[]');
    const idx = favorites.indexOf(storyId);
    if (idx === -1) {
      favorites.push(storyId);
      this._toast('已收藏', 'success');
    } else {
      favorites.splice(idx, 1);
      this._toast('已取消收藏');
    }
    localStorage.setItem('ta_favorites', JSON.stringify(favorites));
  }

  _showStoryStats() {
    const recent = this._getRecentPlays();
    const favorites = JSON.parse(localStorage.getItem('ta_favorites') || '[]');
    const ratings = JSON.parse(localStorage.getItem('ta_ratings') || '{}');
    const endings = this.state.endings;

    this.storyLoader.listStories().then(stories => {
      const statsHtml = stories.map(s => {
        const isFav = favorites.includes(s.id);
        const rating = ratings[s.id] || 0;
        const stars = [1,2,3,4,5].map(i => i <= rating ? '⭐' : '☆').join('');
        const isRecent = recent.some(r => r.id === s.id);

        return `
          <div style="padding:12px;margin-bottom:8px;background:rgba(255,255,255,0.6);border-radius:8px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-weight:600;">${s.title}</span>
              <div style="display:flex;align-items:center;gap:8px;">
                <span>${stars}</span>
                <button class="share-btn" data-story-id="${s.id}" data-story-title="${s.title}" style="padding:4px 8px;font-size:0.75rem;background:#fff;border:1px solid #E8DFD4;border-radius:4px;cursor:pointer;">📤</button>
              </div>
            </div>
            <div style="font-size:0.8rem;color:#8B7D6B;margin-top:4px;">
              ${s.description || ''} ${isFav ? '❤️' : ''} ${isRecent ? '🕐' : ''}
            </div>
            <div style="font-size:0.75rem;color:#8B7D6B;margin-top:4px;">
              ${(s.tags||[]).map(t => `<span style="background:rgba(196,155,42,0.1);padding:2px 6px;border-radius:4px;margin-right:4px;">${t}</span>`).join('')}
            </div>
          </div>
        `;
      }).join('');

      this.els.menuBtns.innerHTML = `
        <div style="text-align:left;padding:16px;background:rgba(255,255,255,0.8);border-radius:10px;margin-bottom:16px;">
          <h3 style="margin-bottom:12px;color:#2C2417;">📈 故事统计</h3>
          <p style="font-size:0.85rem;color:#8B7D6B;margin-bottom:12px;">
            共 ${stories.length} 个故事 | ${favorites.length} 个收藏 | ${endings.size} 个结局已发现
          </p>
          ${statsHtml}
        </div>
        <button class="menu-btn" data-action="back">← 返回主菜单</button>
      `;

      this.els.menuBtns.onclick = (e) => {
        if (e.target.dataset.action === 'back') this._showMenu();
        if (e.target.classList.contains('share-btn')) {
          const storyId = e.target.dataset.storyId;
          const storyTitle = e.target.dataset.storyTitle;
          this._shareStory(storyId, storyTitle);
        }
      };
    });
  }

  _shareStory(storyId, storyTitle) {
    const shareText = `我在 TextAdventure 玩了一个很棒的故事《${storyTitle}》！快来试试吧！`;
    const shareUrl = `${window.location.origin}?story=${storyId}`;

    if (navigator.share) {
      navigator.share({
        title: `TextAdventure - ${storyTitle}`,
        text: shareText,
        url: shareUrl
      }).catch(() => {});
    } else {
      // 复制到剪贴板
      navigator.clipboard.writeText(`${shareText}\n${shareUrl}`).then(() => {
        this._toast('分享链接已复制到剪贴板', 'success');
      }).catch(() => {
        this._toast('复制失败，请手动分享');
      });
    }
  }

  _showImportExport() {
    this.els.menuBtns.innerHTML = `
      <div style="text-align:left;padding:16px;background:rgba(255,255,255,0.8);border-radius:10px;margin-bottom:16px;">
        <h3 style="margin-bottom:12px;color:#2C2417;">📥 导入/导出故事</h3>
        <div style="margin-bottom:16px;">
          <h4 style="margin-bottom:8px;font-size:0.95rem;">导出故事</h4>
          <p style="font-size:0.85rem;color:#8B7D6B;margin-bottom:8px;">将故事导出为 JSON 文件</p>
          <button class="menu-btn" data-action="export-all" style="margin-bottom:8px;">📦 导出所有故事</button>
          <button class="menu-btn" data-action="export-custom">📦 导出自定义故事</button>
        </div>
        <div style="margin-bottom:16px;">
          <h4 style="margin-bottom:8px;font-size:0.95rem;">导入故事</h4>
          <p style="font-size:0.85rem;color:#8B7D6B;margin-bottom:8px;">从 JSON 文件导入故事</p>
          <input type="file" id="import-file" accept=".json" style="display:none;">
          <button class="menu-btn" data-action="import">📥 选择文件导入</button>
        </div>
      </div>
      <button class="menu-btn" data-action="back">← 返回主菜单</button>
    `;

    this.els.menuBtns.onclick = (e) => {
      if (e.target.dataset.action === 'back') { this._showMenu(); return; }
      if (e.target.dataset.action === 'export-all') this._exportStories('all');
      if (e.target.dataset.action === 'export-custom') this._exportStories('custom');
      if (e.target.dataset.action === 'import') document.getElementById('import-file')?.click();
    };

    document.getElementById('import-file')?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) this._importStories(file);
    });
  }

  _exportStories(type) {
    let data;
    if (type === 'all') {
      const custom = JSON.parse(localStorage.getItem('ta_custom_stories') || '{}');
      data = { type: 'all', stories: custom, exportedAt: Date.now() };
    } else {
      const custom = JSON.parse(localStorage.getItem('ta_custom_stories') || '{}');
      data = { type: 'custom', stories: custom, exportedAt: Date.now() };
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `textadventure-stories-${new Date().toISOString().slice(0,10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this._toast('导出成功', 'success');
  }

  _importStories(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.stories) {
          const existing = JSON.parse(localStorage.getItem('ta_custom_stories') || '{}');
          const merged = { ...existing, ...data.stories };
          localStorage.setItem('ta_custom_stories', JSON.stringify(merged));
          this._toast(`成功导入 ${Object.keys(data.stories).length} 个故事`, 'success');
        } else {
          this._toast('无效的故事文件');
        }
      } catch(err) {
        this._toast('导入失败: ' + err.message);
      }
    };
    reader.readAsText(file);
  }

  _showRatingDialog(storyId) {
    const ratings = JSON.parse(localStorage.getItem('ta_ratings') || '{}');
    const current = ratings[storyId] || 0;

    // 创建覆盖层
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:400;display:flex;align-items:center;justify-content:center;';

    const dialog = document.createElement('div');
    dialog.style.cssText = 'background:#fff;border-radius:16px;padding:32px;text-align:center;max-width:300px;width:90%;';

    const h3 = document.createElement('h3');
    h3.textContent = '⭐ 评分';
    h3.style.cssText = 'margin-bottom:16px;color:#2C2417;';

    const starsDiv = document.createElement('div');
    starsDiv.style.cssText = 'font-size:2rem;margin-bottom:16px;';

    const renderStars = (rating) => {
      starsDiv.innerHTML = '';
      [1,2,3,4,5].forEach(i => {
        const star = document.createElement('span');
        star.textContent = '★';
        star.style.cssText = `cursor:pointer;color:${i<=rating?'#C49B2A':'#D4C9BA'};transition:color 0.2s;`;
        star.onmouseover = () => {
          starsDiv.querySelectorAll('span').forEach((s, idx) => {
            s.style.color = idx < i ? '#C49B2A' : '#D4C9BA';
          });
        };
        star.onclick = () => {
          ratings[storyId] = i;
          localStorage.setItem('ta_ratings', JSON.stringify(ratings));
          renderStars(i);
          info.textContent = `当前评分: ${i}/5`;
          this._toast(`已评分: ${i}/5`, 'success');
        };
        starsDiv.appendChild(star);
      });
    };

    const info = document.createElement('p');
    info.style.cssText = 'color:#8B7D6B;font-size:0.9rem;margin-bottom:16px;';
    info.textContent = current > 0 ? `当前评分: ${current}/5` : '点击星星评分';

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '关闭';
    closeBtn.style.cssText = 'padding:10px 24px;font-size:0.9rem;background:#fff;border:1.5px solid #E8DFD4;border-radius:8px;cursor:pointer;font-family:inherit;';
    closeBtn.onclick = () => {
      overlay.remove();
      // 重新打开故事列表以刷新评分显示
      this._showStoryList();
    };

    dialog.appendChild(h3);
    dialog.appendChild(starsDiv);
    dialog.appendChild(info);
    dialog.appendChild(closeBtn);
    overlay.appendChild(dialog);

    overlay.onclick = (e) => {
      if (e.target === overlay) {
        overlay.remove();
        this._showStoryList();
      }
    };

    renderStars(current);
    document.body.appendChild(overlay);
  }

  _showCommentDialog(storyId) {
    const comments = JSON.parse(localStorage.getItem('ta_comments') || '{}');
    const storyComments = comments[storyId] || [];

    // 创建覆盖层
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:400;display:flex;align-items:center;justify-content:center;';

    const dialog = document.createElement('div');
    dialog.style.cssText = 'background:#fff;border-radius:16px;padding:24px;max-width:400px;width:90%;max-height:70vh;display:flex;flex-direction:column;';

    const h3 = document.createElement('h3');
    h3.textContent = '💬 评论';
    h3.style.cssText = 'margin-bottom:16px;color:#2C2417;';

    // 评论列表
    const commentList = document.createElement('div');
    commentList.style.cssText = 'flex:1;overflow-y:auto;margin-bottom:16px;max-height:300px;';

    const renderComments = () => {
      commentList.innerHTML = '';
      if (storyComments.length === 0) {
        commentList.innerHTML = '<p style="text-align:center;color:#8B7D6B;padding:16px;">暂无评论</p>';
        return;
      }
      storyComments.forEach((comment, idx) => {
        const card = document.createElement('div');
        card.style.cssText = 'background:rgba(250,246,240,0.8);border-radius:8px;padding:10px;margin-bottom:8px;';
        card.innerHTML = `
          <div style="font-size:0.85rem;color:#2C2417;margin-bottom:4px;">${comment.text}</div>
          <div style="font-size:0.75rem;color:#8B7D6B;">${new Date(comment.time).toLocaleString()}</div>
        `;
        commentList.appendChild(card);
      });
    };

    // 输入区域
    const inputArea = document.createElement('div');
    inputArea.style.cssText = 'display:flex;gap:8px;';

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = '写下你的评论...';
    input.style.cssText = 'flex:1;padding:10px;border:1.5px solid #E8DFD4;border-radius:8px;font-family:inherit;font-size:0.9rem;outline:none;';
    input.onfocus = () => input.style.borderColor = '#C49B2A';
    input.onblur = () => input.style.borderColor = '#E8DFD4';

    const submitBtn = document.createElement('button');
    submitBtn.textContent = '发送';
    submitBtn.style.cssText = 'padding:10px 16px;font-size:0.9rem;background:#C49B2A;color:white;border:none;border-radius:8px;cursor:pointer;font-family:inherit;';
    submitBtn.onclick = () => {
      const text = input.value.trim();
      if (!text) return;

      storyComments.push({ text, time: Date.now() });
      comments[storyId] = storyComments;
      localStorage.setItem('ta_comments', JSON.stringify(comments));

      input.value = '';
      renderComments();
    };

    inputArea.appendChild(input);
    inputArea.appendChild(submitBtn);

    const closeBtn = document.createElement('button');
    closeBtn.textContent = '关闭';
    closeBtn.style.cssText = 'display:block;width:100%;padding:10px;font-size:0.9rem;background:#fff;border:1.5px solid #E8DFD4;border-radius:8px;cursor:pointer;font-family:inherit;margin-top:12px;';
    closeBtn.onclick = () => {
      overlay.remove();
      this._showStoryList();
    };

    dialog.appendChild(h3);
    dialog.appendChild(commentList);
    dialog.appendChild(inputArea);
    dialog.appendChild(closeBtn);
    overlay.appendChild(dialog);

    overlay.onclick = (e) => {
      if (e.target === overlay) {
        overlay.remove();
        this._showStoryList();
      }
    };

    renderComments();
    document.body.appendChild(overlay);
    input.focus();
  }

  // ─── 故事统计面板 ──────────────────────────────────────────────────────────
  _showStoryStats() {
    // 移除已存在的覆盖层
    document.querySelectorAll('#stats-overlay').forEach(el => el.remove());

    const overlay = document.createElement('div');
    overlay.id = 'stats-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:linear-gradient(135deg,#FAF6F0,#F0E8DA,#E8DCC8);z-index:300;display:flex;flex-direction:column;';

    // 固定头部
    const header = document.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;padding:12px 16px;background:rgba(250,246,240,0.95);border-bottom:1px solid #E8DFD4;flex-shrink:0;';

    const backBtn = document.createElement('button');
    backBtn.textContent = '← 返回';
    backBtn.style.cssText = 'padding:8px 14px;font-size:0.85rem;background:#fff;border:1px solid #E8DFD4;border-radius:8px;cursor:pointer;font-family:inherit;';
    backBtn.onclick = () => overlay.remove();

    const title = document.createElement('span');
    title.style.cssText = 'flex:1;text-align:center;font-size:1.1rem;font-weight:600;color:#2C2417;';
    title.textContent = '📊 故事统计';

    header.appendChild(backBtn);
    header.appendChild(title);
    overlay.appendChild(header);

    // 可滚动内容区
    const scrollArea = document.createElement('div');
    scrollArea.style.cssText = 'flex:1;overflow-y:auto;padding:16px;';
    const content = document.createElement('div');
    content.style.cssText = 'max-width:500px;margin:0 auto;';
    scrollArea.appendChild(content);
    overlay.appendChild(scrollArea);

    // 加载统计数据
    this.storyLoader.listStories().then(stories => {
      const ratings = JSON.parse(localStorage.getItem('ta_ratings') || '{}');
      const favorites = JSON.parse(localStorage.getItem('ta_favorites') || '[]');
      const stats = JSON.parse(localStorage.getItem('ta_story_stats') || '{}');

      // 计算总体统计
      const totalPlays = Object.values(stats).reduce((sum, s) => sum + (s.plays || 0), 0);
      const totalCompletions = Object.values(stats).reduce((sum, s) => sum + (s.completions || 0), 0);
      const avgRating = Object.values(ratings).length > 0
        ? (Object.values(ratings).reduce((a, b) => a + b, 0) / Object.values(ratings).length).toFixed(1)
        : '—';

      // 总体统计卡片
      const summaryCard = document.createElement('div');
      summaryCard.style.cssText = 'background:rgba(255,255,255,0.8);border-radius:10px;padding:16px;margin-bottom:16px;';
      summaryCard.innerHTML = `
        <h3 style="margin-bottom:12px;color:#2C2417;">📈 总体统计</h3>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;text-align:center;">
          <div>
            <div style="font-size:1.5rem;font-weight:600;color:#C49B2A;">${totalPlays}</div>
            <div style="font-size:0.8rem;color:#8B7D6B;">总游玩次数</div>
          </div>
          <div>
            <div style="font-size:1.5rem;font-weight:600;color:#C49B2A;">${totalCompletions}</div>
            <div style="font-size:0.8rem;color:#8B7D6B;">总完成次数</div>
          </div>
          <div>
            <div style="font-size:1.5rem;font-weight:600;color:#C49B2A;">${avgRating}</div>
            <div style="font-size:0.8rem;color:#8B7D6B;">平均评分</div>
          </div>
        </div>
      `;
      content.appendChild(summaryCard);

      // 每个故事的统计
      stories.forEach(s => {
        const storyStats = stats[s.id] || { plays: 0, completions: 0, lastPlayed: null };
        const rating = ratings[s.id] || 0;
        const isFav = favorites.includes(s.id);
        const stars = '★'.repeat(rating) + '☆'.repeat(5-rating);
        const completionRate = storyStats.plays > 0
          ? Math.round((storyStats.completions / storyStats.plays) * 100)
          : 0;

        const card = document.createElement('div');
        card.style.cssText = 'background:rgba(255,255,255,0.8);border-radius:10px;padding:14px;margin-bottom:12px;';
        card.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span style="font-weight:600;color:#2C2417;">${isFav ? '❤️' : '📖'} ${s.title}</span>
            <span style="font-size:0.8rem;color:#C49B2A;">${stars}</span>
          </div>
          <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;font-size:0.85rem;">
            <div>游玩: <strong>${storyStats.plays}</strong> 次</div>
            <div>完成: <strong>${storyStats.completions}</strong> 次</div>
            <div>完成率: <strong>${completionRate}%</strong></div>
            <div>最后游玩: <strong>${storyStats.lastPlayed ? new Date(storyStats.lastPlayed).toLocaleDateString() : '—'}</strong></div>
          </div>
        `;
        content.appendChild(card);
      });

      // 返回按钮
      const backBtnBottom = document.createElement('button');
      backBtnBottom.textContent = '← 返回主菜单';
      backBtnBottom.style.cssText = 'display:block;width:100%;padding:12px;font-size:0.9rem;background:#fff;border:1.5px solid #E8DFD4;border-radius:8px;cursor:pointer;font-family:inherit;margin-top:16px;';
      backBtnBottom.onclick = () => overlay.remove();
      content.appendChild(backBtnBottom);
    });

    document.body.appendChild(overlay);
  }

  _getRecentPlays() {
    try {
      const recent = JSON.parse(localStorage.getItem('ta_recent') || '[]');
      return recent.slice(0, 3); // 最近 3 个
    } catch { return []; }
  }

  _recordRecentPlay(storyId, title) {
    let recent = JSON.parse(localStorage.getItem('ta_recent') || '[]');
    recent = recent.filter(r => r.id !== storyId);
    recent.unshift({ id: storyId, title, time: new Date().toLocaleString() });
    recent = recent.slice(0, 5); // 最多保存 5 个
    localStorage.setItem('ta_recent', JSON.stringify(recent));
  }

  _recordStoryPlay(storyId) {
    const stats = JSON.parse(localStorage.getItem('ta_story_stats') || '{}');
    if (!stats[storyId]) {
      stats[storyId] = { plays: 0, completions: 0, lastPlayed: null };
    }
    stats[storyId].plays++;
    stats[storyId].lastPlayed = Date.now();
    localStorage.setItem('ta_story_stats', JSON.stringify(stats));
  }

  _recordStoryCompletion(storyId) {
    const stats = JSON.parse(localStorage.getItem('ta_story_stats') || '{}');
    if (!stats[storyId]) {
      stats[storyId] = { plays: 0, completions: 0, lastPlayed: null };
    }
    stats[storyId].completions++;
    localStorage.setItem('ta_story_stats', JSON.stringify(stats));
  }

  _toast(msg, type = 'error') {
    const t = document.createElement('div');
    t.className = `toast ${type}`;
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3000);
  }
}

// 启动
new App().init();
