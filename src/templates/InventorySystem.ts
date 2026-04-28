import { _decorator, Component, Node, ScrollView, instantiate, Prefab } from 'cc';
const { ccclass, property } = _decorator;
import { ItemData } from './ItemData';

export interface IItemInfo {
    id: number;
    count: number;
    name: string;
    icon: string;
}

@ccclass('InventorySystem')
export class InventorySystem extends Component {
    @property(ScrollView)
    public scrollList: ScrollView = null!;

    @property(Prefab)
    public itemPrefab: Prefab = null!;

    private items: Map<number, IItemInfo> = new Map();

    onLoad() {
        this.loadInventory();
        this.renderInventory();
    }

    private loadInventory() {
        // 这里可以接入真实的存档或后端接口
        this.items.set(1001, { id: 1001, count: 5, name: "恢复药水", icon: "potion_red" });
        this.items.set(1002, { id: 1002, count: 1, name: "铁剑", icon: "sword_iron" });
        this.items.set(1003, { id: 1003, count: 99, name: "金币", icon: "coin_gold" });
    }

    public addItem(id: number, count: number) {
        if (this.items.has(id)) {
            const item = this.items.get(id)!;
            item.count += count;
        } else {
            // Mock fetching item details from a config
            this.items.set(id, { id, count, name: "未知物品", icon: "default_icon" });
        }
        this.renderInventory();
    }

    public useItem(id: number, count: number = 1): boolean {
        if (!this.items.has(id)) return false;

        const item = this.items.get(id)!;
        if (item.count >= count) {
            item.count -= count;
            if (item.count === 0) {
                this.items.delete(id);
            }
            this.renderInventory();
            return true;
        }
        return false;
    }

    private renderInventory() {
        const contentNode = this.scrollList.content;
        if (!contentNode) return;
        
        contentNode.removeAllChildren();
        
        this.items.forEach((itemInfo, id) => {
            const itemNode = instantiate(this.itemPrefab);
            contentNode.addChild(itemNode);
            
            const itemScript = itemNode.getComponent(ItemData);
            if (itemScript) {
                itemScript.init(itemInfo, this.onItemClicked.bind(this));
            }
        });
    }

    private onItemClicked(itemInfo: IItemInfo) {
        console.log(`[Inventory] Clicked item: ${itemInfo.name} x${itemInfo.count}`);
        // 可以在这里弹出一个物品详情弹窗 (依赖 PopupSystem)
    }
}
