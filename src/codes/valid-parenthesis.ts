type SNode<T> = {
    value: T;
    min: number;
    prev?: SNode<T>;
};

class MinStack<T extends number> {
    private head?: SNode<T>;
    public length: number;

    constructor() {
        this.head = undefined;
        this.length = 0;
    }

    push(val: T): void {
        const node: SNode<T> = {
            value: val,
            min: this.head ? Math.min(val, this.head.min) : val,
            prev: this.head,
        };
        this.head = node;
        this.length++;
    }

    pop(): void {
        if (!this.head) return;
        this.head = this.head.prev;
        this.length--;
    }

    top(): T | undefined {
        return this.head?.value;
    }

    getMin(): number {
        if (!this.head) throw new Error("Stack is empty");
        return this.head.min;
    }
}
