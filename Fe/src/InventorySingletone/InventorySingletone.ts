class InventorySingletone {
    private static instance: InventorySingletone;
    private _original: any[] = [];
    private _pending = { edit: [] as any[], deletes: [] as number[] };

    static getInstance() {
        if (!this.instance) {
            this.instance = new InventorySingletone();
        }
        return this.instance;
    }

    setData(data: any[]) {
        this._original = JSON.parse(JSON.stringify(data));
        this._pending = { edit: [], deletes: [] };
    }

    updateRow(id: number, updated: any) {
        this._pending.edit.push({ id, ...updated });
    }

    deleteRow(id: number) {
        this._pending.deletes.push(id);
    }

    getPendingChanges() {
        return this._pending;
    }

    clearPendingChanges() {
        this._pending = { edit: [], deletes: [] };
    }
}

export default InventorySingletone;
