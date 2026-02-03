import React from "react";

export default function Test() {
  return (
    <div className="flex justify-center">
      <table className="">
        <thead className="">
          <tr>
            <th className="">ID</th>
            <th className="">
              Customer
            </th>
            <th className="">
              Location
            </th>
            <th className="">
              Order Date
            </th>
            <th className="">
              Status
            </th>
            <th className="">
              Amount
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td className="">1</td>
            <td className="">Samir</td>
            <td className="">Dhaka</td>
            <td className="">
              17 Jan, 2022
            </td>
            <td className="">
              Delivered
            </td>
            <td className="">$120</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
