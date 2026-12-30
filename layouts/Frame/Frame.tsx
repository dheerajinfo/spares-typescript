import { cn } from "@/utils/cn";

type FrameProps = {
    src?: string;
    alt?: string;
    className?: string;
    ratio?: string;
}

function Frame({src, alt, className, ratio} : FrameProps ) {
  return (
    <img src={src} alt={alt}
      className={cn("bg-black flex items-center justify-center overflow-clip", className)}
      style={{ aspectRatio: ratio }}
    />
      
  );
}

export default Frame;