import Denque from "denque";
export class BitStream {
    q = new Denque();
    size() {
        return this.q.size();
    }
    byteSize() {
        return Math.ceil(this.size() / 8);
    }
    writeUint(value, len) {
        for (let i = 0; i < len; ++i) {
            this.q.push((value >> i) & 1);
        }
    }
    writeInt(value, len) {
        if (len <= 1)
            throw new Error("len not enough.");
        this.writeUint(value, len);
    }
    readUint(len) {
        let res = 0;
        for (let i = 0; i < len; ++i) {
            if (this.size())
                res |= this.q.shift() << i;
        }
        return res;
    }
    readInt(len) {
        if (len <= 1)
            throw new Error("len not enough.");
        let res = this.readUint(len);
        if (res & 1 << (len - 1)) //sign == 1
         {
            let mask = ~((1 << len) - 1);
            res |= mask; //Sign extension
        }
        return res;
    }
    writeByte(value) {
        this.writeUint(value, 8);
    }
    readByte() {
        return this.readUint(8);
    }
    writeFloat(value) {
        let buf = new Uint8Array(4);
        let v = new DataView(buf.buffer);
        v.setFloat32(0, value, true);
        buf.forEach(e => {
            this.writeByte(e);
        });
    }
    readFloat() {
        let buf = new Uint8Array(4);
        let v = new DataView(buf.buffer);
        for (let i = 0; i < 4; ++i) {
            buf[i] = this.readByte();
        }
        return v.getFloat32(0, true);
    }
    GetByteArray(len) {
        let buf = new Array();
        while (len--)
            buf.push(this.readByte());
        return new Uint8Array(buf);
    }
    deepCopy() {
        let s = new BitStream();
        s.q = new Denque(this.q.toArray());
        return s;
    }
    toByteArray() {
        let s = this.deepCopy();
        return s.GetByteArray(s.byteSize());
    }
}
//# sourceMappingURL=BitStream.js.map