import React, { forwardRef } from "react";

const defaultStyles = "rounded-md w-64 h-9 border flex items-center px-4";

export const InputBox = forwardRef<HTMLInputElement>((props, ref) => {
  return (
    <input
      ref={ref}
      type="text"
      placeholder="type your task . . ."
      className={defaultStyles}
    />
  );
});

 //type='text' placeholder='what you want to-do today'