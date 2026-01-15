"use client";

import { useState } from "react";
import RdvModal from "./RdvModal";

export default function RdvButton() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpenModal(true)}
        className="px-6 py-2 border border-black rounded-full text-black font-semibold hover:bg-black hover:text-white transition"
      >
        Prendre rendez‑vous
      </button>

      {openModal && <RdvModal closeModal={() => setOpenModal(false)} />}
    </>
  );
}