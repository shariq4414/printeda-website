import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Order from "@/models/Order";

// =========================
// GET ALL ORDERS
// =========================
export async function GET() {

  try {

    await connectDB();

    const orders =
      await Order.find()
        .sort({
          createdAt: -1,
        });

    return NextResponse.json({
      success: true,
      orders,
    });

  } catch (error: any) {

    console.log(
      "GET ORDER ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error.message,
      },
      {
        status: 500,
      }
    );
  }
}

// =========================
// CREATE ORDER
// =========================
export async function POST(
  req: Request
) {

  try {

    await connectDB();

    const body =
      await req.json();

    // =========================
    // VALIDATION
    // =========================
    if (
      !body.customerName ||
      !body.phone ||
      !body.product
    ) {

      return NextResponse.json(
        {
          success: false,
          message:
            "Missing Required Fields",
        },
        {
          status: 400,
        }
      );
    }

    // =========================
    // CREATE ORDER
    // =========================
    const order =
      await Order.create({

        orderId:
          body.orderId,

        customerName:
          body.customerName,

        phone:
          body.phone,

        product:
          body.product,

        quantity:
          Number(
            body.quantity
          ) || 1,

        amount:
          Number(
            body.amount
          ) || 0,

        paid:
          Number(
            body.paid
          ) || 0,

        remaining:
          Number(
            body.remaining
          ) || 0,

        status:
          body.status ||
          "Order Received",

        design:
          body.design || "",
      });

    return NextResponse.json({
      success: true,
      order,
    });

  } catch (error: any) {

    console.log(
      "CREATE ORDER ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error.message,
      },
      {
        status: 500,
      }
    );
  }
}