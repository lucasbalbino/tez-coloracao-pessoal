// Tez - a foto da conta Google. Sem foto, ou se ela falhar, fica o leque.
import React, { useState } from "react";
import { FanSymbol } from "./ds";

export function Avatar({ photo, fan }: { photo: string; fan: number }) {
  const [failed, setFailed] = useState("");
  if (!photo || failed === photo) return <FanSymbol size={fan} tone="mono" />;
  return (
    <img
      src={photo}
      alt=""
      referrerPolicy="no-referrer"
      onError={() => setFailed(photo)}
      style={{ display: "block", width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }}
    />
  );
}
