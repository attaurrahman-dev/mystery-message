"use client";
import Autoplay from "embla-carousel-autoplay";
import messages from "@/messages.json";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const Home = () => {
  return (
    <>
      <main className="flex flex-grow flex-col items-center justify-center px-4 py-12 md:px-24">
        <section className="mb-8 text-center md:mb-12">
          <h1 className="text-3xl font-bold md:text-5xl">
            Dive into the World of Anonymous Conversations
          </h1>
          <p className="mt-3 text-base md:mt-4 md:text-lg">
            Explore Mystery Message - Where your identity remains a secret.
          </p>
        </section>

        <Carousel
          plugins={[Autoplay({ delay: 2000 })]}
          className="w-full max-w-xs"
        >
          <CarouselContent>
            {messages.map((message, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card>
                    <CardContent className="flex flex-col gap-2 p-6">
                      <span className="text-lg font-semibold">
                        {message.title}
                      </span>
                      <p>{message.content}</p>
                      <span className="text-xs text-muted-foreground">
                        {message.received}
                      </span>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </main>
      <footer className="bg-gray-900 p-4 text-center text-white md:p-6">
        © 2026 Mystery Message. All rights reserved.
      </footer>
    </>
  );
};

export default Home;
