export default function bfs(
    head: BinaryNode<number> | null,
    needle: number,
): boolean {
    const q: (BinaryNode<number> | null)[] = [head]; //queue implemented using an array

    while (q.length) {
        const curr = q.shift() as BinaryNode<number>;

        //search
        if (curr.value === needle) {
            return true;
        }

        if (curr.left) {
            q.push(curr.left);
        }
        if (curr.right) {
            q.push(curr.right);
        }
    }
    return false;
}
