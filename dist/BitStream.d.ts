export declare class BitStream {
    private q;
    size(): number;
    byteSize(): number;
    writeUint(value: number, len: number): void;
    writeInt(value: number, len: number): void;
    readUint(len: number): number;
    readInt(len: number): number;
    writeByte(value: number): void;
    readByte(): number;
    writeFloat(value: number): void;
    readFloat(): number;
    GetByteArray(len: number): Uint8Array;
    deepCopy(): BitStream;
    toByteArray(): Uint8Array;
}
//# sourceMappingURL=BitStream.d.ts.map