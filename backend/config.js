// Settings come from backend/.env (copy .env.example to .env). The defaults are for a local MongoDB.
export const PORT = Number(process.env.PORT ?? 5000);

// Local:  mongodb://127.0.0.1:27017/harvesttech   (Docker or Homebrew MongoDB)
// Atlas:  mongodb+srv://<user>:<password>@<your-cluster>.mongodb.net/harvesttech
export const mongoDBURL = process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/harvesttech";