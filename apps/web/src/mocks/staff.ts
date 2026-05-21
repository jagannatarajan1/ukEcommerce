export const orderBoardColumns = [
  {
    title: "New",
    count: 2,
    orders: [
      { id: "#1042", customer: "Amelia R.", items: "2 items", time: "ASAP", total: "£22.40" },
      { id: "#1041", customer: "Noah P.", items: "1 item", time: "19:15", total: "£12.80" },
    ],
  },
  { title: "Accepted", count: 0, orders: [] },
  {
    title: "Preparing",
    count: 1,
    orders: [{ id: "#1040", customer: "Maya S.", items: "3 items", time: "19:00", total: "£31.10" }],
  },
  { title: "Ready", count: 0, orders: [] },
  { title: "Completed", count: 0, orders: [] },
];
