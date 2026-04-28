import { _decorator, Component } from 'cc';
const { ccclass } = _decorator;

@ccclass('PopupBase')
export class PopupBase extends Component {
    /** 初始化传入的参数 */
    public initArgs: any = null;

    /**
     * 弹窗初始化时调用
     */
    public init(args?: any) {
        this.initArgs = args;
    }

    /**
     * 弹窗显示动画或逻辑
     */
    public onShow() {
        console.log(`[PopupBase] ${this.node.name} showed.`);
        // 可以在这里实现通用的弹窗缩放动画等
    }

    /**
     * 弹窗隐藏或关闭逻辑
     */
    public onHide() {
        console.log(`[PopupBase] ${this.node.name} hidden.`);
    }

    /**
     * 关闭自身的通用接口（通常绑定在关闭按钮上）
     */
    public close() {
        // 通知 PopupManager 移除自己
        // const { PopupManager } = require('./PopupManager');
        // PopupManager.instance.hidePopup();
    }
}
