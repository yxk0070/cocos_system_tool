import { _decorator, Component, Node, ScrollView, instantiate, Prefab, Label } from 'cc';
const { ccclass, property } = _decorator;
import { AnnouncementItem } from './AnnouncementItem';

export interface IAnnouncementData {
    id: number;
    title: string;
    content: string;
    date: string;
}

@ccclass('AnnouncementSystem')
export class AnnouncementSystem extends Component {
    @property(ScrollView)
    public scrollList: ScrollView = null!;

    @property(Prefab)
    public itemPrefab: Prefab = null!;

    @property(Label)
    public contentLabel: Label = null!;

    private currentAnnouncements: IAnnouncementData[] = [];

    onLoad() {
        // Mock fetch announcements
        this.fetchAnnouncements();
    }

    private fetchAnnouncements() {
        // 这里可以通过 Http 请求获取真实的公告数据
        this.currentAnnouncements = [
            { id: 1, title: "游戏公测开启！", content: "感谢大家参与公测，祝您游戏愉快！", date: "2023-10-01" },
            { id: 2, title: "周末双倍经验活动", content: "本周末全服开启双倍经验，不容错过！", date: "2023-10-15" }
        ];
        this.renderList();
    }

    private renderList() {
        const contentNode = this.scrollList.content;
        if (!contentNode) return;
        
        contentNode.removeAllChildren();
        
        this.currentAnnouncements.forEach(data => {
            const itemNode = instantiate(this.itemPrefab);
            contentNode.addChild(itemNode);
            
            const itemScript = itemNode.getComponent(AnnouncementItem);
            if (itemScript) {
                itemScript.init(data, this.onItemSelected.bind(this));
            }
        });

        if (this.currentAnnouncements.length > 0) {
            this.onItemSelected(this.currentAnnouncements[0]);
        }
    }

    private onItemSelected(data: IAnnouncementData) {
        if (this.contentLabel) {
            this.contentLabel.string = data.content;
        }
    }
}
