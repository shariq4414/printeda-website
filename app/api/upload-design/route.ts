export const runtime = "nodejs";

import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Order from "@/models/Order";

// =========================
// UPLOAD DESIGN
// =========================
export async function POST(
  req: Request
) {

  try {

    await connectDB();

    const formData =
      await req.formData();

    const file =
      formData.get("file") as File;

    const orderId =
      formData.get(
        "orderId"
      ) as string;

    // =========================
    // VALIDATION
    // =========================
    if (
      !file ||
      !orderId
    ) {

      return NextResponse.json(
        {
          success: false,
          message:
            "Missing file or orderId",
        },
        {
          status: 400,
        }
      );
    }

    // =========================
    // CLOUDINARY DATA
    // =========================
    const cloudinaryForm =
      new FormData();

    cloudinaryForm.append(
      "file",
      file
    );

    cloudinaryForm.append(
      "upload_preset",
      "printeda"
    );

    // OPTIONAL FOLDER
    cloudinaryForm.append(
      "folder",
      "printeda-orders"
    );

    // =========================
    // UPLOAD TO CLOUDINARY
    // =========================
    const cloudinaryResponse =
      await fetch(
        "https://api.cloudinary.com/v1_1/dsxdkjl8h/auto/upload",
        {
          method: "POST",
          body: cloudinaryForm,
        }
      );

    const cloudinaryResult =
      await cloudinaryResponse.json();

    console.log(
      "CLOUDINARY RESULT:",
      cloudinaryResult
    );

    // =========================
    // FAILED
    // =========================
    if (
      !cloudinaryResult.secure_url
    ) {

      return NextResponse.json(
        {
          success: false,
          message:
            cloudinaryResult
              ?.error
              ?.message ||
            "Cloudinary Upload Failed",
        },
        {
          status: 500,
        }
      );
    }

    // =========================
    // UPDATE DATABASE
    // =========================
    const updatedOrder =
      await Order.findOneAndUpdate(
        {
          orderId,
        },
        {
          design:
            cloudinaryResult.secure_url,
        },
        {
          new: true,
        }
      );

    if (!updatedOrder) {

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

    // =========================
    // SUCCESS
    // =========================
    return NextResponse.json({
      success: true,
      design:
        cloudinaryResult.secure_url,
    });

  } catch (error: any) {

    console.log(
      "UPLOAD ERROR:",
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