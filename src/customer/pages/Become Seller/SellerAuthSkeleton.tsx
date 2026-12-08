import React from "react";
import { Skeleton } from "@mui/material";

interface Props {
  fields?: number;
}

const SellerAuthSkeleton: React.FC<Props> = ({ fields = 4 }) => {
  return (
    <div className="space-y-5 py-2">
      <div className="space-y-2 text-center">
        <Skeleton
          variant="text"
          animation="wave"
          width="55%"
          height={32}
          sx={{ mx: "auto" }}
        />
        <Skeleton
          variant="text"
          animation="wave"
          width="75%"
          height={20}
          sx={{ mx: "auto" }}
        />
      </div>

      <div className="space-y-4 pt-2">
        {Array.from({ length: fields }).map((_, idx) => (
          <Skeleton
            key={idx}
            variant="rectangular"
            animation="wave"
            height={52}
            sx={{ borderRadius: "10px" }}
          />
        ))}
      </div>

      <Skeleton
        variant="rectangular"
        animation="wave"
        height={46}
        sx={{ borderRadius: "10px", mt: 2 }}
      />
    </div>
  );
};

export default SellerAuthSkeleton;