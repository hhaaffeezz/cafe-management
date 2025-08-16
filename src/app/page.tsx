"use client";

import Link from "next/link";
import { Gamepad2, Coffee, Users, Star, ShoppingBag } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-800 to-blue-700 text-white p-10">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-extrabold mb-4">🎮 Welcome to My App</h1>
        <p className="text-lg text-gray-200 mb-10">
          Manage your bar games, cafe items, customers, memberships, and orders — all in one place.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/bargames" className="bg-white/10 hover:bg-white/20 rounded-2xl p-6 transition transform hover:-translate-y-1">
            <div className="flex flex-col items-center">
              <Gamepad2 size={40} className="text-yellow-300 mb-3" />
              <h2 className="text-xl font-semibold">Bar Games</h2>
              <p className="text-sm text-gray-200 mt-2 text-center">Manage your arcade and board games inventory.</p>
            </div>
          </Link>

          <Link href="/cafeitems" className="bg-white/10 hover:bg-white/20 rounded-2xl p-6 transition transform hover:-translate-y-1">
            <div className="flex flex-col items-center">
              <Coffee size={40} className="text-pink-300 mb-3" />
              <h2 className="text-xl font-semibold tranis">Cafe Items</h2>
              <p className="text-sm text-gray-200 mt-2 text-center">Add, update, or remove drinks and snacks.</p>
            </div>
          </Link>

          <Link href="/customers" className="bg-white/10 hover:bg-white/20 rounded-2xl p-6 transition transform hover:-translate-y-1">
            <div className="flex flex-col items-center">
              <Users size={40} className="text-green-300 mb-3" />
              <h2 className="text-xl font-semibold">Customers</h2>
              <p className="text-sm text-gray-200 mt-2 text-center">View and manage your customer database.</p>
            </div>
          </Link>

          <Link href="/memberships" className="bg-white/10 hover:bg-white/20 rounded-2xl p-6 transition transform hover:-translate-y-1">
            <div className="flex flex-col items-center">
              <Star size={40} className="text-indigo-300 mb-3" />
              <h2 className="text-xl font-semibold">Memberships</h2>
              <p className="text-sm text-gray-200 mt-2 text-center">Handle premium plans and subscriptions.</p>
            </div>
          </Link>

          <Link href="/orders" className="bg-white/10 hover:bg-white/20 rounded-2xl p-6 transition transform hover:-translate-y-1 md:col-span-3">
            <div className="flex flex-col items-center">
              <ShoppingBag size={40} className="text-orange-300 mb-3" />
              <h2 className="text-xl font-semibold">Orders</h2>
              <p className="text-sm text-gray-200 mt-2 text-center">Track and fulfill customer orders efficiently.</p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
