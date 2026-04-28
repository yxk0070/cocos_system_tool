import { _decorator, Component, Label, Sprite, Button, resources, SpriteFrame } from 'cc';
import { IItemInfo } from './InventorySystem';
const { ccclass, property } = _decorator;

@ccclass('ItemData')
export class ItemData extends Component {
    @property(Label)
    public nameLabel: Label = null!;

    @property(Label)
    public countLabel: Label = null!;

    @property(Sprite)
    public iconSprite: Sprite = null!;

    private data: IItemInfo | null = null;
    private clickCallback: ((data: IItemInfo) => void) | null = null;

    public init(data: IItemInfo, callback: (data: IItemInfo) => void) {
        this.data = data;
        this.clickCallback = callback;

        if (this.nameLabel) this.nameLabel.string = data.name;
        if (this.countLabel) this.countLabel.string = `x${data.count}`;

        // 异步加载图标
        if (this.iconSprite && data.icon) {
            resources.load(`icons/${data.icon}/spriteFrame`, SpriteFrame, (err, spriteFrame) => {
                if (!err && this.iconSprite) {
                    this.iconSprite.spriteFrame = spriteFrame;
                }
            });
        }

        const btn = this.getComponent(Button);
        if (btn) {
            btn.node.on(Button.EventType.CLICK, this.onClick, this);
        }
    }

    private onClick() {
        if (this.clickCallback && this.data) {
            this.clickCallback(this.data);
        }
    }
}
