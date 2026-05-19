"use client";

import { useEffect, useState } from "react";

import {
  RedirectToSignIn,
  UserButton,
  useUser,
} from "@clerk/nextjs";

import {
  Search,
  Upload,
  Eye,
  Plus,
} from "lucide-react";

// =========================
// TYPES
// =========================
interface OrderType {
  _id: string;
  orderId: string;
  customerName: string;
  phone: string;
  product: string;
  quantity: number;
  amount: number;
  paid: number;
  remaining: number;
  status: string;
  design?: string;
  createdAt: string;
}

export default function StaffPage() {

  // =========================
  // CLERK
  // =========================
  const {
    isLoaded,
    isSignedIn,
    user,
  } = useUser();

  // =========================
  // STAFF EMAIL
  // =========================
  const allowedEmail =
    "hello.printeda@gmail.com";

  // =========================
  // STATES
  // =========================
  const [orders, setOrders] =
    useState<OrderType[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [search, setSearch] =
    useState("");

  const [statusFilter, setStatusFilter] =
    useState("All");

  const [showModal, setShowModal] =
    useState(false);

  const [creating, setCreating] =
    useState(false);

  const [formData, setFormData] =
    useState({
      customerName: "",
      phone: "",
      product: "",
      quantity: 1,
      amount: 0,
      paid: 0,
      status: "Order Received",
    });

  // =========================
  // FETCH ORDERS
  // =========================
  const fetchOrders = async () => {

    try {

      setLoading(true);

      const response =
        await fetch(
          "/api/orders",
          {
            cache: "no-store",
          }
        );

      const data =
        await response.json();

      setOrders(
        data.orders || []
      );

    } catch (error) {

      console.log(error);

    } finally {

      setLoading(false);

    }
  };

  // =========================
  // LOAD ORDERS
  // =========================
  useEffect(() => {

    if (
      isLoaded &&
      isSignedIn
    ) {

      fetchOrders();

    }

  }, [
    isLoaded,
    isSignedIn,
  ]);

  // =========================
  // CREATE ORDER
  // =========================
  const createOrder = async () => {

    if (creating) return;

    try {

      setCreating(true);

      const orderId =
        `PRT-${Math.floor(
          100000 +
          Math.random() * 900000
        )}`;

      const remaining =
        formData.amount -
        formData.paid;

      const response =
        await fetch(
          "/api/orders",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              ...formData,
              orderId,
              remaining,
              design: "",
            }),
          }
        );

      const data =
        await response.json();

      if (!data.success) {

        alert(
          "Failed To Create Order"
        );

        return;
      }

      alert(
        "Order Created Successfully"
      );

      setShowModal(false);

      setFormData({
        customerName: "",
        phone: "",
        product: "",
        quantity: 1,
        amount: 0,
        paid: 0,
        status: "Order Received",
      });

      fetchOrders();

    } catch (error) {

      console.log(error);

      alert(
        "Something Went Wrong"
      );

    } finally {

      setCreating(false);

    }
  };

  // =========================
  // UPDATE STATUS
  // =========================
  const updateStatus = async (
    id: string,
    status: string
  ) => {

    try {

      await fetch(
        `/api/orders/${id}`,
        {
          method: "PATCH",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            status,
          }),
        }
      );

      fetchOrders();

    } catch (error) {

      console.log(error);

      alert(
        "Failed To Update Status"
      );
    }
  };

  // =========================
  // UPLOAD DESIGN
  // =========================
  const uploadDesign = async (
    id: string
  ) => {

    const fileInput =
      document.createElement(
        "input"
      );

    fileInput.type = "file";

    fileInput.accept =
      "image/*";

    fileInput.click();

    fileInput.onchange =
      async () => {

        const file =
          fileInput.files?.[0];

        if (!file) return;

        try {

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

          const response =
            await fetch(
              "https://api.cloudinary.com/v1_1/dsxdkjl8h/image/upload",
              {
                method: "POST",
                body: data,
              }
            );

          const result =
            await response.json();

          if (
            !result.secure_url
          ) {

            alert(
              "Upload Failed"
            );

            return;
          }

          await fetch(
            `/api/orders/${id}`,
            {
              method: "PATCH",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                design:
                  result.secure_url,
              }),
            }
          );

          alert(
            "Design Uploaded"
          );

          fetchOrders();

        } catch (error) {

          console.log(error);

          alert(
            "Something Went Wrong"
          );
        }
      };
  };

  // =========================
  // FILTER ORDERS
  // =========================
  const filteredOrders =
    orders.filter((order) => {

      const matchesSearch =

        order.customerName
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        order.orderId
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||

        order.phone.includes(
          search
        );

      const matchesStatus =

        statusFilter === "All"
          ? true
          : order.status ===
            statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );
    });

  // =========================
  // LOADING
  // =========================
  if (!isLoaded) {

    return (
      <div className="min-h-screen flex items-center justify-center text-5xl font-black">
        Loading...
      </div>
    );
  }

  // =========================
  // LOGIN CHECK
  // =========================
  if (!isSignedIn) {

    return (
      <RedirectToSignIn />
    );
  }

  // =========================
  // ACCESS CHECK
  // =========================
  if (
    user?.primaryEmailAddress
      ?.emailAddress !==
    allowedEmail
  ) {

    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center text-5xl font-black">
        Access Denied ❌
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-zinc-100 via-white to-zinc-200">

      {/* TOPBAR */}
      <div className="bg-black text-white px-8 py-6 flex items-center justify-between shadow-xl">

        <div>

          <h1 className="text-4xl font-black">
            Printeda Staff Panel
          </h1>

          <p className="text-zinc-400 mt-2">
            Manage Orders & Designs
          </p>

        </div>

        <div className="flex items-center gap-4">

          <button
            onClick={() =>
              setShowModal(true)
            }
            className="bg-white text-black px-6 py-3 rounded-2xl font-black hover:scale-105 transition-all flex items-center gap-2"
          >

            <Plus size={18} />

            Add Order

          </button>

          <UserButton />

        </div>

      </div>

      {/* MAIN */}
      <div className="p-6">

        {/* SEARCH */}
        <div className="bg-white rounded-[30px] shadow-xl p-5 mb-8 border border-zinc-200">

          <div className="flex flex-col md:flex-row gap-4">

            <div className="flex items-center gap-4 flex-1 bg-zinc-100 rounded-2xl px-5">

              <Search className="text-zinc-500" />

              <input
                type="text"
                placeholder="Search customer, order or phone..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="w-full bg-transparent outline-none text-lg py-4"
              />

            </div>

            <select
              value={statusFilter}
              onChange={(e) =>
                setStatusFilter(
                  e.target.value
                )
              }
              className="border border-zinc-200 rounded-2xl px-5 py-4 outline-none font-semibold bg-white"
            >

              <option value="All">
                All Status
              </option>

              <option value="Order Received">
                Order Received
              </option>

              <option value="Processing">
                Processing
              </option>

              <option value="Ready">
                Ready
              </option>

              <option value="Completed">
                Completed
              </option>

            </select>

          </div>

        </div>

        {/* ORDERS TABLE */}
        <div className="bg-white rounded-[35px] shadow-2xl overflow-hidden border border-zinc-200">

          <div className="overflow-x-auto">

            <table className="w-full">

              {/* HEADER */}
              <thead className="bg-black text-white">

                <tr>

                  <th className="p-5 text-left">
                    Order ID
                  </th>

                  <th className="p-5 text-left">
                    Customer
                  </th>

                  <th className="p-5 text-left">
                    Product
                  </th>

                  <th className="p-5 text-left">
                    Amount
                  </th>

                  <th className="p-5 text-left">
                    Paid
                  </th>

                  <th className="p-5 text-left">
                    Remaining
                  </th>

                  <th className="p-5 text-left">
                    Status
                  </th>

                  <th className="p-5 text-left">
                    Design
                  </th>

                </tr>

              </thead>

              {/* BODY */}
              <tbody>

                {loading ? (

                  <tr>

                    <td
                      colSpan={8}
                      className="text-center py-20 text-2xl font-black"
                    >

                      Loading Orders...

                    </td>

                  </tr>

                ) : filteredOrders.length === 0 ? (

                  <tr>

                    <td
                      colSpan={8}
                      className="text-center py-20 text-zinc-500 text-xl font-semibold"
                    >

                      No Orders Found

                    </td>

                  </tr>

                ) : (

                  filteredOrders.map(
                    (order) => (

                      <tr
                        key={order._id}
                        className="border-b hover:bg-zinc-50 transition-all"
                      >

                        {/* ORDER ID */}
                        <td className="p-5 font-black">
                          {order.orderId}
                        </td>

                        {/* CUSTOMER */}
                        <td className="p-5">

                          <div>

                            <h3 className="font-bold text-lg">
                              {order.customerName}
                            </h3>

                            <p className="text-zinc-500 text-sm">
                              {order.phone}
                            </p>

                          </div>

                        </td>

                        {/* PRODUCT */}
                        <td className="p-5 font-semibold">
                          {order.product}
                        </td>

                        {/* AMOUNT */}
                        <td className="p-5 font-black">
                          ₹ {order.amount}
                        </td>

                        {/* PAID */}
                        <td className="p-5 font-black text-green-600">
                          ₹ {order.paid}
                        </td>

                        {/* REMAINING */}
                        <td className="p-5 font-black text-red-500">
                          ₹ {order.remaining}
                        </td>

                        {/* STATUS */}
                        <td className="p-5">

                          <select
                            value={order.status}
                            onChange={(e) =>
                              updateStatus(
                                order._id,
                                e.target.value
                              )
                            }
                            className="bg-zinc-100 border border-zinc-200 rounded-2xl px-4 py-3 outline-none font-semibold"
                          >

                            <option>
                              Order Received
                            </option>

                            <option>
                              Processing
                            </option>

                            <option>
                              Ready
                            </option>

                            <option>
                              Completed
                            </option>

                          </select>

                        </td>

                        {/* DESIGN */}
                        <td className="p-5">

                          <div className="flex flex-col gap-3">

                            {order.design ? (

                              <a
                                href={
                                  order.design
                                }
                                target="_blank"
                                className="flex items-center gap-2 text-blue-600 font-bold"
                              >

                                <Eye size={18} />

                                View

                              </a>

                            ) : (

                              <button
                                onClick={() =>
                                  uploadDesign(
                                    order._id
                                  )
                                }
                                className="bg-gradient-to-r from-purple-500 to-fuchsia-600 text-white px-5 py-3 rounded-2xl font-bold flex items-center gap-2"
                              >

                                <Upload size={18} />

                                Upload

                              </button>

                            )}

                          </div>

                        </td>

                      </tr>
                    )
                  )
                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

      {/* ADD ORDER MODAL */}
      {showModal && (

        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-5">

          <div className="w-full max-w-2xl bg-white rounded-[40px] shadow-2xl overflow-hidden">

            <div className="bg-gradient-to-r from-black to-zinc-800 px-8 py-7 text-white">

              <h2 className="text-4xl font-black">
                Create New Order 🚀
              </h2>

              <p className="text-zinc-400 mt-2">
                Add customer order details
              </p>

            </div>

            <div className="p-8">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <input
                  type="text"
                  placeholder="Customer Name"
                  value={formData.customerName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      customerName:
                        e.target.value,
                    })
                  }
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="text"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      phone:
                        e.target.value,
                    })
                  }
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="text"
                  placeholder="Product"
                  value={formData.product}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      product:
                        e.target.value,
                    })
                  }
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="number"
                  placeholder="Quantity"
                  value={formData.quantity}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      quantity:
                        Number(
                          e.target.value
                        ),
                    })
                  }
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="number"
                  placeholder="Amount"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      amount:
                        Number(
                          e.target.value
                        ),
                    })
                  }
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
                />

                <input
                  type="number"
                  placeholder="Paid"
                  value={formData.paid}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      paid:
                        Number(
                          e.target.value
                        ),
                    })
                  }
                  className="w-full bg-zinc-100 border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
                />

              </div>

              <div className="mt-8 grid grid-cols-3 gap-4">

                <div className="bg-blue-50 rounded-3xl p-5">

                  <p className="text-blue-600 font-semibold">
                    Total
                  </p>

                  <h3 className="text-3xl font-black text-blue-700 mt-2">

                    ₹ {formData.amount}

                  </h3>

                </div>

                <div className="bg-green-50 rounded-3xl p-5">

                  <p className="text-green-600 font-semibold">
                    Paid
                  </p>

                  <h3 className="text-3xl font-black text-green-700 mt-2">

                    ₹ {formData.paid}

                  </h3>

                </div>

                <div className="bg-red-50 rounded-3xl p-5">

                  <p className="text-red-600 font-semibold">
                    Remaining
                  </p>

                  <h3 className="text-3xl font-black text-red-600 mt-2">

                    ₹ {
                      formData.amount -
                      formData.paid
                    }

                  </h3>

                </div>

              </div>

              <div className="flex gap-4 mt-8">

                <button
                  onClick={
                    createOrder
                  }
                  disabled={creating}
                  className="flex-1 bg-black text-white py-5 rounded-2xl font-black"
                >

                  {creating
                    ? "Creating..."
                    : "Create Order"}

                </button>

                <button
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="flex-1 bg-zinc-200 text-black py-5 rounded-2xl font-black"
                >

                  Cancel

                </button>

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}