import React from 'react';

export default function PrimaryButton({ children, onClick }: any) {
  return <button className="btn primary" onClick={onClick}>{children}</button>;
}
