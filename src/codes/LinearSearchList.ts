export default function linear_search(
    heystack: number[],
    needle: number,
): boolean {
    for (let i = 0; i < heystack.length; i++) {
        if (heystack[i] === needle) {
            return true;
        }
    }
    return false;
}
