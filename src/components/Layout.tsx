import React from "react";
import Silk from "./Silk";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* Animated Silk Background */}
      <div className="fixed inset-0 z-0 w-full h-full">
        <Silk
          speed={5}
          scale={1}
          color="#5227FF"
          noiseIntensity={1.5}
          rotation={0}
        />
      </div>

      {/* Page Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default Layout;