import React from 'react';

const Sum = props => {
  return (
    <div>
      <p>
        Sum of {props?.a} and {props?.b} is{' '}
        {Number(props?.a) + Number(props?.b)}
      </p>
    </div>
  );
};

export default Sum;
