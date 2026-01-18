import React from 'react'
import { Button } from "@/components/ui/button";

const Buttons = ({ name, onClick, className }) => {
  return (
    <button onClick={onClick} className={className}>
      {name}
    </button>
  );
};

export default Buttons;

