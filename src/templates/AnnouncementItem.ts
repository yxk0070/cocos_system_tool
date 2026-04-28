import { _decorator, Component, Label, Button } from 'cc';
import { IAnnouncementData } from './AnnouncementSystem';
const { ccclass, property } = _decorator;

@ccclass('AnnouncementItem')
export class AnnouncementItem extends Component {
    @property(Label)
    public titleLabel: Label = null!;

    @property(Label)
    public dateLabel: Label = null!;

    private data: IAnnouncementData | null = null;
    private selectCallback: ((data: IAnnouncementData) => void) | null = null;

    public init(data: IAnnouncementData, callback: (data: IAnnouncementData) => void) {
        this.data = data;
        this.selectCallback = callback;

        if (this.titleLabel) this.titleLabel.string = data.title;
        if (this.dateLabel) this.dateLabel.string = data.date;

        const btn = this.getComponent(Button);
        if (btn) {
            btn.node.on(Button.EventType.CLICK, this.onClick, this);
        }
    }

    private onClick() {
        if (this.selectCallback && this.data) {
            this.selectCallback(this.data);
        }
    }
}
