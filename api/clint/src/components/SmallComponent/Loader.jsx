import React from "react";
import { Puff } from "react-loader-spinner";
function Loader() {
  return (
    <div className="h-[95vh]">
      <div className="flex justify-center items-center h-[90vh]">
        <Puff
          height="80"
          width="80"
          radius={1}
          color="#FF0000"
          ariaLabel="puff-loading"
          wrapperStyle={{}}
          wrapperClass=""
          visible={true}
        />
      </div>
      ;
    </div>
  );
}

export default Loader;
