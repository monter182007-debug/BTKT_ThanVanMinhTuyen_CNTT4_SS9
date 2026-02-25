let orders = [
  "Đơn hàng A",
  "Đơn hàng B",
  "Đơn hàng C",
  "Đơn hàng D",
  "Đơn hàng E",
];
let revenues = [1500, 2800, 1200, -500, 3200];

const checkRevenues = revenues.some((revenue) => {
  return revenue < 0;
});
console.log(`Có đơn hàng âm: ${checkRevenues}`);

const check500Revenues = revenues.every((revenue) => {
  return revenue > 500;
});
console.log(`Tất cả trên 500: ${check500Revenues}`);

const netProfits = () => {
  let profit = revenues.map((number) => {
    return number * 0.9;
  });
  console.log(profit);
};
console.log(netProfits());
