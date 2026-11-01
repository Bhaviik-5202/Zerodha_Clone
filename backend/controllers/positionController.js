const { PositionsModel } = require("../model/PositionsModel");

const tempPositions = [
  {
    product: "CNC",
    name: "EVEREADY",
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: "+0.58%",
    day: "-1.24%",
    isLoss: true,
  },
  {
    product: "CNC",
    name: "JUBLFOOD",
    qty: 1,
    avg: 3124.75,
    price: 3082.65,
    net: "+10.04%",
    day: "-1.35%",
    isLoss: true,
  },
];

const getAllPositions = async (req, res) => {
  try {
    let allPositions = await PositionsModel.find({});
    if (allPositions.length === 0) {
      await PositionsModel.insertMany(tempPositions);
      allPositions = await PositionsModel.find({});
    }
    res.json(allPositions);
  } catch (error) {
    console.error("Error fetching positions:", error);
    res.status(500).json({ message: "Failed to fetch positions" });
  }
};


const addPositions = async (req, res) => {
  try {
    let tempPositions = [
      {
        product: "CNC",
        name: "EVEREADY",
        qty: 2,
        avg: 316.27,
        price: 312.35,
        net: "+0.58%",
        day: "-1.24%",
        isLoss: true,
      },
      {
        product: "CNC",
        name: "JUBLFOOD",
        qty: 1,
        avg: 3124.75,
        price: 3082.65,
        net: "+10.04%",
        day: "-1.35%",
        isLoss: true,
      },
    ];

    for (const item of tempPositions) {
      let newPosition = new PositionsModel({
        product: item.product,
        name: item.name,
        qty: item.qty,
        avg: item.avg,
        price: item.price,
        net: item.net,
        day: item.day,
        isLoss: item.isLoss,
      });
      await newPosition.save();
    }
    res.send("Done!");
  } catch (error) {
    console.error("Error adding positions:", error);
    res.status(500).json({ message: "Failed to add positions" });
  }
};

module.exports = {
  getAllPositions,
  addPositions,
};
