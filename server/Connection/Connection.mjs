// getting-started.js
import mongoose from 'mongoose';

main().catch(err => console.log(err));

export async function main() {
  await mongoose.connect('mongodb+srv://UroojRehman:urooj123@cluster0.6ppjdj4.mongodb.net/MiniProject?appName=Cluster0/');

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}