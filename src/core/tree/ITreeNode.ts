export interface ITreeNode<T> {
    insert(child: T, idx?: number): void;
    remove(child: T, idx?: number, freeRecursive?: boolean): void;
}
