import "dotenv/config";
import Connect_DataBase from "./db/index.js";
import { app } from "./app.js";

Connect_DataBase()
  .then(() => {
    app.listen(process.env.PORT || 8000, () => {
      console.log(`Server is Running at ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log("MongoDB Connection Failed: ", error);
  });
