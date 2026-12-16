// export const Sum = () => ();
import React from "react";

const Sum = ({ a, b }) => {
  return (
    <div>
      <p>
        Sum of {a} and {b} is {Number(a) + Number(b)}
      </p>
    </div>
  );
};

export default Sum;
