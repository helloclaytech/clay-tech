import React from 'react';

export interface ElectricBorderProps {
  color?: string;
  speed?: number;
  chaos?: number;
  borderRadius?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

declare const ElectricBorder: React.FC<ElectricBorderProps>;
export default ElectricBorder;
