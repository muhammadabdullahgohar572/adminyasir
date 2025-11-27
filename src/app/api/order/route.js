import { Db_connection } from "@/app/libs/Db_connection";
import PatchOrder from "@/app/model/order";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await Db_connection();

    const orders = await PatchOrder.find().sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      total: orders.length,
      data: orders,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
