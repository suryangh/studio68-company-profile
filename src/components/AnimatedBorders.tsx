import React from "react";

interface AnimatedBordersProps {
  top?: boolean;
  bottom?: boolean;
  left?: boolean;
  right?: boolean;
}

export function AnimatedBorders({
  top = false,
  bottom = false,
  left = false,
  right = false,
}: AnimatedBordersProps) {
  return (
    <div className="animated-borders" aria-hidden="true">
      {top && <span className="b-top" />}
      {bottom && <span className="b-bottom" />}
      {left && <span className="b-left" />}
      {right && <span className="b-right" />}
    </div>
  );
}
