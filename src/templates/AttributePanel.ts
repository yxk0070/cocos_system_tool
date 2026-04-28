import { _decorator, Component, Node, Label, ProgressBar } from 'cc';
import { AttributeConfig } from './AttributeConfig';
const { ccclass, property } = _decorator;

export interface ICharacterAttributes {
    hp: number;
    maxHp: number;
    mp: number;
    maxMp: number;
    attack: number;
    defense: number;
    speed: number;
    level: number;
    exp: number;
    maxExp: number;
}

@ccclass('AttributePanel')
export class AttributePanel extends Component {
    @property(Label)
    public nameLabel: Label = null!;

    @property(Label)
    public levelLabel: Label = null!;

    @property(ProgressBar)
    public hpBar: ProgressBar = null!;

    @property(Label)
    public hpText: Label = null!;

    @property(Label)
    public attackText: Label = null!;

    @property(Label)
    public defenseText: Label = null!;

    private currentAttributes: ICharacterAttributes = {
        hp: 100,
        maxHp: 100,
        mp: 50,
        maxMp: 50,
        attack: 10,
        defense: 5,
        speed: 10,
        level: 1,
        exp: 0,
        maxExp: 100
    };

    onLoad() {
        // 这里可以接入后端拉取或本地存储的真实属性
        this.updatePanel();
    }

    public addExp(amount: number) {
        this.currentAttributes.exp += amount;
        while (this.currentAttributes.exp >= this.currentAttributes.maxExp) {
            this.levelUp();
        }
        this.updatePanel();
    }

    private levelUp() {
        this.currentAttributes.exp -= this.currentAttributes.maxExp;
        this.currentAttributes.level += 1;
        
        // 升级逻辑示例：按配置或固定成长公式
        this.currentAttributes.maxExp = Math.floor(this.currentAttributes.maxExp * 1.5);
        this.currentAttributes.maxHp += 20;
        this.currentAttributes.hp = this.currentAttributes.maxHp;
        this.currentAttributes.attack += 3;
        this.currentAttributes.defense += 2;
        
        console.log(`[AttributePanel] Level up! Now level ${this.currentAttributes.level}`);
    }

    public updatePanel() {
        if (this.levelLabel) {
            this.levelLabel.string = `Lv.${this.currentAttributes.level}`;
        }
        
        if (this.hpBar) {
            this.hpBar.progress = this.currentAttributes.hp / this.currentAttributes.maxHp;
        }

        if (this.hpText) {
            this.hpText.string = `${this.currentAttributes.hp}/${this.currentAttributes.maxHp}`;
        }

        if (this.attackText) {
            this.attackText.string = `${this.currentAttributes.attack}`;
        }

        if (this.defenseText) {
            this.defenseText.string = `${this.currentAttributes.defense}`;
        }
    }
}
