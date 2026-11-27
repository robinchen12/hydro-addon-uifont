/*!
 * uifont（界面字号）前端脚本
 *
 * 只做一件事：把「个人偏好 → 显示偏好 → 代码字号」同步给 Hydro 的编辑器。
 *
 * 背景：题目页的在线提交（草稿本）用的是 Monaco，它的构建选项来自
 *       ui-default 的 components/monaco/index.ts：
 *         customOptions = JSON.parse(localStorage.getItem('editor.config') || '{}')
 *       而 ScratchpadEditorContainer 会把这堆选项摊进编辑器配置里，
 *       所以「字号」的实际开关就是 localStorage['editor.config'].fontSize，
 *       而它的默认值是 14（见 ScratchpadSettings.tsx），偏小。
 *       这个键只有前端能写 —— 这就是这个脚本存在的理由。
 *
 * 另一处（/p/:pid/submit 的代码框）是普通 <textarea class="monospace">，
 * 由 layout/html5.html 里的 CSS 直接按 --uifont-code-size 渲染，不经过这里。
 *
 * 页面里注入的 window.__UIFONT__ = { ui, code }（见 templates/layout/html5.html）。
 */
(function () {
    'use strict';

    var CONF = window.__UIFONT__ || {};
    var codeSize = Number(CONF.code) || 16;
    var CONFIG_KEY = 'editor.config';
    var APPLIED_KEY = 'uifont.appliedCodeSize';

    function read() {
        try {
            return JSON.parse(window.localStorage.getItem(CONFIG_KEY) || '{}') || {};
        } catch (e) {
            return {};
        }
    }
    function write(cfg) {
        try {
            window.localStorage.setItem(CONFIG_KEY, JSON.stringify(cfg));
        } catch (e) { /* 隐私模式下写不进去就算了 */ }
    }

    /*
     * 同步规则（尽量不打扰用户自己在页内的调整）：
     *   1. 从没设过字号            → 用偏好值
     *   2. 偏好值变过了            → 用新的偏好值覆盖
     *   3. 用户自己在页内改过、
     *      而偏好没动              → 保留用户的选择
     */
    try {
        var applied = window.localStorage.getItem(APPLIED_KEY);
        var wanted = String(codeSize);
        var cfg = read();
        if (cfg.fontSize == null || applied !== wanted) {
            cfg.fontSize = codeSize;
            write(cfg);
            window.localStorage.setItem(APPLIED_KEY, wanted);
        }
    } catch (e) { /* ignore */ }

    /**
     * 给别的页面用（在线编程 IDE 的字号控件会读它当初始值，并存到自己的键里）。
     */
    window.uifont = {
        uiSize: function () { return Number(CONF.ui) || 16; },
        codeSize: function () { return codeSize; },
        /** 读/写 editor.config 的 fontSize（题目页草稿本编辑器认这个键） */
        getEditorFontSize: function () {
            var v = Number(read().fontSize);
            return v > 0 ? v : codeSize;
        },
        setEditorFontSize: function (n) {
            var v = Math.max(8, Math.min(48, Math.round(Number(n) || codeSize)));
            var cfg = read();
            cfg.fontSize = v;
            write(cfg);
            return v;
        },
    };
}());
