const express = require("express");
const mongoose = require("mongoose");

const PORT = 3007;
const server = express();

// Middleware
server.use(express.urlencoded({ extended: true }));
server.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect("mongodb+srv://Banks:0249408234@cluster0.rhxgt9d.mongodb.net/bankDB?retryWrites=true&w=majority")
  .then(() => {
    console.log("✅ Connected to MongoDB!");

    // Start server **after** connection is successful
    server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch(err => console.error("❌ Connection failed:", err));


// ✅ Define Mongoose Schema and Model
const bankSchema = new mongoose.Schema({
  name: String,
  location: String,
  branch: String,
  phone: String,
  address: String,
  accountNumber: String,
});

const Bank = mongoose.model("Bank", bankSchema);


// ✅ Controllers
const listBanksController = async (req, res) => {
  try {
    const banks = await Bank.find();
    res.json({ message: "List of banks", data: banks });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createBanksController = async (req, res) => {
  try {
    const { name, location, branch, phone, address, accountNumber } = req.body;
    const bank = new Bank({ name, location, branch, phone, address, accountNumber });
    const savedBank = await bank.save();
    res.json({ message: "Bank created successfully", data: savedBank });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateBanksController = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedBank = await Bank.findByIdAndUpdate(id, req.body, { new: true });
    res.json({ message: "Bank updated successfully", data: updatedBank });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteBanksController = async (req, res) => {
  try {
    const { id } = req.params;
    await Bank.findByIdAndDelete(id);
    res.json({ message: "Bank deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ✅ Routes
server.get("/banks", listBanksController);
server.post("/banks", createBanksController);
server.put("/banks/:id", updateBanksController);
server.delete("/banks/:id", deleteBanksController);
