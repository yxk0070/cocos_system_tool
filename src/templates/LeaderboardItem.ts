import { _decorator, Component, Label, Sprite, resources, SpriteFrame } from 'cc';
import { ILeaderboardData } from './LeaderboardSystem';
const { ccclass, property } = _decorator;

@ccclass('LeaderboardItem')
export class LeaderboardItem extends Component {
    @property(Label)
    public rankLabel: Label = null!;

    @property(Label)
    public nameLabel: Label = null!;

    @property(Label)
    public scoreLabel: Label = null!;

    @property(Sprite)
    public avatarSprite: Sprite = null!;

    public init(data: ILeaderboardData) {
        if (this.rankLabel) {
            this.rankLabel.string = data.rank.toString();
        }

        if (this.nameLabel) {
            this.nameLabel.string = data.playerName;
        }

        if (this.scoreLabel) {
            this.scoreLabel.string = data.score.toString();
        }

        // 异步加载头像
        if (this.avatarSprite && data.avatarUrl) {
            resources.load(`avatars/${data.avatarUrl}/spriteFrame`, SpriteFrame, (err, spriteFrame) => {
                if (!err && this.avatarSprite) {
                    this.avatarSprite.spriteFrame = spriteFrame;
                }
            });
        }
    }
}
