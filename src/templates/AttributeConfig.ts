export class AttributeConfig {
    public static readonly LEVEL_MAX = 99;
    public static readonly BASE_HP = 100;
    public static readonly BASE_MP = 50;
    public static readonly BASE_ATTACK = 10;
    public static readonly BASE_DEFENSE = 5;

    public static getExpForLevel(level: number): number {
        return Math.floor(100 * Math.pow(1.5, level - 1));
    }
}
