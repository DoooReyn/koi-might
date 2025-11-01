/** 正常返回值类型 */
export type KoiMightOk<Data> = Readonly<[Data, null]>;

/** 异常返回值类型 */
export type KoiMightBad<Err> = Readonly<[null, Err]>;

/** 异步返回值类型 */
export type KoiMightResultAsync<Data, Err> = Promise<KoiMightOk<Data> | KoiMightBad<Err>>;

/** 同步返回值类型 */
export type KoiMightResultSync<Data, Err> = KoiMightOk<Data> | KoiMightBad<Err>;
