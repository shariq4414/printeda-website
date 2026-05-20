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
  // CLERK AUTH
  // =========================
  const {
    isLoaded,
    isSignedIn,
    user,
  } = useUser();

  // =========================
  // ALLOWED EMAILS
  // =========================
  const allowedEmails = [
    "hello.printeda@gmail.com",
    "staff.printeda@gmail.com",
  ];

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

      if (data.success) {

        setOrders(
          data.orders || []
        );
      }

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

    try {

      setCreating(true);

      const orderId =
        `PRT-${Math.floor(
          100000 +
          Math.random() * 900000
        )}`;

      const remaining =
        Number(formData.amount) -
        Number(formData.paid);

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
              orderId,

              customerName:
                formData.customerName,

              phone:
                formData.phone,

              product:
                formData.product,

              quantity:
                Number(
                  formData.quantity
                ),

              amount:
                Number(
                  formData.amount
                ),

              paid:
                Number(
                  formData.paid
                ),

              remaining,

              status:
                "Order Received",

              design: "",
            }),
          }
        );

      const data =
        await response.json();

      if (!data.success) {

        alert(
          data.message ||
          "Failed To Create Order"
        );

        return;
      }

      // =========================
      // WHATSAPP MESSAGE
      // =========================
      await fetch(
        "/api/send-whatsapp",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            phone:
              formData.phone,

            message:
              `Hello ${formData.customerName},

Your order ${orderId} has been placed successfully 🚀

Product: ${formData.product}

Amount: ₹${formData.amount}

- Printeda`,
          }),
        }
      );

      alert(
        "Order Created Successfully 🚀"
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
    order: OrderType,
    status: string
  ) => {

    try {

      const response =
        await fetch(
          `/api/orders/${order._id}`,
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

      const data =
        await response.json();

      if (data.success) {

        fetchOrders();

      }

    } catch (error) {

      console.log(error);

      alert(
        "Failed To Update Status"
      );
    }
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
    !allowedEmails.includes(
      user?.primaryEmailAddress
        ?.emailAddress || ""
    )
  ) {

    return (

      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">

        <h1 className="text-6xl font-black">
          Access Denied ❌
        </h1>

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-zinc-100">

      {/* TOPBAR */}
      <div className="bg-black text-white px-8 py-6 flex items-center justify-between">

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
            className="bg-white text-black px-6 py-3 rounded-2xl font-black flex items-center gap-2"
          >

            <Plus size={18} />

            Add Order

          </button>

          <UserButton />

        </div>

      </div>

      {/* ADD ORDER MODAL */}
      {showModal && (

        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-5">

          <div className="bg-white rounded-[35px] w-full max-w-2xl p-8">

            <h2 className="text-4xl font-black mb-8">
              Create Order 🚀
            </h2>

            <div className="grid md:grid-cols-2 gap-5">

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
                className="border-2 rounded-2xl px-5 py-4 outline-none"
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
                className="border-2 rounded-2xl px-5 py-4 outline-none"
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
                className="border-2 rounded-2xl px-5 py-4 outline-none"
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
                className="border-2 rounded-2xl px-5 py-4 outline-none"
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
                className="border-2 rounded-2xl px-5 py-4 outline-none"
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
                className="border-2 rounded-2xl px-5 py-4 outline-none"
              />

            </div>

            {/* BUTTONS */}
            <div className="flex gap-4 mt-8">

              <button
                onClick={createOrder}
                disabled={creating}
                className="flex-1 bg-black text-white py-4 rounded-2xl font-black"
              >

                {
                  creating
                    ? "Creating..."
                    : "Create Order"
                }

              </button>

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="flex-1 bg-zinc-200 py-4 rounded-2xl font-black"
              >

                Cancel

              </button>

            </div>

          </div>

        </div>
      )}

      {/* SEARCH */}
      <div className="p-6">

        <div className="bg-white rounded-3xl shadow-xl p-5 mb-8">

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
                className="w-full bg-transparent outline-none py-4"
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
              className="border rounded-2xl px-5 py-4"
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
        <div className="grid gap-6">

          {filteredOrders.map(
            (order) => (

              <div
                key={order._id}
                className="bg-white rounded-3xl shadow-xl p-6"
              >

                <div className="grid md:grid-cols-4 gap-5">

                  <div>

                    <p className="text-zinc-500">
                      Order ID
                    </p>

                    <h2 className="text-2xl font-black">
                      {order.orderId}
                    </h2>

                  </div>

                  <div>

                    <p className="text-zinc-500">
                      Customer
                    </p>

                    <h2 className="font-black text-xl">
                      {order.customerName}
                    </h2>

                    <p className="text-zinc-500">
                      {order.phone}
                    </p>

                  </div>

                  <div>

                    <p className="text-zinc-500">
                      Product
                    </p>

                    <h2 className="font-black text-xl">
                      {order.product}
                    </h2>

                  </div>

                  <div>

                    <p className="text-zinc-500">
                      Payment
                    </p>

                    <h2 className="font-black text-green-600">
                      ₹ {order.paid}
                    </h2>

                    <p className="text-red-500">
                      Remaining ₹ {order.remaining}
                    </p>

                  </div>

                </div>

                {/* ACTIONS */}
                <div className="mt-6 flex flex-col md:flex-row gap-4">

                  {/* STATUS */}
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(
                        order,
                        e.target.value
                      )
                    }
                    className="border rounded-2xl px-5 py-4 font-bold"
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

                  {/* DESIGN */}
                  {order.design ? (

                    <a
                      href={order.design}
                      target="_blank"
                      download
                      className="bg-blue-600 text-white px-6 py-4 rounded-2xl font-black flex items-center gap-2"
                    >

                      <Eye size={18} />

                      View Design

                    </a>

                  ) : (

                    <label className="bg-purple-600 text-white px-6 py-4 rounded-2xl font-black flex items-center gap-2 cursor-pointer">

                      <Upload size={18} />

                      Upload Design

                      <input
                        type="file"
                        hidden

                        onChange={async (e) => {

                          const file =
                            e.target.files?.[0];

                          if (!file) return;

                          const formData =
                            new FormData();

                          formData.append(
                            "file",
                            file
                          );

                          formData.append(
                            "orderId",
                            order.orderId
                          );

                          try {

                            const response =
                              await fetch(
                                "/api/upload-design",
                                {
                                  method: "POST",
                                  body: formData,
                                }
                              );

                            const data =
                              await response.json();

                            if (
                              data.success
                            ) {

                              alert(
                                "Design Uploaded 🚀"
                              );

                              fetchOrders();

                            } else {

                              alert(
                                "Upload Failed"
                              );
                            }

                          } catch (error) {

                            console.log(error);

                          }
                        }}
                      />

                    </label>
                  )}

                </div>

              </div>
            )
          )}

        </div>

      </div>

    </div>
  );
}