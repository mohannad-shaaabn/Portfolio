import React from "react";
import BrowserFrame from "../ui/BrowserFrame";

export default function ProjectPreview({ project, eager }) {
  const { image, imageSmall, imageAlt, address, phone } = project;
  return (
    <div className="relative">
      <BrowserFrame src={image} srcSmall={imageSmall} alt={imageAlt} address={address} eager={eager} />
      {phone && (
        <img
          src={phone}
          alt="The same dashboard on a phone"
          width="390"
          height="844"
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className="absolute -bottom-7 -right-2 w-[23%] rounded-[1.1rem] border-4 border-[#071517] shadow-frame lg:-right-5 lg:rounded-[1.6rem] lg:border-[5px]"
        />
      )}
    </div>
  );
}
