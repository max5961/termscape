export interface ITreeNode<T> {
    insert(child: T, idx?: number, hasChild?: boolean): void;
    remove(child: T, idx?: number, freeRecursive?: boolean): void;
}
