import { Container } from "@/components/ui/container";
import { Skeleton } from "@/components/ui/skeleton";

export default function OliveOilLoading() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <Skeleton className="mx-auto h-[34rem] max-w-4xl rounded-4xl md:h-[28rem]" />
      </Container>
    </section>
  );
}
