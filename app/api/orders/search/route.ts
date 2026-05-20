import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Order from "@/models/Order";

// =========================
// SEARCH ORDER BY ORDER ID
// =========================
export async function GET(
  req: Request
) {

  try {

    await connectDB();

    const { searchParams } =
      new URL(req.url);

    const orderId =
      searchParams.get(
        "orderId"
      );

    // ORDER ID CHECK
    if (!orderId) {

      return NextResponse.json(
        {
          success: false,
          message:
            "Order ID Missing",
        },
        {
          status: 400,
        }
      );
    }

    // FIND ORDER
    const order =
      await Order.findOne({
        orderId,
      });

    // ORDER NOT FOUND
    if (!order) {

      return NextResponse.json(
        {
          success: false,
          message:
            "Order Not Found",
        },
        {
          status: 404,
        }
      );
    }

    // SUCCESS
    return NextResponse.json({
      success: true,
      order,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to search order",
      },
      {
        status: 500,
      }
    );
  }
}