import { _decorator, Component, Node, instantiate, Prefab, resources } from 'cc';
const { ccclass, property } = _decorator;
import { PopupBase } from './PopupBase';

@ccclass('PopupManager')
export class PopupManager extends Component {
    private static _instance: PopupManager | null = null;
    public static get instance(): PopupManager {
        if (!this._instance) {
            console.error('PopupManager 未初始化，请确保已挂载到场景中。');
        }
        return this._instance!;
    }

    @property(Node)
    public popupRoot: Node = null!;

    private popupStack: Node[] = [];

    onLoad() {
        if (!PopupManager._instance) {
            PopupManager._instance = this;
        } else {
            this.destroy();
        }
    }

    public showPopup(prefabPath: string, args?: any): void {
        resources.load(prefabPath, Prefab, (err, prefab) => {
            if (err) {
                console.error(`加载弹窗失败: ${prefabPath}`, err);
                return;
            }
            const popupNode = instantiate(prefab);
            this.popupRoot.addChild(popupNode);
            this.popupStack.push(popupNode);

            const popupScript = popupNode.getComponent(PopupBase);
            if (popupScript) {
                popupScript.init(args);
                popupScript.onShow();
            }
        });
    }

    public hidePopup(): void {
        if (this.popupStack.length === 0) return;
        const topPopup = this.popupStack.pop();
        if (topPopup) {
            const popupScript = topPopup.getComponent(PopupBase);
            if (popupScript) {
                popupScript.onHide();
            }
            topPopup.destroy();
        }
    }
}
