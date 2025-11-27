import { Db_connection } from "@/app/libs/Db_connection";
import ContactModel from "@/app/model/contact_us";
import { NextResponse } from "next/server";


// GET: Fetch All Contact Messages
export async function GET() {
  try {
    await Db_connection();
    const data = await ContactModel.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

