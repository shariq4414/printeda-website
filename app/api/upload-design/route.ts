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

    // =========================
    // CONNECT DATABASE
    // =========================
    await connectDB();

    // =========================
    // GET FORM DATA
    // =========================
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
    // CLOUDINARY FORM DATA
    // =========================
    const cloudinaryData =
      new FormData();

    cloudinaryData.append(
      "file",
      file
    );

    cloudinaryData.append(
      "upload_preset",
      "printeda"
    );

    cloudinaryData.append(
      "folder",
      "printeda-orders"
    );

    // =========================
    // UPLOAD TO CLOUDINARY
    // =========================
    const uploadResponse =
      await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: cloudinaryData,
        }
      );

    const uploadResult =
      await uploadResponse.json();

    console.log(
      "CLOUDINARY RESPONSE:",
      uploadResult
    );

    // =========================
    // CHECK UPLOAD
    // =========================
    if (
      !uploadResult.secure_url
    ) {

      return NextResponse.json(
        {
          success: false,
          message:
            uploadResult.error
              ?.message ||
            "Cloudinary Upload Failed",
        },
        {
          status: 500,
        }
      );
    }

    // =========================
    // UPDATE ORDER
    // =========================
    const updatedOrder =
      await Order.findOneAndUpdate(
        {
          orderId,
        },
        {
          design:
            uploadResult.secure_url,
        },
        {
          new: true,
        }
      );

    // =========================
    // CHECK ORDER
    // =========================
    if (
      !updatedOrder
    ) {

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
        uploadResult.secure_url,

      order:
        updatedOrder,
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
          error.message ||
          "Internal Server Error",
      },
      
      
      {
        status: 500,
      }
    );
  }
}