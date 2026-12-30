import { MongoClient } from "mongodb";

export const dynamic = "force-dynamic";

export async function GET() {
  const uri = process.env.MONGODB_URI || "";
  const info = { found: Boolean(uri), type: uri.split("://")[0] };
  let client;
  try {
    client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
    await client.connect();
    await client.db().command({ ping: 1 });
    return Response.json({ ...info, ok: true, db: client.db().databaseName });
  } catch (error) {
    return Response.json({ ...info, ok: false, name: error.name, message: error.message });
  } finally {
    await client?.close();
  }
}