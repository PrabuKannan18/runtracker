// import { Injectable } from '@angular/core';
// import { Storage } from '@ionic/storage-angular';


// @Injectable({ providedIn: 'root' })
// export class StorageService {
// private _storage: Storage | null = null;


// constructor(private storage: Storage) {}


// async init() {
// const store = await this.storage.create();
// this._storage = store;
// }


// public async set(key: string, value: any) {
// await this._storage?.set(key, value);
// }


// public async get<T>(key: string): Promise<T | null> {
// return (await this._storage?.get(key)) ?? null;
// }


// public async remove(key: string) {
// await this._storage?.remove(key);
// }
// }