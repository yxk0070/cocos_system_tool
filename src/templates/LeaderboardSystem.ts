import { _decorator, Component, Node, ScrollView, instantiate, Prefab } from 'cc';
const { ccclass, property } = _decorator;
import { LeaderboardItem } from './LeaderboardItem';

export interface ILeaderboardData {
    rank: number;
    playerId: string;
    playerName: string;
    score: number;
    avatarUrl: string;
}

@ccclass('LeaderboardSystem')
export class LeaderboardSystem extends Component {
    @property(ScrollView)
    public scrollList: ScrollView = null!;

    @property(Prefab)
    public itemPrefab: Prefab = null!;

    private currentLeaderboard: ILeaderboardData[] = [];

    onLoad() {
        this.fetchLeaderboardData();
    }

    private fetchLeaderboardData() {
        // Mock API call to get leaderboard
        this.currentLeaderboard = [
            { rank: 1, playerId: "1001", playerName: "DragonSlayer", score: 9999, avatarUrl: "avatar1" },
            { rank: 2, playerId: "1002", playerName: "ShadowNinja", score: 8500, avatarUrl: "avatar2" },
            { rank: 3, playerId: "1003", playerName: "MagicWand", score: 7200, avatarUrl: "avatar3" },
            { rank: 4, playerId: "1004", playerName: "NoobMaster69", score: 100, avatarUrl: "avatar4" }
        ];
        this.renderLeaderboard();
    }

    private renderLeaderboard() {
        const contentNode = this.scrollList.content;
        if (!contentNode) return;
        
        contentNode.removeAllChildren();
        
        this.currentLeaderboard.forEach(data => {
            const itemNode = instantiate(this.itemPrefab);
            contentNode.addChild(itemNode);
            
            const itemScript = itemNode.getComponent(LeaderboardItem);
            if (itemScript) {
                itemScript.init(data);
            }
        });
    }

    public refresh() {
        this.fetchLeaderboardData();
    }
}
