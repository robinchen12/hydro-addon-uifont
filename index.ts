import { Context, Logger, SettingModel } from 'hydrooj';

const logger = new Logger('uifont');

/**
 * 界面字号（uifont）
 *
 * 解决「默认字太小」：在「个人偏好 → 显示偏好」里加两个设置
 *   整体字号  uiFontSize    改的是 html 的根字号；主题大量用 rem，所以是整站等比放大
 *   代码字号  codeFontSize  代码块、在线提交的代码框、题目页草稿本编辑器（Monaco）
 *
 * 具体怎么落地（这也是本项目里唯一需要覆盖 layout/html5.html 的地方）：
 *
 * 1) CSS 由 templates/layout/html5.html 里那段 <style> 直接吐出来
 *    （ui-default 本来就在这里用 UserContext 写 --font-family / --code-font-family，
 *      我们照抄一份并加上字号；不放到 public/ 里是因为要走 UserContext，模板渲染最直接）
 * 2) 编辑器字号：题目页的草稿本用 Monaco，它的字号来自 localStorage['editor.config']
 *    （见 ui-default 的 components/monaco/index.ts 与 scrollpad EditorContainer），
 *    这个键只有前端能写，所以由 public/uifont/uifont.js 在页面早期把它种上。
 *
 * 覆盖模板的代价与注意：ui-default 升级时要重新对齐 html5.html（改动点已用 ==== uifont ==== 标出）。
 */

/** 与主题现状一致：主题里 body 是 1rem，浏览器根字号默认 16px */
export const DEFAULT_UI_SIZE = 16;
/** Hydro 的编辑器默认 14px，偏小，这里给 16 */
export const DEFAULT_CODE_SIZE = 16;

export async function apply(ctx: Context) {
    ctx.inject(['setting'], (c) => {
        c.setting.PreferenceSetting(
            SettingModel.Setting(
                'setting_display', 'uiFontSize', DEFAULT_UI_SIZE, 'number', '整体字号',
                '整站字号（px）。主题大量使用 rem，改这里会等比放大正文与各处文字；16 = 维持原样，推荐 16 ~ 20。',
            ),
            SettingModel.Setting(
                'setting_display', 'codeFontSize', DEFAULT_CODE_SIZE, 'number', '代码字号',
                '代码字号（px）。影响题目页的在线提交代码框、草稿本编辑器与在线编程；推荐 14 ~ 22。',
            ),
        );
    });

    ctx.i18n.load('zh', {
        uiFontSize: '整体字号',
        codeFontSize: '代码字号',
    });

    logger.info('uifont addon initialized');
}
