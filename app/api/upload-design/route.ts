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
        message: "Missing Data",
      });
    }

    // =========================
    // CLOUDINARY UPLOAD
    // =========================
    const data =
      new FormData();

    data.append(
      "file",
      file
    );

    data.append(
      "upload_preset",
      "printeda"
    );

    const cloudinaryResponse =
      await fetch(
        `https://api.cloudinary.com/v1_1/${process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME}/image/upload`,
        {
          method: "POST",
          body: data,
        }
      );

    const result =
      await cloudinaryResponse.json();

    if (!result.secure_url) {

      return NextResponse.json({
        success: false,
        message:
          "Cloudinary Upload Failed",
      });
    }

    // =========================
    // SAVE TO DATABASE
    // =========================
    await Order.findOneAndUpdate(
      {
        orderId,
      },
      {
        design:
          result.secure_url,
      }
    );

    return NextResponse.json({
      success: true,
      design:
        result.secure_url,
    });

  } catch (error) {

    console.log(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      }
    );
  }
}