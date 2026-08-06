import Container from "@/components/container";
import Button from "@/components/button";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-28 text-center md:py-40">
      <h1 className="font-display text-3xl text-ink md:text-4xl">This home isn&apos;t here.</h1>
      <p className="mt-3 text-ink/60">The page you&apos;re looking for doesn&apos;t exist, or has moved.</p>
      <div className="mt-8">
        <Button href="/properties" variant="clay">
          See current homes →
        </Button>
      </div>
    </Container>
  );
}
