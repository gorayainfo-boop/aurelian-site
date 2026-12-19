const pool = [
  "/images/watch-01.svg",
  "/images/watch-02.svg",
  "/images/watch-03.svg",
  "/images/watch-04.svg",
  "/images/watch-05.svg",
  "/images/watch-06.svg",
  "/images/watch-07.svg",
  "/images/watch-08.svg",
  "/images/watch-09.svg",
  "/images/watch-10.svg",
  "/images/watch-11.svg",
  "/images/watch-12.svg",
  "/images/watch-13.svg",
  "/images/watch-14.svg",
  "/images/watch-15.svg",
  "/images/watch-16.svg",
  "/images/watch-17.svg",
  "/images/watch-18.svg",
  "/images/watch-19.svg",
  "/images/watch-20.svg",
  "/images/watch-21.svg",
  "/images/watch-22.svg",
  "/images/watch-23.svg",
  "/images/watch-24.svg",
  "/images/watch-25.svg",
  "/images/watch-26.svg",
  "/images/watch-27.svg",
  "/images/watch-28.svg",
  "/images/watch-29.svg",
  "/images/watch-30.svg",
  "/images/watch-31.svg",
  "/images/watch-32.svg",
  "/images/watch-33.svg",
  "/images/watch-34.svg",
  "/images/watch-35.svg",
  "/images/watch-36.svg"
];

export function localWatchImage(id = 0, offset = 0) {
  const index = Math.abs(Number(id || 0) + Number(offset || 0)) % pool.length;
  return pool[index];
}
