import { KoiPlugin, Koi } from "koi-core";
import { KoiMightResultAsync, KoiMightResultSync } from "./koi-typings";

@Koi.Reg("Might")
export class KoiMight extends KoiPlugin {
    override name = "Koi.Plugin.Might";
    override version = "1.0.0";
    override description = "Koi 异常捕获插件";
    override author = "Koi Team | DoooReyn";

    override onAttach() {}
    override onDetach() {}

    private ctx: object = {};

    /**
     * 异步任务返回值包装
     * @param task 异步任务
     * @returns
     */
    async mightAsync<D, E = Error>(task: Promise<D>): KoiMightResultAsync<D, E> {
        try {
            const res = await task;
            return [res, null];
        } catch (err) {
            return [null, err as E];
        }
    }

    /**
     * 同步任务返回值包装
     * @param task 同步任务
     * @param context 上下文
     * @param args 入参
     * @returns
     */
    public mightSync<D, E = Error>(task: (...args: any[]) => D, context?: any, ...args: any[]): KoiMightResultSync<D, E> {
        try {
            const res = task.apply(context || this.ctx, args);
            return [res, null];
        } catch (err) {
            return [null, err as E];
        }
    }
}
