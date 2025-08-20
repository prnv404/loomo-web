"use client";

import { useState } from 'react';

export const useSheet = () => {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
};
