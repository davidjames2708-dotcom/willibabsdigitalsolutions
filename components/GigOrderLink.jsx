"use client";

import Link from "next/link";

export default function GigOrderLink({ title, image, plan }) {
  const query = new URLSearchParams({
    title,
    image,
    package: plan.name,
    price: plan.price,
    delivery: plan.delivery,
  });

  return <Link className="research-package-order" href={`/order?${query.toString()}`}>Continue to order ({plan.price})</Link>;
}
