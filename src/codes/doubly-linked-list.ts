type DLLNode<T> = {
    value: T;
    prev?: DLLNode<T>;
    next?: DLLNode<T>;
};

export default class DoublyLinkedList<T> {
    public length: number;
    private head?: DLLNode<T>;
    private tail?: DLLNode<T>;

    constructor() {
        this.length = 0;
        this.head = undefined;
        this.tail = undefined;
    }

    prepend(item: T): void {
        const node: DLLNode<T> = {
            value: item,
        };

        this.length++;
        if (!this.head) {
            this.head = this.tail = node;
            return;
        }
        node.next = this.head;
        this.head.prev = node;

        this.head = node;
    }

    insertAt(item: T, idx: number): void {
        if (idx > this.length) {
            throw new Error("oh no");
        } else if (idx === this.length) {
            this.append(item);
            return;
        } else if (idx === 0) {
            this.prepend(item);
            return;
        }

        this.length++;

        let curr = this.head;
        for (let i = 0; curr && i < idx; i++) {
            curr = curr?.next;
        }
        curr = curr as DLLNode<T>;
        const node: DLLNode<T> = { value: item };

        node.next = curr;
        node.prev = curr.prev;
        if (curr.prev) curr.prev.next = node;
        curr.prev = node;
    }

    append(item: T): void {
        this.length++;
        const node: DLLNode<T> = { value: item };
        if (!this.tail) {
            this.head = this.tail = node;
        }
        node.prev = this.tail;
        this.tail.next = node;
        this.tail = node;
    }

    remove(item: T): T | undefined {
        let curr = this.head;
        for (let i = 0; curr && i < this.length; i++) {
            if (curr.value === item) {
                break;
            }
            curr = curr.next;
        }

        if (!curr) {
            return undefined;
        }

        this.length--;

        if (this.length === 0) {
            const out = this.head?.value;
            this.head = this.tail = undefined;
            return out;
        }

        if (curr.prev) {
            curr.prev.next = curr.next;
        }

        if (curr.next) {
            curr.next.prev = curr.prev;
        }

        if (curr === this.head) {
            this.head = curr.next;
        }
        if (curr === this.tail) {
            this.tail = curr.prev;
        }

        return curr.value;
    }

    get(idx: number): T | undefined {
        if (idx < 0 || idx >= this.length) {
            return undefined;
        }

        let curr = this.head;
        for (let i = 0; i < idx; i++) {
            curr = curr?.next;
        }

        return curr?.value;
    }

    removeAt(idx: number): T | undefined {
        if (idx < 0 || idx >= this.length) {
            return undefined;
        }

        let curr = this.head;

        for (let i = 0; curr && i < idx; i++) {
            curr = curr.next;
        }

        if (!curr) return undefined;

        // If it's the only node
        if (this.head === this.tail) {
            const out = curr.value;
            this.head = this.tail = undefined;
            this.length--;
            return out;
        }

        if (curr.prev) {
            curr.prev.next = curr.next;
        }

        if (curr.next) {
            curr.next.prev = curr.prev;
        }

        if (curr === this.head) {
            this.head = curr.next;
        }
 
        if (curr === this.tail) {
            this.tail = curr.prev;
        }  

        this.length--;

        return curr.value;
    }
}
