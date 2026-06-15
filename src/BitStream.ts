import Denque from "denque";
export class BitStream {
    private q:Denque = new Denque();

    public size(){
        return this.q.size();
    }

    public byteSize(){
        return Math.ceil(this.size()/8);
    }

    public writeUint(value:number,len:number){
        if(value === undefined)
            value=0;
        for(let i=0;i<len;++i){
            this.q.push((value>>i)&1);
        }
    }
    public writeInt(value:number,len:number){
        if(len<=1)
            throw new Error("len not enough.");
        this.writeUint(value,len);
    }

    public readUint(len:number):number{
        let res:number=0;
        for(let i=0;i<len;++i){
            if(this.size())
                res |= this.q.shift()<<i;
        }
        return res;
    }
    public readInt(len:number):number{
        if(len<=1)
            throw new Error("len not enough.");
        let res = this.readUint(len);
        if(res & 1<<(len-1))//sign == 1
        {
            let mask = ~((1<<len)-1);
            res |= mask;//Sign extension
        }
        return res;
    }

    public writeByte(value:number){
        this.writeUint(value,8);
    }
    public readByte():number{
        return this.readUint(8);
    }

    public writeFloat(value:number){
        if(value === undefined)
            value=0;
        let buf = new Uint8Array(4);
        let v = new DataView(buf.buffer);
        v.setFloat32(0,value,true);
        buf.forEach(e => {
            this.writeByte(e);
        });
    }
    public readFloat():number{
        let buf = new Uint8Array(4);
        let v = new DataView(buf.buffer);
        for(let i=0;i<4;++i){
            buf[i]=this.readByte();
        }
        return v.getFloat32(0,true);
    }

    public readByteArray(_len?:number):Uint8Array{
        let buf = new Array();
        let len = this.byteSize();
        if(_len != undefined)
            len=_len;
        while(len--)
            buf.push(this.readByte());
        return new Uint8Array(buf);
    }

    public deepCopy():BitStream{
        let s = new BitStream();
        s.q = new Denque(this.q.toArray());
        return s;
    }

    public toByteArray():Uint8Array{
        let s = this.deepCopy();
        return s.readByteArray(s.byteSize());
    }

    public writeByteArray(a:Uint8Array){
        a.forEach(e => {
            this.writeByte(e);
        });
    }
}