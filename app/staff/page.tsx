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
  CheckCircle2,
  Clock3,
  PackageCheck,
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
  // ALLOWED EMAIL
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

        {/* SEARCH + FILTER */}
        <div className="bg-white rounded-[30px] shadow-[0_10px_50px_rgba(0,0,0,0.08)] p-5 mb-8 border border-zinc-200">

          <div className="flex flex-col md:flex-row gap-4">

            {/* SEARCH */}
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

            {/* FILTER */}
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

        {/* ORDERS */}
        {loading ? (

          <div className="text-center text-4xl font-black py-20">
            Loading Orders...
          </div>

        ) : filteredOrders.length ===
          0 ? (

          <div className="text-center text-4xl font-black py-20">
            No Orders Found
          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">

            {filteredOrders.map(
              (order) => (

                <div
                  key={order._id}
                  className="bg-white rounded-[35px] p-7 shadow-[0_15px_60px_rgba(0,0,0,0.08)] border border-zinc-200 hover:-translate-y-1 transition-all duration-300"
                >

                  {/* TOP */}
                  <div className="flex items-start justify-between mb-6">

                    <div>

                      <h2 className="text-2xl font-black">
                        {order.orderId}
                      </h2>

                      <p className="text-zinc-500 mt-1">
                        {order.customerName}
                      </p>

                    </div>

                    <div className="bg-black text-white px-4 py-2 rounded-2xl text-sm font-bold">
                      Qty {order.quantity}
                    </div>

                  </div>

                  {/* PRODUCT */}
                  <div className="bg-zinc-100 rounded-2xl p-5 mb-5">

                    <p className="text-zinc-500 text-sm">
                      Product
                    </p>

                    <h3 className="text-xl font-black mt-1">
                      {order.product}
                    </h3>

                  </div>

                  {/* PHONE */}
                  <div className="bg-zinc-100 rounded-2xl p-5 mb-5">

                    <p className="text-zinc-500 text-sm">
                      Phone
                    </p>

                    <h3 className="text-xl font-black mt-1">
                      {order.phone}
                    </h3>

                  </div>

                  {/* STATUS */}
                  <div className="mb-5">

                    <p className="text-zinc-500 text-sm mb-2">
                      Order Status
                    </p>

                    <select
                      value={order.status}

                      onChange={(e) =>
                        updateStatus(
                          order._id,
                          e.target.value
                        )
                      }

                      className="w-full border border-zinc-200 rounded-2xl px-5 py-4 outline-none font-bold"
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

                  </div>

                  {/* ACTIONS */}
                  <div className="flex gap-3">

                    {/* VIEW DESIGN */}
                    {order.design && (

                      <a
                        href={
                          order.design
                        }
                        target="_blank"
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all"
                      >

                        <Eye size={18} />

                        View

                      </a>

                    )}

                    {/* UPLOAD DESIGN */}
                    <button
                      onClick={() =>
                        uploadDesign(
                          order._id
                        )
                      }
                      className="flex-1 bg-gradient-to-r from-purple-500 to-fuchsia-600 hover:scale-105 transition-all text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2"
                    >

                      <Upload size={18} />

                      {order.design
                        ? "Replace"
                        : "Upload"}

                    </button>

                  </div>

                  {/* STATUS BADGE */}
                  <div className="mt-6">

                    <div
                      className={`w-full py-4 rounded-2xl flex items-center justify-center gap-2 font-black text-lg ${
                        order.status ===
                        "Completed"

                          ? "bg-green-100 text-green-700"

                          : order.status ===
                            "Ready"

                          ? "bg-blue-100 text-blue-700"

                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >

                      {order.status ===
                      "Completed" ? (

                        <CheckCircle2 />

                      ) : (

                        <Clock3 />

                      )}

                      {order.status}

                    </div>

                  </div>

                </div>
              )
            )}

          </div>
        )}

      </div>

      {/* ADD ORDER MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-5">

          <div className="bg-white rounded-[35px] w-full max-w-xl p-8 shadow-2xl">

            <h2 className="text-4xl font-black mb-8">
              Add New Order
            </h2>

            <div className="space-y-4">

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
                className="w-full border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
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
                className="w-full border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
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
                className="w-full border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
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
                className="w-full border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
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
                className="w-full border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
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
                className="w-full border border-zinc-200 rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* REMAINING */}
            <div className="mt-5 text-xl font-black text-red-500">

              Remaining:
              ₹ {
                formData.amount -
                formData.paid
              }

            </div>

            {/* BUTTONS */}
            <div className="flex gap-4 mt-8">

              <button
                onClick={
                  createOrder
                }
                disabled={creating}
                className="flex-1 bg-black text-white py-4 rounded-2xl font-black hover:scale-[1.02] transition-all"
              >

                {creating
                  ? "Creating..."
                  : "Create Order"}

              </button>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="flex-1 bg-zinc-200 text-black py-4 rounded-2xl font-black"
              >

                Cancel

              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}