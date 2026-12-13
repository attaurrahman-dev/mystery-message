"use client";
import { Suspense, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import axios, { AxiosError } from "axios";
import { useCompletion } from "@ai-sdk/react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { messageSchema } from "@/schemas/messageSchema";
import { ApiResponce } from "@/types/ApiResponce";
import suggestedMessages from "@/suggested-messages.json";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

const splitMessages = (text: string) =>
  text
    .split("||")
    .map((m) => m.trim())
    .filter(Boolean);

const SendMessageContent = () => {
  const { username } = useParams<{ username: string }>();
  const [isSending, setIsSending] = useState(false);

  const form = useForm<z.infer<typeof messageSchema>>({
    resolver: zodResolver(messageSchema),
    defaultValues: { content: "" },
  });

  const messageContent = form.watch("content");

  const {
    completion,
    complete,
    isLoading: isSuggesting,
  } = useCompletion({
    api: "/api/suggest-messages",
    streamProtocol: "text",
    initialCompletion: suggestedMessages.join("||"),
    onError: () => toast.error("Could not load suggestions. Try again."),
  });

  const fetchSuggestedMessages = async () => {
    await complete("suggest");
  };

  const handleMessageClick = (message: string) => {
    form.setValue("content", message, { shouldValidate: true });
  };

  const onSubmit = async (data: z.infer<typeof messageSchema>) => {
    setIsSending(true);
    try {
      const response = await axios.post<ApiResponce>("/api/send-message", {
        username,
        content: data.content,
      });
      toast.success(response.data.message);
      form.reset({ content: "" });
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponce>;
      toast.error(
        axiosError.response?.data.message ?? "Failed to send message",
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="container mx-auto my-8 max-w-4xl rounded bg-white p-6 text-black shadow-md">
      <h1 className="mb-6 text-center text-4xl font-bold">
        Public Profile Link
      </h1>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-bold">
                  Send Anonymous Message to @{username}
                </FormLabel>
                <FormControl>
                  <textarea
                    placeholder="Write your anonymous message here"
                    className="min-h-24 w-full resize-none rounded-md border bg-transparent p-2 text-sm"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex justify-center">
            <Button
              type="submit"
              disabled={isSending || !messageContent}
              className="bg-black text-white hover:bg-gray-800"
            >
              {isSending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                </>
              ) : (
                "Send It"
              )}
            </Button>
          </div>
        </form>
      </Form>

      <div className="my-8 space-y-4">
        <div className="space-y-2">
          <Button
            onClick={fetchSuggestedMessages}
            disabled={isSuggesting}
            className="bg-black text-white hover:bg-gray-800"
          >
            {isSuggesting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Loading
              </>
            ) : (
              "Suggest Messages"
            )}
          </Button>
          <p>Click on any message below to select it.</p>
        </div>

        <div className="rounded-lg border p-4">
          <h3 className="mb-4 text-xl font-semibold">Messages</h3>
          <div className="flex flex-col space-y-3">
            {splitMessages(completion).map((message, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-auto whitespace-normal py-2 text-left"
                onClick={() => handleMessageClick(message)}
              >
                {message}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <Separator className="my-6" />

      <div className="text-center">
        <p className="mb-4">Get Your Message Board</p>
        <Link href="/sign-up">
          <Button className="bg-black text-white hover:bg-gray-800">
            Create Your Account
          </Button>
        </Link>
      </div>
    </div>
  );
};

const Page = () => (
  <Suspense fallback={null}>
    <SendMessageContent />
  </Suspense>
);

export default Page;
