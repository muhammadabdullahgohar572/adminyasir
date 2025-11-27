import { Db_connection } from "@/app/libs/Db_connection";
import PatchOrder from "@/app/model/order";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
  try {
    await Db_connection();
    const { id } =await params;

    if (!id) {
      return NextResponse.json(
        { success: false, message: "ID is missing" },
        { status: 400 }
      );
    }

    // Convert string ID to MongoDB ObjectId format
    const deletedOrder = await PatchOrder.findByIdAndDelete(id);

    if (!deletedOrder) {
      return NextResponse.json(
        { success: false, message: "Order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "Order deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Server error", details: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    await Db_connection();
    const { id } =await params;
    const { status } = await request.json();

    // Validate status if needed
    if (!status) {
      return NextResponse.json(
        { success: false, message: "Status is required" },
        { status: 400 }
      );
    }

    const updatedOrder = await PatchOrder.findByIdAndUpdate(
      id, // Fixed: Remove the object wrapper, just pass the id directly
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedOrder) {
      return NextResponse.json(
        { success: false, message: "Order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updatedOrder,
      message: "Status updated successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Error updating order", details: error.message },
      { status: 500 }
    );
  }
}