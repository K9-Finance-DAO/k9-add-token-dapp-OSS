export const sleep = async (time: number): Promise<void> => {
  // eslint-disable-next-line no-promise-executor-return
  await new Promise((resolve) => setTimeout(resolve, time));
};
