import { NextResponse } from "next/server";

import connectDB from "@/lib/mongodb";
import Order from "@/models/Order";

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
      formData.get("orderId");

    if (!file || !orderId) {

      return NextResponse.json({
        success: false,
        message: "Missing file or orderId",
      });
    }

    // =========================
    // CONVERT FILE
    // =========================
    const bytes =
      await file.arrayBuffer();

    const buffer =
      Buffer.from(bytes);

    // =========================
    // CREATE FORM DATA
    // =========================
    const cloudinaryData =
      new FormData();

    cloudinaryData.append(
      "file",

      new Blob([buffer]),

      file.name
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
      "CLOUDINARY:",
      uploadResult
    );

    if (
      !uploadResult.secure_url
    ) {

      return NextResponse.json({
        success: false,
        message:
          uploadResult.error
            ?.message ||
          "Cloudinary Upload Failed",
      });
    }

    // =========================
    // UPDATE ORDER
    // =========================
    await Order.findOneAndUpdate(
      {
        orderId,
      },
      {
        design:
          uploadResult.secure_url,
      }
    );

    return NextResponse.json({
      success: true,
      design:
        uploadResult.secure_url,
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