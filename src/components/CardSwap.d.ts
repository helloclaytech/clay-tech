import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  customClass?: string;
  ref?: React.Ref<HTMLDivElement>;
}

export const Card: React.ForwardRefExoticComponent<CardProps & React.RefAttributes<HTMLDivElement>>;

export interface CardSwapProps {
  width?: number | string;
  height?: number | string;
  cardDistance?: number;
  verticalDistance?: number;
  delay?: number;
  pauseOnHover?: boolean;
  onCardClick?: (idx: number) => void;
  skewAmount?: number;
  easing?: 'linear' | 'elastic';
  children: React.ReactNode;
}

declare const CardSwap: React.FC<CardSwapProps>;
export default CardSwap;
