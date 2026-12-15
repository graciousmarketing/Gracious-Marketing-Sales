import { cn } from "@/lib/utils"

export function Logo({
  className,
  invert = false,
}: {
  className?: string
  invert?: boolean
}) {
  return (
    <span
      className={cn(
        "inline-flex overflow-hidden rounded-sm bg-white px-1.5 py-1",
        invert && "ring-1 ring-white/10",
        className,
      )}
    >
      <img
        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Z6V6qbvgpRclwwa5qN4f6YdNwtfMLe.png"
        alt="Gracious Marketing — Complete Digital Marketing"
        width={764}
        height={197}
        className="h-auto w-[178px] object-contain sm:w-[194px]"
      />
    </span>
  )
}
