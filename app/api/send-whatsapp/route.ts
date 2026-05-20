import { NextResponse } from "next/server";

export async function POST(
  req: Request
) {

  try {

    const body =
      await req.json();

    const {
      phone,
      message,
    } = body;

    // REMOVE +91 IF USER ADDS IT
    const cleanPhone =
      phone.replace(
        /\D/g,
        ""
      );

    const response =
      await fetch(
        "https://api.interakt.ai/v1/public/message/",
        {
          method: "POST",

          headers: {
            Authorization:
              `Basic ${process.env.INTERAKT_API_KEY}`,

            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({

            countryCode: "+91",

            phoneNumber:
              cleanPhone,

            callbackData:
              "printeda-order-update",

            type: "Text",

            data: {
              message,
            },

          }),
        }
      );

    const data =
      await response.json();

    console.log(
      "INTERAKT RESPONSE:",
      data
    );

    return NextResponse.json({
      success: true,
      data,
    });

  } catch (error) {

    console.log(
      "WHATSAPP ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          "Failed to send WhatsApp message",
      },
      {
        status: 500,
      }
    );
  }
}