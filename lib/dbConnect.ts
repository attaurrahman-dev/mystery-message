import mongoose from "mongoose";

// connection is an object and it contain the isConnected property which is optional but if it exist then it will be in number form
type connectionObject = {
  isConnected?: number;
};

const connection: connectionObject = {};

async function dbConnect(): Promise<void> {
  if (connection.isConnected) {
    console.log("Already connected to Database");
    return;
  }

  try {
    const db = await mongoose.connect(process.env.MONGODB_URI || "");
    console.log(db.connections);
    connection.isConnected = db.connections[0].readyState; // readystate is a number for this we declared a type for it

    console.log("DB Connected Successfully");
  } catch (error) {
    console.log("Database connection failed", error);
    process.exit(1);
  }
}

export default dbConnect;
