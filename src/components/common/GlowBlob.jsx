import Glob from "../../assets/common/blob.png";

export default function GlowBlob({ 
  // Mobile (default)
  top, bottom, left, right, size = 200,
  // Tablet (md)
  mdTop, mdBottom, mdLeft, mdRight, mdSize,
  // Laptop (lg)
  lgTop, lgBottom, lgLeft, lgRight, lgSize,
  // Desktop (2xl)
  xxlTop, xxlBottom, xxlLeft, xxlRight, xxlSize
}) {
  return (
    <>
      {/* Mobile */}
      <div
        className="absolute rounded-full pointer-events-none block md:hidden"
        style={{
          top, bottom, left, right,
          width: size,
          height: size,
        }}
      >
        <img src={Glob} alt="Glow Blob" className="w-full h-full object-contain" />
      </div>

      {/* Tablet */}
      <div
        className="absolute rounded-full pointer-events-none hidden md:block lg:hidden"
        style={{
          top: mdTop || top, 
          bottom: mdBottom || bottom, 
          left: mdLeft || left, 
          right: mdRight || right,
          width: mdSize || size,
          height: mdSize || size,
        }}
      >
        <img src={Glob} alt="Glow Blob" className="w-full h-full object-contain" />
      </div>

      {/* Laptop */}
      <div
        className="absolute rounded-full pointer-events-none hidden lg:block 2xl:hidden"
        style={{
          top: lgTop || mdTop || top, 
          bottom: lgBottom || mdBottom || bottom, 
          left: lgLeft || mdLeft || left, 
          right: lgRight || mdRight || right,
          width: lgSize || mdSize || size,
          height: lgSize || mdSize || size,
        }}
      >
        <img src={Glob} alt="Glow Blob" className="w-full h-full object-contain" />
      </div>

      {/* Desktop (2xl) */}
      <div
        className="absolute rounded-full pointer-events-none hidden 2xl:block"
        style={{
          top: xxlTop || lgTop || mdTop || top, 
          bottom: xxlBottom || lgBottom || mdBottom || bottom, 
          left: xxlLeft || lgLeft || mdLeft || left, 
          right: xxlRight || lgRight || mdRight || right,
          width: xxlSize || lgSize || mdSize || size,
          height: xxlSize || lgSize || mdSize || size,
        }}
      >
        <img src={Glob} alt="Glow Blob" className="w-full h-full object-contain" />
      </div>
    </>
  );
}