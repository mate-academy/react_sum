// export const Sum = () => ();
import React from 'react';

export const Sum = ({ a = 0, b = 0 }) => {
  return <div>{`Sum of ${a} and ${b} is ${a + b}`}</div>;
};
