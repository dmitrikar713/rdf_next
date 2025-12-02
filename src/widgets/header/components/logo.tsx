import { useRouter } from "next/navigation";
import img from "@/assets/img/logo-cut.png";
import Image from "next/image";

export default function Logo({ mobile = false }: { mobile?: boolean }) {
  const router = useRouter();

  return (
    <div
      onClick={() => {
        router.push("/");
      }}
      style={{ cursor: "pointer" }}
    >
      <Image src={img} alt="logo" height={!mobile ? 56 : 50} />
    </div>
  );
}
