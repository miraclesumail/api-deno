import { Context, Next } from '@oak/oak';

export const log = async (ctx: Context, next: Next) => {
  const startTime = Date.now();
  console.log(ctx.request.url, `start time ${startTime}`);
  await next();
  console.log(`the total time is ${Date.now() - startTime}`);
};

export const call = async (ctx: Context, next: Next) => {
  console.log('middleware call start');
  await next();
  console.log('middleware call end');
};
